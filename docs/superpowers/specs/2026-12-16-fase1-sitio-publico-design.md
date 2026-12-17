# Diseño · Fase 1: sitio público, verificador y panel de certificados

16 de diciembre de 2026 · Ateneo de Ingeniería y Tecnología

Documento base: `Instructivo para IA sitio web y plataforma del Ateneo de Ingeniería y Tecnología.md`. Todo lo que no se diga aquí se rige por el instructivo. Lo que aquí se dice **reemplaza** al instructivo donde choquen, porque responde a una restricción real: el despliegue es en GitHub Pages.

## 1. Intención

El Ateneo necesita estar en línea para **promocionar sus cursos y emitir certificados verificables** antes de tener el aula virtual. Un empleador debe poder escanear el QR de un certificado y comprobar en segundos que es auténtico. Esta fase deja lista la marca, el sitio y el registro de certificados. La plataforma de alumnos (fase 2) se construirá encima, en el mismo proyecto.

## 2. Objetivos, no objetivos y anti-objetivos

**Objetivos**

- Logotipo SVG en todas sus versiones y marca aplicada (tokens de color y tipografía del instructivo).
- Sitio público completo en `https://centroateneo.github.io`, adaptable a celulares de 360 px.
- Catálogo de 9 categorías y 120 cursos con su temario, tomado del instructivo.
- Verificador de certificados por documento (DNI o CE), por código y por QR.
- Panel `/admin` para emitir, ver, reemitir y anular certificados, con auditoría.
- Generación del certificado en PDF con código, QR y hash SHA-256.
- Páginas legales, incluido el Libro de Reclamaciones virtual.

**No objetivos (fases posteriores)**

- Registro de alumnos, aula virtual, cuestionarios, progreso (fase 2).
- Edición de cursos desde el panel e importación JSON (fase 2).
- Pagos en línea y comprobantes electrónicos (fase 3).
- Página de docentes (decisión del Ateneo: por ahora no se muestran docentes).
- Redacción del contenido de los 120 cursos (proyecto aparte; el curso modelo entra en fase 2).

**Anti-objetivos (fallaría aunque funcione)**

- Que el sitio dé a entender que es un instituto licenciado o que otorga títulos.
- Que alguien pueda recorrer la base de datos de DNI con el verificador.
- Que un QR impreso deje de funcionar en el futuro.
- Testimonios, cifras de alumnos o docentes inventados.

## 3. Datos institucionales confirmados

| Dato | Valor |
| --- | --- |
| Ubicación | Pucallpa, Ucayali, Perú (plataforma virtual; no se publica dirección) |
| WhatsApp | +51 950 857 659 (botón flotante y enlaces `https://wa.me/51950857659`) |
| Precio del curso | S/ 150 |
| Precio del certificado | S/ 100 |
| Curso gratuito de entrada | AutoCAD Moderno con IA: curso S/ 0, certificado S/ 100 |
| Director Académico | Ing. Elyoenay Sem Beremiz Solis Cardenas, Ingeniero Civil |
| Firma del Director | Pendiente; el certificado deja la línea de firma libre hasta que se cargue |
| Docentes | No se publican en esta fase |
| Horario y redes sociales | No se publican |
| Certificados anteriores | No existen; no hace falta importación masiva en esta fase |

## 4. Restricciones

- **Hosting:** GitHub Pages en el repositorio `centroateneo/centroateneo.github.io` (sitio de organización, servido en la raíz). Solo archivos estáticos: no hay servidor propio.
- **Backend:** Supabase (PostgreSQL con RLS, Auth, Storage y Edge Functions). Todo lo que necesite servidor vive ahí.
- **Dirección permanente:** el QR codifica `https://centroateneo.github.io/...`. Si más adelante se conecta un dominio propio, GitHub redirige las direcciones antiguas al nuevo dominio. Regla operativa: **nunca renombrar ni borrar la organización `centroateneo` ni el repositorio**.
- `ateneo.github.io` no es posible: el nombre `ateneo` pertenece a otra cuenta de GitHub.
- Sin subdominio `aula.`: el aula de fase 2 vivirá en `/aula`.
- Español del Perú; reglas de lenguaje permitido y prohibido del instructivo.

## 5. Enfoques considerados

| Enfoque | A favor | En contra |
| --- | --- | --- |
| **A. Next.js (exportación estática) + Supabase** ✅ elegido | Sigue el instructivo; el aula y el panel crecen en el mismo proyecto; páginas de curso generadas por adelantado (buen SEO) | Un cambio de catálogo exige volver a generar el sitio (2–3 min con GitHub Actions) |
| B. Astro + Supabase | El más liviano y rápido | Débil para el aula y el panel, que son aplicaciones; se aparta del instructivo |
| C. HTML y JS sin herramientas | Arranque inmediato | Inmantenible con 120 cursos, panel y aula |

El Ateneo eligió **A** el 16/12/2026.

## 6. Arquitectura

```
Navegador ──► GitHub Pages (Next.js exportado: HTML/JS/CSS)
    │
    └──► Supabase
          ├─ Edge Function `verificar`   (Turnstile + límite por IP + registro + consulta)
          ├─ Edge Function `certificado` (genera PDF, QR, hash; solo administradores)
          ├─ Edge Function `formularios` (reclamaciones y cotizaciones, con Turnstile)
          ├─ PostgreSQL con RLS          (datos)
          ├─ Storage privado             (PDF de certificados, firmas)
          └─ Auth                        (solo administradores en esta fase)
```

- **Next.js** (App Router, TypeScript, `output: 'export'`), Tailwind CSS con los tokens de marca y componentes de shadcn/ui adaptados. Fuentes autoalojadas (Cormorant Garamond, Inter, JetBrains Mono) con `next/font`.
- **GitHub Actions:** en cada `push` a `main` se ejecutan verificaciones (tipos, lint, prueba de palabras prohibidas, pruebas) y luego se compila y publica en Pages.
- **Catálogo:** en esta fase la fuente de verdad es `data/catalogo.json` dentro del repositorio (9 categorías, 120 cursos, temarios). En la compilación se generan las páginas, y un script `seed` copia el catálogo a las tablas `categories`, `courses` y `lessons` de Supabase, porque los certificados las referencian. En la fase 2 la fuente de verdad pasa a Supabase y el panel dispara la recompilación.
- **Proyecto de Supabase:** uno **nuevo y separado** de la app que el titular ya tiene. Así los datos personales del Ateneo quedan aislados, con sus propias claves y su propio registro de auditoría (Ley 29733). El plan gratuito permite dos proyectos activos. Región: São Paulo (`sa-east-1`), la más cercana.
- **Despliegue de Supabase** *(decisión técnica)*: las migraciones, las Edge Functions y el `seed` se publican desde GitHub Actions usando un token de Supabase guardado como secreto de la organización. El titular solo crea el proyecto y pega el token en GitHub, siguiendo una guía.
- **Claves:** solo la URL del proyecto y la clave pública (`anon`) van al sitio. La clave `service_role` y el secreto de Turnstile viven solo como secretos de las Edge Functions. Nunca se escriben en el chat ni en el repositorio.

## 7. Sitio público

Se toman el mapa del sitio, la cabecera, el pie y las 12 secciones de la portada del instructivo, con estos ajustes:

| Página | Ajuste para esta fase |
| --- | --- |
| `/` Inicio | Se ocultan *Investigación*, *Testimonios* y *Cómo funciona* hasta la fase 2. Tampoco se explica todavía cómo se estudia: esos espacios se llenan cuando abra el aula |
| `/cursos`, `/cursos/[categoria]` | Filtros y buscador del lado del navegador sobre el JSON del catálogo (sin servidor) |
| `/curso/[slug]` | Se generan las 120 páginas, con `schema.org/Course` y contenido completo (ver *Contenido de los cursos*). En lugar de **Matricularme** se muestra **Consultar por WhatsApp**, con un mensaje prellenado: “Hola, quiero información del curso [nombre]”. En fase 2 aparece **Matricularme**, que lleva al registro |
| `/docentes` | No se publica; no aparece en el menú |
| `/investigacion` | Página con estado vacío digno; fuera del menú hasta tener artículos |
| `/empresas` | Formulario de cotización guardado en Supabase más un enlace a WhatsApp |
| `/contacto` | WhatsApp y “Pucallpa, Ucayali · Plataforma virtual”, con un formulario breve que abre WhatsApp. Sin horario ni redes sociales (decisión del Ateneo) |
| `/libro-de-reclamaciones` | Formulario oficial con la razón social, el RUC, el domicilio fiscal y el correo de Grupo SS Ingenieros y Constructores SRL (datos del consumidor, del bien contratado, detalle y pedido). Guarda en Supabase con número correlativo, muestra la constancia en PDF y envía una copia al correo del consumidor y al de la empresa mediante Resend |
| `/ingresar`, `/registro` | Página “El aula virtual abre pronto” con invitación a escribir por WhatsApp |
| `/terminos`, `/privacidad` | Redactadas con los datos de la empresa; la política de privacidad explica la verificación pública por documento |

**Mejoras de diseño y contenido añadidas al instructivo**

- Botón **Compartir por WhatsApp** en cada curso y en cada resultado de verificación válido.
- Etiqueta “Gratis · certificado S/ 100” en el curso de AutoCAD, y un precio que siempre aclara qué incluye.
- Imágenes de curso como ilustraciones SVG por categoría (motivo de nodos dorados más el icono de la categoría), en lugar de fotos de stock. Son livianas en datos móviles y evitan problemas de licencias. Si luego hay fotos propias, se reemplazan.
- Vista previa del certificado con datos de ejemplo en cada página de curso.
- Prueba automática en CI que falla si aparece alguna palabra prohibida (instituto, título, diplomado oficial, créditos, etc.) en el sitio compilado.
- `sitemap.xml`, `robots.txt`, etiquetas Open Graph con imagen de marca por curso para que se vean bien al compartir por WhatsApp o Facebook.

### Contenido de los cursos

Decisión del Ateneo: se redacta todo lo que falta. Para cada uno de los 120 cursos se escriben con IA una descripción, a quién va dirigido, los requisitos, los objetivos (“Al terminar podrás…”), la duración estimada de cada clase y 3 preguntas frecuentes. Se siguen las reglas de contenido del instructivo: normativa citada solo si es verificable, `[VERIFICAR]` cuando haya duda y redacción original. Modalidad: Virtual. Todo queda en `data/catalogo.json` con `estado_revision: "pendiente"`, para que un profesional del Ateneo lo revise. El sitio lo muestra igual, porque es texto descriptivo y no contenido de clase.

## 8. Verificador

- **Rutas:** `/verificar` (buscador) y `/verificar/?c=AIT-2027-SST-000123-K7` (resultado; **ésta es la URL que codifica el QR**). *Decisión técnica:* se usa parámetro en lugar de `/verificar/[codigo]` porque una página estática no puede generar por adelantado códigos que aún no existen, y el truco de la página 404 responde con un estado de error. El parámetro responde 200, es estable y sobrevive a un cambio de dominio.
- **Búsqueda por documento:** tipo (DNI/CE) + número, con Turnstile invisible. La Edge Function `verificar` valida Turnstile, aplica 10 consultas por minuto por IP, registra fecha, IP, criterio y resultado en `verification_logs`, y devuelve solo nombre completo y certificados **vigentes** (curso, categoría, horas, fecha, nota, código). Mismo mensaje para documento inexistente y sin certificados. Página `noindex`.
- **Búsqueda por código:** valida primero los 2 caracteres de control en el navegador (avisa de un código mal escrito sin consultar). Sin Turnstile, para que el QR abra al instante, pero con el mismo límite por IP y registro.
- **Resultado:** sello ✓ Certificado válido / Certificado anulado (con fecha) / No encontrado; nombre, documento parcialmente oculto (`****5678`), curso, horas, fecha, nota y botón para descargar el PDF mediante una URL firmada de corta duración.
- **Consentimiento:** como en esta fase no hay registro de alumnos, el administrador marca al emitir “El titular autorizó la verificación pública de sus certificados” e indica el medio (formulario firmado, mensaje de WhatsApp, correo). Sin esa marca, el certificado **no se puede emitir**.

## 9. Certificados

- **Código:** `AIT-[AÑO]-[SIGLAS]-[CORRELATIVO 6 dígitos]-[CONTROL 2]`. El correlativo es por año y categoría, asignado en la base de datos dentro de una transacción. El control son 2 caracteres de un alfabeto sin ambiguos (sin 0/O, 1/I) derivados de un hash del resto del código. La misma función se usa en la Edge Function y en el navegador.
- **PDF:** A4 horizontal, generado en la Edge Function `certificado` con `pdf-lib` y `qrcode`, con las fuentes de marca incrustadas, según el diseño del instructivo. Firmas: Director Académico (Ing. Elyoenay Sem Beremiz Solis Cardenas, Director Académico); la imagen de la firma se agrega cuando se cargue en *Configuración*, y mientras tanto queda la línea libre. La segunda firma (docente) es opcional y se omite si no hay docente. Reverso opcional con el temario.
- **Almacenamiento:** bucket privado, nombre no adivinable (UUID), SHA-256 guardado en `certificates`.
- **Reemisión:** mismo código, PDF nuevo, versión anterior en `certificate_history`.
- **Anulación:** con motivo; nunca se borra.
- **Compartir:** botón **Agregar a LinkedIn** (URL oficial con datos prellenados) y copiar enlace.

## 10. Panel de administración (`/admin`)

Acceso con correo y contraseña de Supabase Auth; solo usuarios con rol `admin`. Páginas `noindex`. La seguridad no depende de la página: la imponen RLS y las Edge Functions.

| Módulo | Fase 1 |
| --- | --- |
| Resumen | Certificados emitidos (mes y total), consultas al verificador, reclamaciones y cotizaciones nuevas |
| Titulares | Alta y búsqueda por documento o nombre; corrección de nombre o documento con motivo registrado |
| Certificados | Emitir (titular + curso + fechas + nota + tipo + consentimiento), ver, descargar, reemitir, anular |
| Reclamaciones | Lista, estado (recibido / respondido), fecha límite de respuesta (15 días hábiles) |
| Cotizaciones | Lista de solicitudes de empresas |
| Configuración | Firma escaneada, cargo del firmante, WhatsApp, domicilio y correo de la empresa, textos legales |
| Auditoría | Acciones del panel y consultas al verificador |

## 11. Modelo de datos (fase 1)

Se usan las tablas del instructivo con este cambio: los certificados pertenecen a un **titular** (`holders`), no a una cuenta, porque en esta fase no hay cuentas de alumno. En la fase 2, `profiles` se vincula a `holders` por documento.

| Tabla | Campos clave |
| --- | --- |
| `holders` | id, tipo_doc, num_doc (único con tipo_doc), nombres, ap_paterno, ap_materno, acepta_verificacion, medio_consentimiento, consentido_en |
| `categories`, `courses`, `lessons` | Como el instructivo; se llenan con el `seed` del catálogo |
| `certificates` | Como el instructivo, con `holder_id` en lugar de `user_id`, más fecha_inicio, fecha_fin, firmante |
| `certificate_history` | certificate_id, pdf_path, hash, motivo, creado_en |
| `cert_counters` | anio, siglas, ultimo |
| `verification_logs`, `audit_logs`, `settings` | Como el instructivo |
| `complaints` | correlativo, datos del consumidor, tipo (reclamo/queja), detalle, pedido, estado, respuesta, creado_en |
| `quote_requests` | empresa, contacto, celular, cursos de interés, participantes, mensaje |
| `admins` | user_id, nombre |

RLS: ninguna tabla es legible por el público; el verificador lee solo a través de la Edge Function. Los formularios públicos insertan solo a través de `formularios`.

## 12. Logotipo

Diseño propio en SVG, según el instructivo: una A con forma de compás de dibujo técnico, con un travesaño de tres nodos, dentro de un círculo dorado de trazo fino. Versiones horizontal, vertical, isotipo, y monocromas dorada, negra y blanca, más favicon e imagen para redes. Se presentan 2 o 3 propuestas para elegir antes de aplicarlas al sitio.

## 13. Criterios de aceptación (fase 1)

Los del instructivo que corresponden a esta fase, más:

- [ ] El sitio se publica automáticamente al hacer `push` a `main`.
- [ ] Un certificado de prueba emitido desde el panel se verifica por DNI, por código y escaneando su QR impreso.
- [ ] La 11.ª consulta en un minuto desde la misma IP es rechazada.
- [ ] Un certificado no se puede emitir sin consentimiento registrado.
- [ ] La prueba de palabras prohibidas pasa en CI.
- [ ] Lighthouse ≥ 90 en rendimiento, accesibilidad y SEO en `/` y en una página de curso, en modo móvil.

## 14. Lo que queda a criterio del constructor

Estructura de carpetas, librerías menores, diseño exacto de cada pantalla dentro de las reglas de marca, textos de apoyo (respetando el tono y las palabras permitidas), estrategia de pruebas.

## 15. Pendientes del Ateneo

- Domicilio fiscal y correo de Grupo SS Ingenieros y Constructores SRL (Libro de Reclamaciones y términos).
- Firma escaneada del Director Académico.
- Cuenta gratuita de Resend para enviar las copias de las reclamaciones.
- Crear el proyecto de Supabase y la cuenta gratuita de Cloudflare (Turnstile), siguiendo la guía que se entregará.
