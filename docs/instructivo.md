# Instructivo para IA: sitio web y plataforma del Ateneo de Ingeniería y Tecnología

Dec 16, 2026 · @Elio shem

## Propósito de este instructivo

Este documento es la especificación completa que debe seguir una IA (o un equipo de desarrollo) para construir dos productos del Ateneo de Ingeniería y Tecnología: el **sitio web público** y la **plataforma de alumnos** (aula virtual). Todo lo que la IA necesita está aquí: identidad, marca, páginas, funciones, modelo de datos, catálogo de cursos y reglas para generar el contenido.

**Cómo debe usarlo la IA:**

1. Leer el documento completo antes de escribir código.
2. Construir por fases, en el orden de la sección *Fases de entrega* al final.
3. No inventar datos institucionales que no estén aquí (dirección, teléfonos, cifras de alumnos, testimonios, convenios). Donde falte un dato, dejar un marcador visible como `[PENDIENTE: teléfono]`.
4. Todo el sitio en **español (Perú)**, con tildes y ñ correctas.
5. Cuando una regla de este documento choque con una preferencia de diseño propia de la IA, gana este documento.

## Identidad institucional

El Ateneo es un centro de capacitación profesional en ingeniería y tecnología, operado como línea de negocio de una empresa privada. No es un instituto licenciado por el MINEDU, y el sitio nunca debe dar a entender que lo es.

| Elemento | Valor |
| --- | --- |
| Nombre oficial | Ateneo de Ingeniería y Tecnología |
| Descriptor (va debajo del nombre) | Centro de Investigación y Capacitación |
| Nombre corto | El Ateneo (siglas AIT solo en documentos formales y códigos) |
| Comunidad | Sus alumnos y egresados se llaman **ateneístas** |
| Razón social | Grupo SS Ingenieros y Constructores SRL |
| RUC | 20610973681 |
| Sede | Pucallpa, Ucayali, Perú (dirección: `[PENDIENTE]`) |
| Modalidad | Virtual (plataforma) y presencial (talleres) |

**Misión:** Formar profesionales y técnicos de ingeniería, construcción y tecnología con capacitación práctica, actualizada y accesible, que se aplique al día siguiente en obra, en oficina o en código.

**Visión:** Ser al 2030 la comunidad de capacitación técnica de referencia en la Amazonía peruana, reconocida por la utilidad real de sus cursos y por la investigación aplicada que publica.

**Valores:**

- **Rigor**: contenido revisado y alineado a la normativa peruana vigente.
- **Práctica**: cada curso termina en algo que el alumno sabe hacer.
- **Comunidad**: los ateneístas aprenden, comparten y se recomiendan entre sí.
- **Transparencia**: todo certificado es verificable en línea.
- **Accesibilidad**: cursos de bajo costo y una puerta de entrada gratuita.

### Lenguaje permitido y prohibido

El sitio debe respetar estas reglas de redacción en todas sus páginas, botones y certificados.

| Usar | No usar nunca |
| --- | --- |
| curso, programa de especialización, seminario, taller | carrera, título, grado, diplomado oficial |
| certificado de aprobación / de participación | título profesional, licencia, colegiatura |
| horas académicas | créditos, créditos oficiales |
| centro de capacitación, ateneo | instituto, escuela superior, universidad |
| “certificado emitido por Grupo SS Ingenieros y Constructores SRL” | “válido ante MINEDU”, “reconocido por SUNEDU” |

En el pie de página y en la página *Nosotros* debe aparecer este aviso: *“El Ateneo de Ingeniería y Tecnología es una línea de capacitación de Grupo SS Ingenieros y Constructores SRL (RUC 20610973681). Sus cursos son de formación continua y no conducen a grados ni títulos.”*

## Marca y branding

La marca se basa en negro profundo y dorado, con tipografía serif clásica en los títulos. Debe transmitir prestigio académico, seriedad técnica y modernidad, como un ateneo clásico con herramientas actuales.

### Paleta de colores

Estos son los únicos colores permitidos. Defínelos como variables CSS o *tokens* de Tailwind con estos nombres.

| Token | Nombre | HEX | Uso |
| --- | --- | --- | --- |
| `--negro` | Negro Ateneo | #0E0E10 | Fondo principal del sitio y de la plataforma (modo oscuro) |
| `--grafito` | Grafito | #1A1A1E | Tarjetas, menús, paneles |
| `--carbon` | Carbón | #2A2A30 | Bordes, separadores, campos de formulario |
| `--oro` | Oro Ateneo | #C9A54C | Color de marca: botones principales, iconos, barras de progreso, líneas finas |
| `--oro-claro` | Oro claro | #E3C77D | Hover, resaltados, números destacados |
| `--oro-profundo` | Oro profundo | #9C7A2E | Estado presionado, bordes del dorado sobre fondo claro |
| `--marfil` | Marfil | #F4EFE4 | Texto principal sobre negro; fondo del modo claro y del certificado |
| `--piedra` | Gris piedra | #A7A29A | Texto secundario, metadatos |
| `--exito` | Verde | #4F9D69 | Curso aprobado, certificado válido |
| `--alerta` | Ámbar | #E08A3C | Pendientes, avisos |
| `--error` | Rojo | #C2483D | Errores, certificado no encontrado o anulado |
| `--info` | Azul acero | #4A7FB0 | Mensajes informativos |

**Reglas de color:**

- El dorado es un acento: como máximo 10 % de la superficie de una pantalla. Nada de fondos dorados grandes.
- Texto sobre dorado: siempre `--negro`. Texto sobre negro: `--marfil` o `--piedra`.
- Sin degradados de colores vivos. Solo se permite un degradado sutil de `--negro` a `--grafito` y un brillo metálico muy leve en el logo.
- Contraste mínimo WCAG AA (4,5:1 para texto normal).

### Tipografía

| Uso | Fuente | Peso | Notas |
| --- | --- | --- | --- |
| Títulos grandes, nombre del Ateneo, certificados | Cormorant Garamond | 600–700 | Solo desde 28 px. Aporta el carácter clásico del ateneo |
| Interfaz, cuerpo de texto, botones | Inter | 400, 500, 600 | 16 px base, interlineado 1,6 |
| Códigos de certificado, DNI, fragmentos de código | JetBrains Mono | 500 | También en las clases de programación |

Las tres son gratuitas (Google Fonts).

### Logotipo

- **Isotipo:** una letra **A** construida como un **compás de dibujo técnico**, cuyo travesaño es una línea con **tres nodos** (puntos conectados) que representan la tecnología, dentro de un círculo dorado de trazo fino. Une ingeniería (compás) y tecnología (red de nodos).
- **Logotipo:** “ATENEO” en Cormorant Garamond 700, versales, con espaciado amplio (tracking +12 %). Debajo, “DE INGENIERÍA Y TECNOLOGÍA” en Inter 500, pequeño y espaciado. Debajo, separado por una línea dorada fina, el descriptor “Centro de Investigación y Capacitación” en cursiva.
- **Versiones:** horizontal (isotipo a la izquierda), vertical (isotipo arriba), solo isotipo (favicon y avatar de redes), monocromo dorado, monocromo negro y monocromo blanco.
- Entregar el logo en **SVG**. Zona de seguridad: la altura de la “A” alrededor de todo el logo.

### Estilo visual

- **Formas:** esquinas suaves (radio de 8 px en tarjetas y 6 px en botones), bordes finos de 1 px en `--carbon` y líneas doradas de 1 px como separadores “de imprenta”.
- **Iconos:** de línea fina (Lucide o Phosphor, trazo de 1,5 px), en dorado o marfil.
- **Fotografía:** obras, laboratorios, personas trabajando con planos o laptops, con tratamiento oscuro y cálido. Usar fotos de stock con licencia libre o fotos propias, nunca imágenes de otras instituciones.
- **Motivo gráfico:** una red de nodos dorados muy tenue como textura de fondo en la portada y en los certificados.
- **Movimiento:** animaciones cortas (150–250 ms) y sobrias. Nada que rebote ni parpadee. Respetar `prefers-reduced-motion`.
- **Modo claro:** el sitio público es oscuro. La plataforma ofrece modo oscuro (predeterminado) y modo claro con fondo `--marfil`, texto `--negro` y acentos `--oro-profundo`.

### Tono de comunicación

Profesional, directo y cercano. Se trata al alumno de **tú** en la plataforma y de **usted** en certificados y documentos formales. Frases cortas, sin exageraciones (“el mejor del Perú”, “100 % garantizado”).

## Sitio web público

El sitio público presenta el Ateneo, muestra el catálogo, verifica certificados y lleva a la plataforma. Debe ser rápido, adaptable a celulares (la mayoría de visitas serán desde el celular) y optimizado para buscadores (SEO).

### Mapa del sitio

| Ruta | Página | Contenido |
| --- | --- | --- |
| `/` | Inicio | Ver secciones abajo |
| `/nosotros` | Nosotros | Historia, misión, visión, valores, respaldo empresarial, equipo docente, aviso legal |
| `/cursos` | Catálogo | Todos los cursos, con filtros por categoría, nivel, modalidad, duración y precio, y un buscador |
| `/cursos/[categoria]` | Categoría | Descripción de la especialidad y sus cursos |
| `/curso/[slug]` | Detalle del curso | Ver lista de campos abajo |
| `/verificar` | Verificar certificado | Búsqueda por DNI o por código |
| `/verificar/[codigo]` | Resultado de verificación | Destino del QR de cada certificado |
| `/investigacion` | Investigación | Artículos técnicos, guías y casos de estudio publicados por el Ateneo |
| `/docentes` | Docentes | Perfil de cada instructor (foto, especialidad, experiencia, colegiatura si aplica) |
| `/empresas` | Capacitación corporativa | Cursos a medida para empresas y municipalidades, con formulario de cotización |
| `/contacto` | Contacto | Formulario, WhatsApp, correo, mapa, horario |
| `/preguntas-frecuentes` | Preguntas frecuentes | Matrícula, pagos, certificados, verificación |
| `/terminos`, `/privacidad`, `/libro-de-reclamaciones` | Legales | Términos de uso, política de datos personales (Ley 29733), Libro de Reclamaciones virtual (obligatorio en Perú) |
| `/ingresar`, `/registro` | Acceso | Llevan a la plataforma de alumnos |

**Cabecera fija:** logo horizontal a la izquierda; menú con Cursos (menú desplegable por categorías), Nosotros, Investigación, Empresas, Verificar certificado; a la derecha, el botón secundario **Ingresar** y el botón dorado **Crear cuenta**. En celular, un menú lateral.

**Pie de página:** logo vertical, descriptor, enlaces a categorías, enlaces legales, redes sociales, RUC y razón social, aviso legal de la sección *Identidad*, ícono del Libro de Reclamaciones y botón flotante de WhatsApp en todas las páginas.

### Página principal (`/`), en orden

1. **Portada (hero):** fondo negro con la textura de nodos dorados. Título en Cormorant: *“Capacitación que se aplica en obra, en oficina y en código.”* Subtítulo: *“Cursos de ingeniería, construcción, seguridad y tecnología con certificado verificable.”* Botones: **Ver cursos** (dorado) y **Verificar certificado** (borde dorado). A la derecha, una ilustración o foto de obra con tratamiento cálido.
2. **Barra de confianza:** cuatro datos breves con icono: “Certificados con código QR”, “Clases en video, texto y audio”, “Aprende a tu ritmo” y “Respaldo de Grupo SS Ingenieros y Constructores SRL”. Sin cifras inventadas de alumnos.
3. **Especialidades:** una cuadrícula de 9 tarjetas, una por categoría (ver *Catálogo*), cada una con icono, nombre, una línea descriptiva, el número real de cursos (calculado de la base de datos) y el enlace “Ver cursos”.
4. **Cursos por categoría:** pestañas horizontales con las 9 categorías. Al elegir una, aparece un carrusel con sus cursos en tarjetas. **Tarjeta de curso:** imagen, categoría, nombre, nivel, horas académicas, número de clases, modalidad, precio (o “Gratis”), etiqueta “Certificado” y el botón “Ver curso”.
5. **Curso gratuito destacado:** banda que presenta el curso de entrada gratuito (AutoCAD con IA), con el mensaje “El curso es gratis; pagas solo si deseas el certificado”.
6. **Cómo funciona:** cuatro pasos con icono: Crea tu cuenta → Matricúlate → Avanza clase por clase → Aprueba y descarga tu certificado.
7. **Verificador rápido:** recuadro con el campo “Ingresa un DNI o un código de certificado” y el botón **Verificar**, que lleva a `/verificar`.
8. **Investigación:** los 3 artículos más recientes. Si aún no hay ninguno, la sección no se muestra.
9. **Para empresas:** banda con el texto “Capacitamos a tu equipo” y el botón **Solicitar cotización**.
10. **Testimonios:** solo con testimonios reales cargados desde el panel. Si no hay ninguno, la sección se oculta. Nunca generar testimonios ficticios.
11. **Preguntas frecuentes:** las 5 más importantes, en acordeón.
12. **Llamado final:** “Únete a la comunidad de ateneístas” con el botón **Crear cuenta gratis**.

### Página de detalle del curso (`/curso/[slug]`)

Debe mostrar: nombre, categoría, descripción, a quién va dirigido, requisitos, objetivos (“Al terminar podrás…”), temario (clases con su tipo: video, texto o audio, y su duración), docente, horas académicas, nivel, modalidad, precio del curso y del certificado, vista previa del certificado, preguntas frecuentes del curso y el botón **Matricularme** (lleva al registro si el visitante no ha iniciado sesión). Agregar datos estructurados `schema.org/Course` para SEO.

## Verificador de certificados

Cualquier persona (por ejemplo, un empleador) puede comprobar en `/verificar` que un certificado es auténtico, de tres formas: por DNI, por código o escaneando el QR.

### Búsqueda por DNI

1. Un solo campo acepta 8 dígitos (DNI) o un código de certificado; el sistema detecta cuál es. También se admite carné de extranjería (CE) desde una lista desplegable de tipo de documento.
2. Antes de buscar, se resuelve un captcha invisible (Cloudflare Turnstile) para impedir que se recorra la base de datos en masa.
3. Si el DNI tiene certificados, se muestra una tarjeta con el nombre completo del titular y, debajo, una tabla con sus certificados **vigentes**: curso, categoría, horas académicas, fecha de emisión, nota final y código. Cada fila tiene el botón **Ver certificado**.
4. Si no hay resultados: *“No encontramos certificados emitidos para ese documento. Si crees que es un error, escríbenos.”* Mismo mensaje para un DNI inexistente que para uno sin certificados.
5. Los cursos **en curso** de un alumno no se muestran en la verificación pública; solo los certificados emitidos.

### Búsqueda por código y QR

- El QR de cada certificado lleva a `/verificar/[codigo]`.
- La página de resultado muestra un sello grande: **✓ Certificado válido** (verde), **Certificado anulado** (rojo, con la fecha) o **No encontrado**.
- Debajo: nombre del titular, DNI parcialmente oculto (`****5678`), curso, horas, fecha, nota, docente y una vista del certificado en PDF que se puede descargar.

### Protección de datos personales

El DNI y el nombre son datos personales protegidos por la Ley 29733. Por eso:

- Al registrarse, el alumno acepta expresamente (casilla no marcada por defecto) que sus certificados se puedan verificar públicamente por DNI y por código.
- Nunca se muestran correo, teléfono, dirección ni fecha de nacimiento en la verificación.
- Límite de 10 consultas por minuto por IP y registro de cada consulta (fecha, IP, criterio buscado) para auditoría.
- La página de verificación por DNI no debe ser indexada por buscadores (`noindex`).

## Plataforma de alumnos (aula virtual)

La plataforma vive en el subdominio `aula.` del sitio y es donde el alumno se matricula, estudia, rinde cuestionarios y descarga sus certificados. Debe sentirse como un espacio propio y motivador: claro, elegante y con el avance siempre a la vista.

### Registro e inicio de sesión

- **Registro:** nombres, apellido paterno, apellido materno, tipo y número de documento (DNI de 8 dígitos validado; CE), correo, celular, profesión u ocupación, ciudad, contraseña (mínimo 8 caracteres) y dos casillas no marcadas: aceptación de términos y autorización de verificación pública de certificados.
- **Aviso clave:** *“Escribe tu nombre exactamente como aparece en tu DNI: así saldrá en tus certificados.”* El nombre y el DNI no se pueden editar después; solo el administrador puede corregirlos.
- El DNI debe ser único: no puede haber dos cuentas con el mismo documento.
- Confirmación del correo con un enlace y recuperación de contraseña por correo.
- Inicio de sesión con correo o DNI y contraseña, y opción de “Continuar con Google” (al entrar así por primera vez, se pide completar DNI y nombres).

### Panel del alumno (`/panel`)

Es la pantalla de inicio tras iniciar sesión. Tiene un menú lateral (Panel, Mis cursos, Catálogo, Certificados, Logros, Perfil, Ayuda) y estas secciones:

1. **Saludo y resumen:** “Hola, \[Nombre\]”, la frase de la semana y cuatro indicadores: cursos en progreso, cursos completados, certificados obtenidos y horas académicas acumuladas.
2. **Continuar donde lo dejaste:** una tarjeta grande con el último curso abierto, la clase siguiente, la barra de progreso y el botón **Continuar**.
3. **Mis cursos en progreso:** tarjetas con imagen, nombre, **barra de progreso dorada y porcentaje** (“4 de 6 clases · 67 %”), fecha del último acceso y el botón **Continuar**.
4. **Cursos completados:** tarjetas con insignia “Aprobado”, nota final, fecha y los botones **Descargar certificado** y **Compartir en LinkedIn**.
5. **Recomendados para ti:** cursos de la misma categoría que los ya tomados.
6. **Racha de estudio:** días seguidos con actividad, mostrado de forma discreta (sin castigar si se rompe).

### Mis cursos (`/mis-cursos`)

Tres pestañas: **En progreso**, **Completados** y **Todos**. Cada tarjeta lleva barra y porcentaje. Filtros por categoría y orden por último acceso o por avance.

### Catálogo interno (`/catalogo`)

Los mismos cursos del sitio público, con filtros, y el botón **Matricularme**. Un curso ya matriculado muestra “Ya estás matriculado” y el enlace al curso. Los cursos de pago muestran el precio; el pago se agrega en la fase 3 (ver *Fases de entrega*). Mientras tanto, el administrador habilita la matrícula manualmente tras recibir el pago por Yape o transferencia.

### Página del curso dentro de la plataforma

- **Encabezado:** nombre, docente, barra de progreso general con porcentaje y el botón **Continuar**.
- **Temario lateral:** lista de clases con icono de tipo (▶ video, 📄 texto, 🎧 audio), duración y estado: ✓ completada (dorado), ● en curso, 🔒 bloqueada. Al final, el **Examen final** y el **Certificado**.
- **Avance secuencial:** una clase se desbloquea al completar la anterior (y aprobar su cuestionario corto).

### Reproductor de clases

Cada clase tiene un tipo principal y puede combinar materiales.

| Tipo | Cómo se muestra | Cuándo cuenta como completada |
| --- | --- | --- |
| Video | Reproductor (YouTube no listado, Vimeo o Bunny Stream) con velocidad 0,75–2×, subtítulos y marcadores de capítulos | Al ver el 90 % del video |
| Texto | Lectura con títulos, imágenes, tablas, bloques de código, cuadros “Importante” y “Ejemplo”, y tiempo estimado de lectura | Al llegar al final y pulsar **Marcar como leída** |
| Audio | Reproductor con velocidad, transcripción desplegable y opción de descarga | Al escuchar el 90 % |

**Elementos comunes de cada clase:** objetivos al inicio, materiales descargables (PDF, plantillas, archivos de práctica), notas personales del alumno, botones **Anterior** y **Siguiente**, y al final el **cuestionario de la clase**.

**Elementos interactivos en las clases de texto:** preguntas rápidas intercaladas (“¿Qué harías aquí?” con respuesta desplegable), tarjetas que se voltean para memorizar conceptos, casos prácticos y listas de verificación descargables.

### Cuestionarios

| Tipo | Cuándo | Preguntas | Nota para aprobar | Intentos |
| --- | --- | --- | --- | --- |
| Cuestionario de clase | Al final de cada clase | 3 a 5 | 60 % | Ilimitados; no bloquea el avance si se reintenta |
| Examen final | Al terminar todas las clases | 10 a 20 | 70 % (14 sobre 20) | 3 intentos; 24 h de espera tras el tercero fallido |

- **Tipos de pregunta:** opción múltiple (una correcta), verdadero o falso, selección múltiple, ordenar pasos y relacionar columnas.
- Preguntas y alternativas en **orden aleatorio** en cada intento; el examen final se arma tomando preguntas al azar de un banco de al menos el doble de preguntas.
- **Retroalimentación:** al enviar, cada pregunta muestra si fue correcta y una explicación breve. En el examen final, la explicación aparece solo al aprobar o al agotar los intentos.
- La nota se expresa en escala vigesimal (0 a 20), como en el Perú.

### Cálculo del progreso

- Progreso del curso = clases completadas ÷ total de clases × 90 % + examen final aprobado × 10 %. Así el 100 % solo llega al aprobar el examen.
- La barra se actualiza al instante y se anima suavemente. Al llegar al 100 % aparece una celebración sobria (confeti dorado breve) y el botón **Obtener mi certificado**.

### Logros y motivación

Insignias de línea dorada: *Primera clase*, *Primer curso*, *Racha de 7 días*, *Especialista* (3 cursos de la misma categoría), *Ateneísta de honor* (10 cursos). Se ven en el perfil y se pueden compartir. Nada de rankings públicos entre alumnos.

### Perfil y notificaciones

- **Perfil:** foto, datos de contacto editables, cambio de contraseña, preferencias (modo claro u oscuro, correos).
- **Notificaciones** (en la plataforma y por correo): bienvenida, matrícula confirmada, recordatorio tras 7 días sin actividad, examen aprobado y certificado disponible.

## Certificados

El certificado se emite automáticamente cuando el alumno completa todas las clases y aprueba el examen final, siempre que el certificado esté pagado o el curso lo incluya.

### Reglas de emisión

- **Requisitos:** 100 % de clases completadas, examen final con nota de 14 o más, certificado pagado (o curso con certificado incluido) y datos personales completos.
- **Tipos:** *Certificado de aprobación* (curso con examen aprobado) y *Constancia de participación* (seminarios y talleres sin examen).
- **Anulación:** solo el administrador puede anular un certificado, indicando el motivo. Nunca se borra: queda con estado “anulado” y así aparece en el verificador.
- **Reemisión:** si se corrige el nombre, se genera un nuevo PDF con el mismo código y se guarda el historial.
- **Certificados anteriores:** el administrador puede registrar certificados ya emitidos en el pasado (individualmente o con un Excel) para que también se puedan verificar.

### Código y QR

- **Formato del código:** `AIT-[AÑO]-[CATEGORÍA]-[CORRELATIVO]-[CONTROL]`, por ejemplo `AIT-2027-SST-000123-K7`. La categoría usa las siglas del catálogo (SST, AMB, CIV, CON, ARQ, OFI, DEV, DIS, GPP). El control son 2 caracteres calculados con un hash para detectar códigos mal escritos o inventados.
- **QR:** codifica la URL `https://[dominio]/verificar/AIT-2027-SST-000123-K7`. Va en la esquina inferior derecha del certificado, de al menos 2,5 cm.

### Diseño del certificado (PDF, A4 horizontal)

- Fondo `--marfil` con la textura de nodos dorados muy tenue y un marco fino de doble línea dorada.
- **Arriba:** logo vertical centrado.
- **Centro:** “CERTIFICADO DE APROBACIÓN” en Cormorant 700 versales; “Otorgado a:”; nombre del alumno en grande (Cormorant 600); “identificado con DNI N.° 12345678”; “por haber aprobado satisfactoriamente el curso”; **nombre del curso**; “con una duración de 24 horas académicas, realizado del \[fecha de inicio\] al \[fecha de fin\], con calificación de 17 (diecisiete).”
- **Abajo:** lugar y fecha (“Pucallpa, 15 de marzo de 2027”); dos firmas con nombre y cargo (Director Académico y Docente del curso, firmas escaneadas cargadas desde el panel); código en JetBrains Mono; QR; y en letra pequeña: “Emitido por Grupo SS Ingenieros y Constructores SRL – RUC 20610973681. Verifique su autenticidad en \[dominio\]/verificar”.
- **Reverso opcional (página 2):** temario del curso con las clases y sus horas.
- El PDF se genera en el servidor, se guarda en el almacenamiento con un nombre no adivinable y se firma con un hash SHA-256 registrado en la base de datos.

### Compartir

Botón **Agregar a LinkedIn** (enlace oficial de LinkedIn para añadir certificaciones, con nombre, organización, fecha, código y URL de verificación prellenados) y botón para copiar el enlace de verificación.

## Panel de administración

El panel (`/admin`) permite gestionar todo el Ateneo sin tocar código. Hay tres roles: **Administrador** (todo), **Docente** (solo sus cursos y sus alumnos) y **Alumno**.

| Módulo | Funciones |
| --- | --- |
| Resumen | Alumnos registrados, matrículas del mes, certificados emitidos, cursos más vistos, tasa de finalización por curso, ingresos (fase 3) |
| Categorías | Crear, editar, ordenar; icono, descripción, siglas |
| Cursos | Crear y editar cursos, clases y cuestionarios con un editor visual; subir videos, audios y archivos; publicar o despublicar; duplicar curso |
| Importar contenido | Cargar un curso completo desde un archivo JSON con el formato de la sección *Modelo de datos* (así se suben los cursos generados con IA) |
| Alumnos | Buscar por DNI, nombre o correo; ver avance; corregir nombre o DNI con motivo registrado; matricular manualmente |
| Matrículas y pagos | Confirmar pagos manuales (Yape, Plin, transferencia) con captura del comprobante; liberar el certificado |
| Certificados | Emitir, reemitir, anular con motivo, registrar certificados anteriores (uno por uno o con Excel), descargar en lote |
| Investigación | Publicar artículos con editor de texto, imagen y autor |
| Testimonios | Cargar testimonios reales con autorización del alumno |
| Configuración | Datos de la empresa, firmas escaneadas, plantilla del certificado, textos legales, redes sociales, número de WhatsApp |
| Auditoría | Registro de acciones del panel y de consultas al verificador |

## Arquitectura técnica y modelo de datos

Un solo proyecto Next.js sirve el sitio público, la plataforma y el panel, con Supabase como base de datos, autenticación y almacenamiento. Es una pila económica para empezar (capa gratuita) y que escala sin reescribir.

### Tecnologías

| Capa | Tecnología |
| --- | --- |
| Aplicación | Next.js (App Router, versión estable actual) + TypeScript |
| Estilos y componentes | Tailwind CSS + shadcn/ui, adaptados a los tokens de marca |
| Base de datos, autenticación, archivos | Supabase (PostgreSQL con Row Level Security, Auth, Storage) |
| Video | YouTube no listado al inicio; Bunny Stream cuando se requiera proteger el contenido |
| Generación de PDF y QR | `@react-pdf/renderer` (o `pdf-lib`) y `qrcode`, en el servidor |
| Correo | Resend |
| Anti-bots | Cloudflare Turnstile |
| Pagos (fase 3) | Mercado Pago o Culqi (tarjeta, Yape) |
| Despliegue | Vercel; dominio propio con subdominio `aula.` |
| Analítica | Plausible o Umami (sin cookies invasivas) |

### Tablas principales

| Tabla | Campos clave |
| --- | --- |
| `profiles` | id (de Auth), tipo\_doc, num\_doc (único), nombres, ap\_paterno, ap\_materno, correo, celular, ocupacion, ciudad, rol, acepta\_verificacion, creado\_en |
| `categories` | id, slug, nombre, siglas, descripcion, icono, orden |
| `courses` | id, slug, category\_id, titulo, resumen, descripcion, dirigido\_a, requisitos, objetivos\[\], nivel (básico/intermedio/avanzado), horas\_academicas, modalidad, precio\_curso, precio\_certificado, imagen, docente\_id, publicado |
| `lessons` | id, course\_id, orden, titulo, tipo (video/texto/audio), contenido\_md, video\_url, audio\_url, transcripcion, duracion\_min, materiales\[\] |
| `quizzes` | id, course\_id, lesson\_id (nulo si es examen final), tipo (clase/final), nota\_minima, intentos\_max, num\_preguntas |
| `questions` | id, quiz\_id, tipo, enunciado, opciones (JSON), respuesta\_correcta (JSON), explicacion |
| `enrollments` | id, user\_id, course\_id, estado (activo/completado), certificado\_pagado, matriculado\_en, completado\_en |
| `lesson_progress` | user\_id, lesson\_id, completado, porcentaje\_visto, actualizado\_en |
| `quiz_attempts` | id, user\_id, quiz\_id, respuestas (JSON), nota, aprobado, creado\_en |
| `certificates` | id, codigo (único), user\_id, course\_id, tipo, nota, horas, fecha\_emision, pdf\_path, hash\_sha256, estado (vigente/anulado), motivo\_anulacion, historico (bool) |
| `verification_logs` | id, criterio, ip, resultado, creado\_en |
| `articles`, `testimonials`, `settings`, `audit_logs` | Según los módulos del panel |

**Seguridad:** las respuestas correctas de los cuestionarios nunca se envían al navegador antes de que el alumno responda; la nota se calcula en el servidor. Row Level Security en todas las tablas: cada alumno solo lee su propio progreso, intentos y certificados.

### Formato de importación de cursos (JSON)

Todo curso generado con IA se entrega en este formato para cargarlo desde *Importar contenido*:

```json
{
  "categoria": "SST",
  "slug": "uso-detector-multigases",
  "titulo": "Uso de Detector Multigases",
  "nivel": "básico",
  "horas_academicas": 12,
  "resumen": "...",
  "objetivos": ["...", "..."],
  "dirigido_a": "...",
  "clases": [
    {
      "orden": 1,
      "titulo": "...",
      "tipo": "texto",
      "duracion_min": 20,
      "contenido_md": "...",
      "guion_video": "... (si tipo = video)",
      "cuestionario": [
        {"tipo": "opcion_multiple", "enunciado": "...", "opciones": ["A", "B", "C", "D"], "correcta": 1, "explicacion": "..."}
      ]
    }
  ],
  "examen_final": {"nota_minima": 14, "preguntas_por_intento": 10, "banco": [ ... ]}
}
```

## Catálogo de cursos

El catálogo inicial tiene **9 categorías y 120 cursos**, cada uno con 5 a 7 clases y un examen final. Cada clase lleva además su cuestionario corto. Las horas son referenciales y el administrador las puede ajustar.

| Siglas | Categoría | Cursos |
| --- | --- | --- |
| SST | Seguridad y Salud en el Trabajo | 18 |
| AMB | Medio Ambiente | 12 |
| CIV | Ingeniería Civil | 14 |
| CON | Construcción y Gestión de Obras | 16 |
| ARQ | Arquitectura | 12 |
| OFI | Informática y Ofimática | 12 |
| DEV | Desarrollo de Software | 12 |
| DIS | Diseño Gráfico y Digital | 12 |
| GPP | Gestión Pública y Proyectos | 12 |

### SST · Seguridad y Salud en el Trabajo

Prevención de riesgos laborales según la Ley 29783, su reglamento, la Norma G.050 y la ISO 45001. Dirigida a supervisores, prevencionistas, residentes y trabajadores de obra, industria y minería.

| # | Curso | Nivel | Horas | Clases |
| --- | --- | --- | --- | --- |
| 1 | Supervisor de Seguridad y Salud en el Trabajo | Intermedio | 40 | 1. Rol y responsabilidades del supervisor de SST · 2. Marco legal peruano de SST · 3. Gestión de riesgos e IPERC en campo · 4. Inspecciones y observaciones planeadas · 5. Liderazgo, charlas de 5 minutos y comunicación · 6. Registros obligatorios y documentación · 7. Indicadores de desempeño en SST |
| 2 | Seminario de Inspecciones de Alto Riesgo | Básico | 12 | 1. Qué es una inspección y sus tipos · 2. Actividades de alto riesgo a inspeccionar · 3. Listas de verificación y formatos · 4. Hallazgos, clasificación y evidencias · 5. Informe y seguimiento de acciones correctivas |
| 3 | Seminario de Trabajos de Alto Riesgo | Básico | 12 | 1. Definición y clasificación de trabajos de alto riesgo · 2. Permiso Escrito para Trabajos de Alto Riesgo (PETAR) · 3. Análisis de Trabajo Seguro (ATS) · 4. Equipos de protección personal y colectiva · 5. Roles: supervisor, vigía y ejecutante · 6. Casos reales y lecciones aprendidas |
| 4 | Ley 29783 – Ley de Seguridad y Salud en el Trabajo | Básico | 16 | 1. Principios de la Ley 29783 · 2. Política y Sistema de Gestión de SST · 3. Obligaciones del empleador · 4. Derechos y obligaciones de los trabajadores · 5. Reglamento DS 005-2012-TR y modificatorias · 6. Registros obligatorios · 7. Infracciones y sanciones |
| 5 | Comité de Seguridad y Salud en el Trabajo | Básico | 12 | 1. Comité o supervisor: cuándo corresponde cada uno · 2. Conformación y proceso de elección · 3. Funciones del comité · 4. Reuniones, actas y libro del comité · 5. Plan de trabajo e informes del comité |
| 6 | IPERC – Identificación de Peligros, Evaluación de Riesgos y Controles | Intermedio | 20 | 1. Peligro, riesgo y sus diferencias · 2. Metodología IPERC paso a paso · 3. Matriz de probabilidad y severidad · 4. Jerarquía de controles · 5. IPERC de línea base y continuo · 6. Taller: IPERC de una obra de construcción |
| 7 | Investigación de Accidentes e Incidentes de Trabajo | Intermedio | 16 | 1. Accidente, incidente e incidente peligroso · 2. Notificación y plazos legales · 3. Recolección de evidencias y entrevistas · 4. Análisis de causas: árbol de causas y 5 porqués · 5. Informe de investigación · 6. Medidas correctivas y seguimiento |
| 8 | Fiscalización Laboral e Inspecciones de SUNAFIL | Intermedio | 12 | 1. SUNAFIL: funciones y competencias · 2. Tipos de actuaciones inspectivas · 3. Documentos que se exigen en una inspección de SST · 4. Infracciones leves, graves y muy graves · 5. Cómo prepararse y responder a una inspección |
| 9 | Seguridad Basada en el Comportamiento (SBC) | Intermedio | 12 | 1. Fundamentos de la SBC · 2. Actos inseguros y el modelo ABC · 3. Observación de comportamientos · 4. Retroalimentación efectiva · 5. Implementación de un programa de SBC · 6. Medición de la cultura de seguridad |
| 10 | Plan y Programa Anual de Seguridad y Salud en el Trabajo | Intermedio | 16 | 1. Estructura del Plan Anual de SST · 2. Diagnóstico y línea base · 3. Objetivos, metas e indicadores · 4. Programa anual de actividades · 5. Programa de capacitaciones y presupuesto · 6. Seguimiento y evaluación |
| 11 | Interpretación de la Norma ISO 45001 | Avanzado | 24 | 1. Estructura de alto nivel de las normas ISO · 2. Contexto de la organización y liderazgo · 3. Planificación: riesgos y oportunidades · 4. Apoyo y operación · 5. Evaluación del desempeño y auditoría interna · 6. Mejora continua · 7. Integración con ISO 9001 e ISO 14001 |
| 12 | Plan de Respuesta ante Emergencias | Básico | 12 | 1. Tipos de emergencias en el trabajo · 2. Estructura del plan y brigadas · 3. Evacuación, rutas y señalización · 4. Primeros auxilios básicos · 5. Uso de extintores · 6. Simulacros y su evaluación |
| 13 | Vigía de Seguridad | Básico | 8 | 1. Rol y responsabilidades del vigía · 2. Vigía en espacios confinados · 3. Vigía en trabajos en caliente y control de incendios · 4. Comunicación, señales y monitoreo continuo · 5. Respuesta inicial ante una emergencia |
| 14 | Supervisión de Trabajos en Excavaciones | Intermedio | 16 | 1. Peligros en excavaciones y zanjas · 2. Tipos de suelo y estabilidad de taludes · 3. Sistemas de protección: entibado, talud y apuntalamiento · 4. Interferencias y redes de servicios enterradas · 5. Accesos, salidas, acopio y bordes · 6. Inspección diaria y permiso de excavación |
| 15 | Seguridad en Trabajos en Frío y en Caliente | Intermedio | 12 | 1. Qué es un trabajo en caliente y uno en frío · 2. Peligros: incendio, explosión, humos y quemaduras · 3. Permiso de trabajo en caliente · 4. Control de fuentes de ignición y vigía contra incendios · 5. Trabajos en frío: corte mecánico, aislamiento de energías y bloqueo · 6. Casos prácticos |
| 16 | Uso de Detector Multigases | Básico | 8 | 1. Atmósferas peligrosas y por qué medirlas · 2. Partes y sensores del detector · 3. Prueba de respuesta (bump test) y calibración · 4. Técnica de medición paso a paso · 5. Interpretación de lecturas y alarmas · 6. Mantenimiento y registros *(curso modelo, desarrollado completo más abajo)* |
| 17 | Trabajos en Altura | Básico | 12 | 1. Peligros y estadísticas de caídas · 2. Sistema de detención de caídas: anclaje, arnés y conector · 3. Andamios y escaleras seguras · 4. Inspección de equipos · 5. Rescate en altura y trauma por suspensión |
| 18 | Trabajos en Espacios Confinados | Intermedio | 12 | 1. Qué es un espacio confinado · 2. Peligros atmosféricos y físicos · 3. Permiso de ingreso y roles · 4. Ventilación y monitoreo de gases · 5. Rescate en espacios confinados · 6. Caso: limpieza de un reservorio de agua |

### AMB · Medio Ambiente

Gestión y monitoreo ambiental según la normativa peruana (Ley 28611, SEIA, OEFA, Estándares de Calidad Ambiental). Dirigida a monitores ambientales, supervisores de obra, ingenieros y personal municipal.

| # | Curso | Nivel | Horas | Clases |
| --- | --- | --- | --- | --- |
| 1 | Monitor de Seguridad Ambiental | Intermedio | 40 | 1. Rol del monitor ambiental en obra y proyectos · 2. Marco legal ambiental peruano · 3. Aspectos e impactos ambientales · 4. Instrumentos de gestión ambiental · 5. Monitoreo y registros de campo · 6. Manejo de residuos y sustancias peligrosas · 7. Informes ambientales |
| 2 | Seminario de Gestión Integral de Residuos Sólidos | Básico | 12 | 1. Ley de Gestión Integral de Residuos Sólidos (DL 1278) · 2. Clasificación de residuos · 3. Minimización y segregación en la fuente · 4. Almacenamiento, transporte y disposición final · 5. Plan de manejo de residuos sólidos |
| 3 | Seminario de Estudio de Impacto Ambiental | Intermedio | 12 | 1. El SEIA y sus categorías (DIA, EIA-sd, EIA-d) · 2. Línea base ambiental y social · 3. Identificación y evaluación de impactos · 4. Estrategia de manejo ambiental · 5. Participación ciudadana · 6. Evaluación y certificación ambiental |
| 4 | Seminario de Fiscalización Ambiental | Intermedio | 12 | 1. El Sistema Nacional de Evaluación y Fiscalización Ambiental · 2. Funciones del OEFA y de las EFA · 3. Supervisión ambiental: etapas y actas · 4. Procedimiento administrativo sancionador · 5. Medidas administrativas y cómo prepararse |
| 5 | Economía Circular | Básico | 8 | 1. De la economía lineal a la circular · 2. Principios y modelos de negocio circulares · 3. Economía circular en la construcción · 4. Hoja de ruta de economía circular en el Perú · 5. Caso práctico de implementación |
| 6 | Monitoreo de la Calidad Ambiental: Aire | Intermedio | 16 | 1. Contaminantes del aire y sus fuentes · 2. ECA para aire (DS 003-2017-MINAM) · 3. Diseño de la red de monitoreo · 4. Equipos y métodos de muestreo · 5. Cadena de custodia y laboratorio · 6. Interpretación de resultados e informe |
| 7 | Monitoreo de la Calidad Ambiental: Agua | Intermedio | 16 | 1. Parámetros físicos, químicos y microbiológicos · 2. ECA para agua (DS 004-2017-MINAM) y sus categorías · 3. Protocolo de monitoreo de recursos hídricos · 4. Toma, preservación y transporte de muestras · 5. Mediciones de campo · 6. Informe de monitoreo |
| 8 | Monitoreo de la Calidad Ambiental: Suelo | Intermedio | 12 | 1. Contaminación de suelos y sus fuentes · 2. ECA para suelo (DS 011-2017-MINAM) · 3. Plan de muestreo · 4. Técnicas de muestreo y cadena de custodia · 5. Evaluación de resultados y remediación |
| 9 | Ruido Ambiental | Intermedio | 12 | 1. Fundamentos del sonido y el ruido · 2. ECA para ruido y zonas de aplicación · 3. Sonómetros: tipos y calibración · 4. Procedimiento de medición en campo · 5. Ruido en obras y medidas de control · 6. Informe de monitoreo de ruido |
| 10 | Sistema de Gestión Ambiental ISO 14001 | Avanzado | 24 | 1. Estructura de la ISO 14001 · 2. Contexto, partes interesadas y alcance · 3. Aspectos ambientales y requisitos legales · 4. Objetivos y control operacional · 5. Evaluación del desempeño y auditoría · 6. Mejora continua y certificación |
| 11 | Huella de Carbono | Intermedio | 12 | 1. Gases de efecto invernadero y cambio climático · 2. Alcances 1, 2 y 3 · 3. Cálculo con factores de emisión · 4. Huella de Carbono Perú (plataforma del MINAM) · 5. Reducción y compensación de emisiones |
| 12 | Gestión de Residuos de la Construcción y Demolición | Intermedio | 12 | 1. Marco normativo de los residuos de construcción · 2. Clasificación de residuos de obra · 3. Plan de manejo de residuos en obra · 4. Segregación, acopio y transporte autorizado · 5. Reaprovechamiento y escombreras autorizadas · 6. Registros y declaración anual |

### CIV · Ingeniería Civil

Diseño, cálculo y software de ingeniería con el Reglamento Nacional de Edificaciones (RNE). Dirigida a ingenieros civiles, bachilleres, estudiantes de últimos ciclos y técnicos proyectistas.

| # | Curso | Nivel | Horas | Clases |
| --- | --- | --- | --- | --- |
| 1 | AutoCAD Moderno con IA *(curso gratuito de entrada)* | Básico | 20 | 1. Interfaz, unidades y configuración · 2. Dibujo y edición de precisión · 3. Capas, bloques y referencias · 4. Cotas, textos y estilos · 5. Planos y ploteo con presentaciones (layouts) · 6. IA aplicada: automatizar tareas con scripts y asistentes · 7. Proyecto final: plano de una vivienda |
| 2 | Civil 3D para Obras Viales y Saneamiento | Intermedio | 32 | 1. Puntos y superficies topográficas · 2. Alineamientos horizontales · 3. Perfiles longitudinales · 4. Secciones y corredores · 5. Movimiento de tierras y volúmenes · 6. Redes de tuberías por gravedad · 7. Planos de planta y perfil |
| 3 | Análisis y Diseño Estructural con ETABS | Avanzado | 32 | 1. Modelamiento de una edificación de concreto · 2. Materiales, secciones y cargas · 3. Análisis sísmico estático y dinámico (E.030) · 4. Verificación de derivas e irregularidades · 5. Diseño de vigas y columnas · 6. Diseño de muros y losas · 7. Exportación de resultados |
| 4 | Diseño en Concreto Armado (Norma E.060) | Intermedio | 32 | 1. Propiedades del concreto y el acero · 2. Diseño por resistencia · 3. Diseño de vigas a flexión y corte · 4. Diseño de losas aligeradas y macizas · 5. Diseño de columnas · 6. Zapatas aisladas y combinadas · 7. Detallado del refuerzo |
| 5 | Diseño Sismorresistente (Norma E.030) | Intermedio | 24 | 1. Sismicidad del Perú y filosofía de diseño · 2. Zonificación, suelo y categoría de la edificación · 3. Sistemas estructurales e irregularidades · 4. Análisis estático · 5. Análisis dinámico modal espectral · 6. Control de derivas y separación entre edificios |
| 6 | Mecánica de Suelos y Cimentaciones (Norma E.050) | Intermedio | 24 | 1. Propiedades y clasificación de suelos (SUCS) · 2. Estudio de Mecánica de Suelos (EMS) · 3. Ensayos de campo y laboratorio · 4. Capacidad portante · 5. Asentamientos · 6. Selección del tipo de cimentación |
| 7 | Topografía con Estación Total y GNSS | Intermedio | 24 | 1. Fundamentos de topografía y sistemas de coordenadas (UTM, WGS84) · 2. Manejo de la estación total · 3. Levantamiento planimétrico y altimétrico · 4. Receptores GNSS y posicionamiento RTK · 5. Replanteo en obra · 6. Procesamiento de datos y planos |
| 8 | Fotogrametría con Drones | Intermedio | 20 | 1. Fundamentos de fotogrametría · 2. Normativa de la DGAC para drones · 3. Planificación de vuelo y puntos de control · 4. Procesamiento: ortofoto y nube de puntos · 5. Modelos digitales de elevación y curvas de nivel · 6. Aplicaciones en obra y catastro |
| 9 | Tecnología del Concreto | Básico | 20 | 1. Componentes del concreto · 2. Ensayos de agregados · 3. Diseño de mezclas (método ACI 211) · 4. Concreto fresco: slump y colocación · 5. Curado y resistencia · 6. Ensayo de probetas y control estadístico |
| 10 | Diseño de Sistemas de Agua Potable y Alcantarillado | Intermedio | 32 | 1. Parámetros de diseño: población y dotación · 2. Captación y línea de conducción · 3. Reservorios · 4. Redes de distribución · 5. Redes de alcantarillado · 6. Modelamiento hidráulico con WaterCAD o EPANET · 7. Normas OS del RNE aplicables |
| 11 | Pozos Tubulares y Sistemas de Bombeo | Intermedio | 20 | 1. Hidrogeología básica y acuíferos · 2. Perforación y diseño del pozo tubular · 3. Prueba de bombeo · 4. Selección de bombas: curvas y altura dinámica · 5. Equipamiento eléctrico y tableros · 6. Operación y mantenimiento |
| 12 | Hidrología e Hidráulica con HEC-HMS y HEC-RAS | Avanzado | 32 | 1. Cuencas y parámetros geomorfológicos · 2. Análisis de precipitaciones máximas · 3. Modelo lluvia-escorrentía en HEC-HMS · 4. Caudales de diseño · 5. Modelamiento hidráulico en HEC-RAS · 6. Socavación y zonas inundables |
| 13 | Diseño de Pavimentos Flexibles y Rígidos | Intermedio | 24 | 1. Tipos de pavimento y sus capas · 2. Estudio de tráfico y ESAL · 3. CBR y caracterización de la subrasante · 4. Diseño de pavimento flexible (AASHTO 93) · 5. Diseño de pavimento rígido · 6. Manual de Carreteras del MTC |
| 14 | Muros de Contención y Estabilidad de Taludes | Avanzado | 20 | 1. Empuje de tierras (Rankine y Coulomb) · 2. Tipos de muros de contención · 3. Verificación por volteo, deslizamiento y capacidad portante · 4. Diseño estructural del muro · 5. Estabilidad de taludes y factor de seguridad · 6. Drenaje y obras de protección |

### CON · Construcción y Gestión de Obras

Ejecución, supervisión, costos y control de obras públicas y privadas. Dirigida a residentes, supervisores, asistentes técnicos, maestros de obra y contratistas.

| # | Curso | Nivel | Horas | Clases |
| --- | --- | --- | --- | --- |
| 1 | Residente de Obras | Avanzado | 40 | 1. Perfil, requisitos y responsabilidades del residente · 2. Inicio de obra: entrega de terreno y replanteo · 3. Cuaderno de obra y comunicaciones · 4. Control de avance, calidad y seguridad · 5. Valorizaciones y metrados ejecutados · 6. Adicionales, deductivos y ampliaciones de plazo · 7. Recepción y liquidación de obra |
| 2 | Supervisor de Obras de Construcción Civil | Avanzado | 40 | 1. Funciones del supervisor e inspector de obra · 2. Revisión del expediente técnico · 3. Control técnico y de calidad · 4. Control de plazo y costo · 5. Revisión de valorizaciones · 6. Pronunciamiento sobre adicionales y ampliaciones · 7. Informes mensuales y finales |
| 3 | Supervisor de Obras de Edificaciones | Avanzado | 32 | 1. Particularidades de las obras de edificación · 2. Supervisión de estructuras de concreto armado · 3. Supervisión de albañilería y acabados · 4. Instalaciones sanitarias y eléctricas · 5. Pruebas y protocolos · 6. Conformidad de obra y declaratoria de edificación |
| 4 | Supervisor de Obras Viales | Avanzado | 32 | 1. Componentes de una obra vial · 2. Movimiento de tierras y explanaciones · 3. Subbase, base y control de compactación · 4. Carpeta asfáltica y pavimento rígido · 5. Obras de arte y drenaje · 6. Señalización y seguridad vial · 7. Especificaciones técnicas EG del MTC |
| 5 | Calidad en Obra Civil | Intermedio | 24 | 1. Gestión de la calidad y la ISO 9001 en construcción · 2. Plan de aseguramiento de la calidad · 3. Protocolos y registros de calidad · 4. Ensayos de laboratorio en obra · 5. No conformidades y acciones correctivas · 6. Dossier de calidad para la entrega |
| 6 | Procesos Constructivos en Edificaciones | Básico | 24 | 1. Trabajos preliminares y trazo · 2. Movimiento de tierras y cimentaciones · 3. Encofrados y acero de refuerzo · 4. Vaciado y curado de concreto · 5. Albañilería confinada · 6. Revoques, pisos y acabados · 7. Instalaciones y su secuencia |
| 7 | Elaboración de Expedientes Técnicos de Obra | Avanzado | 40 | 1. Estructura y contenido mínimo del expediente · 2. Memoria descriptiva y estudios básicos · 3. Especificaciones técnicas · 4. Metrados y presupuesto · 5. Análisis de costos unitarios y fórmula polinómica · 6. Cronograma y planos · 7. Revisión y aprobación |
| 8 | Elaboración de Fichas Técnicas (Invierte.pe) | Intermedio | 20 | 1. El ciclo de inversión en Invierte.pe · 2. Fichas técnicas: estándar, simplificada y de baja y mediana complejidad · 3. Diagnóstico y planteamiento del proyecto · 4. Costos de inversión y de operación · 5. Evaluación social y sostenibilidad · 6. Registro en el Banco de Inversiones |
| 9 | Metrados para Edificaciones | Básico | 16 | 1. Norma técnica de metrados · 2. Metrados de obras provisionales y movimiento de tierras · 3. Metrados de concreto, encofrado y acero · 4. Metrados de arquitectura · 5. Metrados de instalaciones · 6. Planillas de metrados en Excel |
| 10 | Costos y Presupuestos con S10 | Intermedio | 24 | 1. Estructura de un presupuesto de obra · 2. Análisis de costos unitarios · 3. Configuración del proyecto en S10 · 4. Partidas, insumos y rendimientos · 5. Gastos generales y utilidad · 6. Fórmula polinómica y reportes |
| 11 | Programación de Obras con MS Project | Intermedio | 20 | 1. Planificación y estructura de desglose del trabajo (EDT) · 2. Tareas, duraciones y dependencias · 3. Ruta crítica · 4. Asignación de recursos · 5. Línea base y seguimiento · 6. Curva S y reportes |
| 12 | Valorizaciones y Liquidación de Obras | Avanzado | 24 | 1. Tipos de valorización · 2. Reajustes con fórmula polinómica e índices del INEI · 3. Adelantos y amortizaciones · 4. Penalidades · 5. Liquidación del contrato de obra · 6. Casos prácticos |
| 13 | Lean Construction y Last Planner | Intermedio | 16 | 1. Principios del Lean Construction · 2. Las pérdidas en la construcción · 3. Sistema Last Planner · 4. Planificación intermedia y análisis de restricciones · 5. Porcentaje de plan cumplido (PPC) |
| 14 | Obras por Administración Directa | Intermedio | 16 | 1. Requisitos para ejecutar por administración directa · 2. Organización de la obra · 3. Requerimientos y abastecimiento · 4. Control financiero y rendiciones · 5. Informes y liquidación técnico-financiera |
| 15 | Instalaciones Sanitarias en Edificaciones | Intermedio | 20 | 1. Norma IS.010 del RNE · 2. Dotaciones y cálculo de demanda · 3. Redes de agua fría y caliente · 4. Desagüe y ventilación · 5. Cisterna, tanque elevado y equipos de bombeo · 6. Planos e isométricos |
| 16 | Maestro de Obra: Lectura de Planos y Control de Cuadrillas | Básico | 16 | 1. Lectura de planos de arquitectura y estructuras · 2. Trazo, niveles y escuadras · 3. Rendimientos de mano de obra · 4. Organización de cuadrillas · 5. Control de materiales y desperdicios |

*Nota para la IA que genere el contenido:* los cursos de residente, supervisor, valorizaciones y administración directa dependen de la normativa de contrataciones del Estado, que cambió con la Ley 32069. Antes de redactar, verificar la ley y el reglamento vigentes y citar los artículos actuales.

### ARQ · Arquitectura

Diseño, modelado BIM, visualización y normativa arquitectónica. Dirigida a arquitectos, estudiantes de arquitectura, diseñadores de interiores y proyectistas.

| # | Curso | Nivel | Horas | Clases |
| --- | --- | --- | --- | --- |
| 1 | Revit Arquitectura (BIM) | Intermedio | 32 | 1. Metodología BIM e interfaz de Revit · 2. Niveles, rejillas y muros · 3. Pisos, techos, puertas y ventanas · 4. Escaleras, barandas y rampas · 5. Familias paramétricas · 6. Tablas de cantidades · 7. Planos y láminas |
| 2 | SketchUp para Arquitectura | Básico | 20 | 1. Interfaz y herramientas de dibujo · 2. Modelado de una vivienda · 3. Grupos, componentes y etiquetas · 4. Materiales y texturas · 5. Extensiones útiles · 6. Escenas y exportación |
| 3 | Visualización Arquitectónica con Twinmotion y D5 Render | Intermedio | 20 | 1. Flujo de trabajo desde Revit o SketchUp · 2. Materiales realistas · 3. Iluminación natural y artificial · 4. Vegetación, personas y entorno · 5. Imágenes de alta calidad · 6. Recorridos virtuales en video |
| 4 | Diseño de Viviendas según el RNE (Normas A.010 y A.020) | Intermedio | 20 | 1. Condiciones generales de diseño · 2. Norma A.020 Vivienda · 3. Dimensiones mínimas y ambientes · 4. Iluminación y ventilación · 5. Circulaciones y escaleras · 6. Caso: vivienda unifamiliar de un lote de 8 x 20 m |
| 5 | Accesibilidad Universal (Norma A.120) | Básico | 12 | 1. Accesibilidad y diseño universal · 2. Rampas, pasamanos y pendientes · 3. Servicios higiénicos accesibles · 4. Estacionamientos y señalización · 5. Revisión de un proyecto real |
| 6 | Arquitectura Bioclimática en Clima Tropical Húmedo | Intermedio | 16 | 1. El clima amazónico y el confort térmico · 2. Orientación y asoleamiento · 3. Ventilación cruzada y efecto chimenea · 4. Protección solar y aleros · 5. Materiales locales · 6. Manejo del agua de lluvia |
| 7 | Diseño de Interiores | Básico | 20 | 1. Principios del diseño interior · 2. Teoría del color aplicada · 3. Mobiliario y ergonomía · 4. Iluminación de interiores · 5. Materiales y acabados · 6. Presentación al cliente |
| 8 | Licencias de Edificación y Habilitación Urbana (Ley 29090) | Intermedio | 16 | 1. Marco legal de licencias · 2. Modalidades A, B, C y D · 3. Requisitos y expediente · 4. Revisores urbanos y comisiones técnicas · 5. Conformidad de obra y declaratoria de edificación |
| 9 | Planeamiento Urbano y Zonificación | Intermedio | 16 | 1. Instrumentos de planificación urbana · 2. Zonificación y usos del suelo · 3. Parámetros urbanísticos y edificatorios · 4. Habilitaciones urbanas · 5. Espacio público y movilidad |
| 10 | Gestión BIM (ISO 19650 y Plan BIM Perú) | Avanzado | 24 | 1. Niveles de madurez BIM · 2. Serie ISO 19650 · 3. Plan BIM Perú y su guía nacional · 4. Plan de Ejecución BIM (BEP) · 5. Entorno de datos comunes · 6. Coordinación y detección de interferencias |
| 11 | Construcción con Madera y Bambú (Normas E.010 y E.100) | Intermedio | 16 | 1. Especies maderables de la Amazonía · 2. Propiedades y clasificación de la madera · 3. Uniones y sistemas constructivos · 4. El bambú como material estructural · 5. Protección contra humedad, insectos y fuego · 6. Caso: módulo de vivienda en madera |
| 12 | Presentación de Proyectos: Láminas y Portafolio | Básico | 12 | 1. Composición de láminas · 2. Diagramas y gráficos arquitectónicos · 3. Postproducción de imágenes · 4. Portafolio profesional · 5. Presentación oral ante el cliente o jurado |

### OFI · Informática y Ofimática

Herramientas digitales para el trabajo diario en oficina y en obra. Dirigida a profesionales de cualquier especialidad, asistentes administrativos y estudiantes.

| # | Curso | Nivel | Horas | Clases |
| --- | --- | --- | --- | --- |
| 1 | Excel Básico | Básico | 16 | 1. Interfaz, celdas y formatos · 2. Fórmulas y referencias · 3. Funciones esenciales (SUMA, PROMEDIO, SI) · 4. Ordenar y filtrar · 5. Gráficos · 6. Impresión y configuración de página |
| 2 | Excel Intermedio | Intermedio | 20 | 1. Funciones lógicas anidadas · 2. BUSCARX y funciones de búsqueda · 3. Tablas y formato condicional · 4. Validación de datos y listas desplegables · 5. Tablas dinámicas · 6. Funciones de fecha y texto |
| 3 | Excel Avanzado y Macros | Avanzado | 24 | 1. Funciones de matriz dinámica (FILTRAR, UNICOS, LET) · 2. Power Query · 3. Modelo de datos y Power Pivot · 4. Grabadora de macros · 5. Introducción a VBA · 6. Automatización de un reporte |
| 4 | Excel para Ingenieros | Intermedio | 20 | 1. Planillas de metrados · 2. Hojas de cálculo estructural e hidráulico · 3. Cronogramas y curva S · 4. Control de valorizaciones · 5. Gráficos técnicos · 6. Plantillas reutilizables |
| 5 | Word Profesional | Básico | 12 | 1. Estilos y formato consistente · 2. Tablas de contenido e índices · 3. Secciones, encabezados y numeración · 4. Citas y referencias (APA) · 5. Combinación de correspondencia |
| 6 | PowerPoint para Presentaciones Efectivas | Básico | 12 | 1. Estructura de una presentación · 2. Diseño visual y plantillas · 3. Gráficos e infografías · 4. Animaciones con propósito · 5. Técnicas para exponer |
| 7 | Power BI para Análisis de Datos | Intermedio | 24 | 1. Conexión y transformación de datos · 2. Modelo de datos y relaciones · 3. Introducción a DAX · 4. Visualizaciones · 5. Dashboard de control de obra · 6. Publicación y uso compartido |
| 8 | Google Workspace para Equipos | Básico | 12 | 1. Drive y organización de archivos · 2. Docs y Sheets colaborativos · 3. Forms para encuestas e inspecciones · 4. Calendar y Meet · 5. Flujos de trabajo en equipo |
| 9 | Inteligencia Artificial para Profesionales | Básico | 12 | 1. Qué es la IA generativa y cómo funciona · 2. Cómo escribir buenas instrucciones (prompts) · 3. IA para redactar informes y documentos · 4. IA para analizar datos y hojas de cálculo · 5. Uso responsable, privacidad y verificación de resultados · 6. Casos aplicados a ingeniería y oficina |
| 10 | Ensamblaje y Mantenimiento de Computadoras | Básico | 16 | 1. Componentes de una PC · 2. Ensamblaje paso a paso · 3. Instalación de Windows y controladores · 4. Mantenimiento preventivo · 5. Diagnóstico de fallas comunes · 6. Copias de seguridad |
| 11 | Redes de Computadoras | Intermedio | 20 | 1. Conceptos y modelo OSI · 2. Direccionamiento IP y subredes · 3. Cableado estructurado · 4. Configuración de routers y switches · 5. Redes Wi-Fi · 6. Solución de problemas de red |
| 12 | Ciberseguridad para Usuarios y Empresas | Básico | 12 | 1. Amenazas comunes: phishing, malware y ransomware · 2. Contraseñas y autenticación en dos pasos · 3. Seguridad en el correo y la navegación · 4. Protección de redes domésticas y de oficina · 5. Respaldo y respuesta ante incidentes |

### DEV · Desarrollo de Software

Programación y desarrollo de aplicaciones desde cero hasta proyectos reales. Dirigida a estudiantes, profesionales que quieren automatizar su trabajo y personas que buscan entrar al mundo del software.

| # | Curso | Nivel | Horas | Clases |
| --- | --- | --- | --- | --- |
| 1 | Fundamentos de Programación con Python | Básico | 24 | 1. Instalación y primer programa · 2. Variables, tipos y operadores · 3. Condicionales · 4. Bucles · 5. Funciones · 6. Listas y diccionarios · 7. Proyecto: calculadora de presupuestos |
| 2 | Python para Ingenieros: Automatización y Datos | Intermedio | 24 | 1. Leer y escribir Excel con pandas · 2. Limpieza y análisis de datos · 3. Gráficos con matplotlib · 4. Automatizar reportes en Word y PDF · 5. Tareas repetitivas con scripts · 6. Proyecto: reporte automático de avance de obra |
| 3 | Programación Orientada a Objetos con C# | Intermedio | 24 | 1. Clases y objetos · 2. Encapsulamiento y propiedades · 3. Herencia · 4. Polimorfismo e interfaces · 5. Colecciones y LINQ · 6. Proyecto: sistema de inventario |
| 4 | Desarrollo Web: HTML, CSS y JavaScript | Básico | 32 | 1. Cómo funciona la web · 2. HTML semántico · 3. CSS: diseño y Flexbox · 4. CSS Grid y diseño adaptable · 5. JavaScript básico · 6. Manipulación del DOM y eventos · 7. Proyecto: página de presentación profesional |
| 5 | JavaScript Moderno | Intermedio | 24 | 1. Sintaxis ES6+ · 2. Arreglos y objetos a fondo · 3. Programación asíncrona: promesas y async/await · 4. Consumo de APIs con fetch · 5. Módulos · 6. Proyecto: app del clima |
| 6 | Desarrollo Frontend con React | Intermedio | 32 | 1. Componentes y JSX · 2. Props y estado · 3. Hooks esenciales · 4. Formularios · 5. Enrutamiento · 6. Consumo de APIs · 7. Proyecto: tablero de tareas |
| 7 | Backend con Node.js y Express | Intermedio | 32 | 1. Node.js y npm · 2. Servidor con Express · 3. API REST: rutas y controladores · 4. Conexión a base de datos · 5. Autenticación con JWT · 6. Validación y manejo de errores · 7. Despliegue |
| 8 | Bases de Datos SQL con PostgreSQL | Intermedio | 24 | 1. Modelo relacional · 2. Diseño de tablas y normalización · 3. Consultas SELECT · 4. JOIN y subconsultas · 5. Índices y rendimiento · 6. Vistas, funciones y transacciones |
| 9 | Git y GitHub | Básico | 12 | 1. Control de versiones · 2. Commits e historial · 3. Ramas y fusiones · 4. Repositorios remotos en GitHub · 5. Pull requests y trabajo en equipo |
| 10 | Desarrollo de Apps Móviles con Flutter | Intermedio | 32 | 1. Dart básico · 2. Widgets y diseño de pantallas · 3. Navegación · 4. Manejo de estado · 5. Consumo de APIs y almacenamiento local · 6. Publicación en Play Store · 7. Proyecto: app de inspecciones de obra |
| 11 | Programación con Inteligencia Artificial | Intermedio | 16 | 1. Asistentes de código y cómo trabajar con ellos · 2. Uso de APIs de modelos de lenguaje · 3. Escribir instrucciones para tareas de programación · 4. Revisar y probar el código generado · 5. Proyecto: asistente que responde preguntas sobre documentos |
| 12 | Linux para Desarrolladores | Básico | 16 | 1. Instalación y sistema de archivos · 2. Terminal y comandos esenciales · 3. Permisos y usuarios · 4. Paquetes y servicios · 5. Scripts en Bash · 6. SSH y servidores |

### DIS · Diseño Gráfico y Digital

Diseño visual, marca, interfaces y contenido para redes. Dirigida a diseñadores, emprendedores, comunicadores y profesionales que necesitan presentar mejor su trabajo.

| # | Curso | Nivel | Horas | Clases |
| --- | --- | --- | --- | --- |
| 1 | Fundamentos del Diseño Gráfico | Básico | 16 | 1. Elementos y principios del diseño · 2. Composición y retícula · 3. Teoría del color · 4. Tipografía · 5. Jerarquía visual · 6. Análisis de piezas reales |
| 2 | Adobe Photoshop | Básico | 20 | 1. Interfaz y documentos · 2. Capas y máscaras · 3. Selecciones y recortes · 4. Retoque fotográfico · 5. Ajustes de color · 6. Herramientas con IA (relleno generativo) · 7. Exportación para web e impresión |
| 3 | Adobe Illustrator | Básico | 20 | 1. Gráficos vectoriales e interfaz · 2. Formas y la herramienta Pluma · 3. Color, degradados y trazos · 4. Tipografía vectorial · 5. Iconos e ilustración · 6. Preparación de archivos para imprenta |
| 4 | Diseño de Identidad de Marca | Intermedio | 20 | 1. Estrategia de marca · 2. Investigación y concepto · 3. Diseño del logotipo · 4. Paleta y tipografía de marca · 5. Aplicaciones de la marca · 6. Manual de identidad visual |
| 5 | Diseño UX/UI con Figma | Intermedio | 24 | 1. Principios de experiencia de usuario · 2. Investigación y usuarios tipo · 3. Wireframes · 4. Componentes y sistemas de diseño en Figma · 5. Prototipos interactivos · 6. Pruebas de usabilidad · 7. Entrega a desarrollo |
| 6 | Canva para Profesionales | Básico | 8 | 1. Interfaz y plantillas · 2. Kit de marca · 3. Publicaciones para redes · 4. Presentaciones y documentos · 5. Herramientas con IA de Canva |
| 7 | Diseño para Redes Sociales | Básico | 12 | 1. Formatos y medidas de cada red · 2. Línea gráfica y plantillas · 3. Carruseles que informan · 4. Historias y reels · 5. Calendario de contenidos |
| 8 | Edición de Video con DaVinci Resolve | Intermedio | 20 | 1. Proyecto y medios · 2. Edición en la línea de tiempo · 3. Transiciones y textos · 4. Corrección de color · 5. Audio en Fairlight · 6. Exportación para redes y YouTube |
| 9 | Motion Graphics con After Effects | Avanzado | 24 | 1. Composiciones y capas · 2. Fotogramas clave y curvas de animación · 3. Animación de textos · 4. Formas y máscaras · 5. Animación de logotipos · 6. Exportación |
| 10 | Fotografía de Producto y Arquitectura | Básico | 12 | 1. Exposición: apertura, velocidad e ISO · 2. Composición fotográfica · 3. Iluminación natural y artificial · 4. Fotografía de interiores y fachadas · 5. Edición en Lightroom |
| 11 | Diseño Editorial con InDesign | Intermedio | 16 | 1. Documentos y páginas maestras · 2. Estilos de párrafo y carácter · 3. Retículas editoriales · 4. Imágenes y tablas · 5. Revistas, catálogos e informes · 6. Exportación a PDF interactivo |
| 12 | Diseño con Inteligencia Artificial | Básico | 12 | 1. Panorama de herramientas de IA para diseño · 2. Generación de imágenes con instrucciones · 3. Edición y mejora de imágenes con IA · 4. Derechos de autor y uso ético · 5. Flujo de trabajo combinado IA + diseño manual |

### GPP · Gestión Pública y Proyectos

Inversión pública, contrataciones del Estado y dirección de proyectos. Dirigida a servidores públicos de municipalidades y gobiernos regionales, consultores, contratistas y jefes de proyecto.

| # | Curso | Nivel | Horas | Clases |
| --- | --- | --- | --- | --- |
| 1 | Contrataciones Públicas (Ley 32069 y su reglamento) | Intermedio | 32 | 1. Principios y ámbito de la nueva ley · 2. Actores del proceso de contratación · 3. Planificación y actuaciones preparatorias · 4. Procedimientos de selección · 5. Ejecución contractual · 6. Contratación de obras · 7. Infracciones y sanciones |
| 2 | Elaboración de Términos de Referencia y Especificaciones Técnicas | Intermedio | 16 | 1. El requerimiento en la contratación pública · 2. Estructura de los términos de referencia · 3. Especificaciones técnicas de bienes · 4. Requisitos de calificación · 5. Errores frecuentes y observaciones |
| 3 | Formulación y Evaluación de Proyectos de Inversión (Invierte.pe) | Avanzado | 32 | 1. Sistema Nacional de Programación Multianual y Gestión de Inversiones · 2. Identificación: diagnóstico y árbol de problemas · 3. Formulación: demanda, oferta y brecha · 4. Alternativas técnicas y costos · 5. Evaluación social: costo-beneficio y costo-eficacia · 6. Sostenibilidad y gestión del riesgo · 7. Formatos y aplicativos del Banco de Inversiones |
| 4 | Presupuesto Público | Intermedio | 20 | 1. Sistema Nacional de Presupuesto Público · 2. Clasificadores presupuestarios · 3. Fases: programación, formulación, aprobación, ejecución y evaluación · 4. Modificaciones presupuestarias · 5. Presupuesto por resultados |
| 5 | SIAF-RP: Registro Administrativo | Intermedio | 20 | 1. Estructura del SIAF-RP · 2. Certificación y compromiso anual · 3. Compromiso mensual y devengado · 4. Girado y pagado · 5. Consulta amigable y reportes |
| 6 | Gestión de Proyectos con la Guía PMBOK | Intermedio | 32 | 1. Fundamentos de dirección de proyectos · 2. Principios y dominios de desempeño · 3. Alcance y cronograma · 4. Costos y valor ganado · 5. Riesgos · 6. Interesados y comunicaciones · 7. Cierre y lecciones aprendidas |
| 7 | Control Gubernamental | Intermedio | 16 | 1. Sistema Nacional de Control y la Contraloría · 2. Control previo, simultáneo y posterior · 3. Control concurrente en obras · 4. Responsabilidades de los funcionarios · 5. Cómo atender un informe de control |
| 8 | Obras por Impuestos y Asociaciones Público-Privadas | Avanzado | 20 | 1. Inversión privada y desarrollo económico · 2. Mecanismo de Obras por Impuestos · 3. Fases y actores · 4. Asociaciones Público-Privadas: tipos y fases · 5. ProInversión y entidades públicas · 6. Casos peruanos |
| 9 | Gestión del Riesgo de Desastres | Básico | 16 | 1. El SINAGERD y sus componentes · 2. Peligro, vulnerabilidad y riesgo · 3. Evaluación de riesgos (EVAR) · 4. Prevención y reducción del riesgo · 5. Preparación y respuesta · 6. Riesgos en la Amazonía: inundaciones y deslizamientos |
| 10 | Arbitraje y Solución de Controversias en Contratos de Obra | Avanzado | 16 | 1. Controversias frecuentes en obras · 2. Conciliación · 3. Junta de Resolución de Disputas · 4. Arbitraje: etapas y laudo · 5. Preparación de pruebas y peritajes |
| 11 | Gestión por Resultados y Modernización del Estado | Básico | 12 | 1. Política Nacional de Modernización de la Gestión Pública · 2. Gestión por procesos · 3. Indicadores y metas · 4. Gobierno digital · 5. Calidad de los servicios al ciudadano |
| 12 | Gestión Ágil de Proyectos con Scrum | Básico | 12 | 1. Manifiesto ágil · 2. Roles de Scrum · 3. Eventos: sprint, planificación, revisión y retrospectiva · 4. Artefactos y tablero Kanban · 5. Scrum fuera del software |

## Curso modelo: Uso de Detector Multigases

Este curso está desarrollado completo como **patrón de calidad**: la IA que genere los otros 119 cursos debe igualar su estructura, profundidad y estilo. También se carga tal cual en la plataforma como primer curso de prueba.

**Ficha:** SST · Básico · 8 horas académicas · 6 clases · Dirigido a trabajadores, vigías y supervisores que ingresan o vigilan espacios confinados, excavaciones, buzones, pozos y reservorios.

**Al terminar podrás:** reconocer una atmósfera peligrosa, verificar que tu detector funciona antes de usarlo, medir correctamente a distintas alturas, interpretar lecturas y alarmas, y llevar los registros del equipo.

> **Advertencia de seguridad (se muestra al inicio del curso):** este curso no reemplaza la capacitación específica del fabricante de tu equipo ni el procedimiento de tu empresa. Los valores de alarma de tu detector deben configurarse según el manual del fabricante y los límites legales vigentes. Ante cualquier alarma: sal del área primero y analiza después.

### Clase 1 · Atmósferas peligrosas y por qué medirlas (texto, 20 min)

Una **atmósfera peligrosa** es aire que puede matarte o herirte sin que lo notes. La mayoría de los gases peligrosos no tienen color y muchos no tienen olor, por eso los sentidos no sirven: solo un detector calibrado dice qué hay en el aire.

Hay tres tipos de atmósfera peligrosa:

| Tipo | Qué ocurre | Ejemplo en obra |
| --- | --- | --- |
| Deficiente o enriquecida en oxígeno | El aire normal tiene 20,9 % de O₂. Por debajo de 19,5 % falta oxígeno; por encima de 23,5 % aumenta el riesgo de incendio | Un reservorio cerrado donde la oxidación del metal consumió el oxígeno |
| Inflamable o explosiva | Hay gas o vapor combustible en cantidad suficiente para encenderse | Metano en un buzón de desagüe; vapores de combustible en una zanja |
| Tóxica | Hay un gas que daña el cuerpo aun en concentraciones pequeñas | Sulfuro de hidrógeno (H₂S) en alcantarillas; monóxido de carbono (CO) por un motor o generador encendido cerca |

**El dato que salva vidas:** cada vez que el oxígeno baja 1 punto (de 20,9 % a 19,9 %), casi 5 % del aire fue reemplazado por otro gas, es decir, unas 48 000 ppm de algo que no sabes qué es. Una baja pequeña de oxígeno es una señal grave.

**Unidades que vas a leer:** % de volumen (para el oxígeno), % LIE (para gases inflamables; ver clase 5) y ppm, partes por millón (para tóxicos). 10 000 ppm equivalen a 1 % de volumen.

**¿Qué harías aquí?** *Un compañero se desmaya dentro de un pozo. Tu primer impulso es bajar a sacarlo.* → Respuesta desplegable: No bajes. La mayoría de las muertes en espacios confinados son de rescatistas improvisados. Da la alarma, activa el plan de rescate y ventila sin entrar.

**Cuestionario de la clase 1**

1. ¿Qué porcentaje de oxígeno tiene el aire normal? a) 15 % · **b) 20,9 %** · c) 23,5 % · d) 78 %. *Explicación: el aire tiene 20,9 % de O₂; el 78 % es nitrógeno.*
2. Verdadero o falso: si no huele a nada, el aire es seguro. **Falso.** *Muchos gases peligrosos no tienen olor, y el H₂S en concentraciones altas paraliza el olfato.*
3. Una lectura de O₂ de 19,0 % indica: a) aire normal · b) atmósfera enriquecida · **c) atmósfera deficiente en oxígeno** · d) error del equipo. *Explicación: por debajo de 19,5 % la atmósfera es deficiente.*
4. ¿Cuántas ppm equivalen a 1 % de volumen? a) 100 · b) 1000 · **c) 10 000** · d) 100 000.

### Clase 2 · Partes y sensores del detector (video, 15 min)

**Guion del video:**

- **Escena 1 (0:00–1:30):** presentación de un detector de 4 gases sobre una mesa. Narración: “El detector multigases más común mide cuatro cosas: oxígeno, gases inflamables, sulfuro de hidrógeno y monóxido de carbono.”
- **Escena 2 (1:30–5:00):** señalar cada parte: pantalla, botones, alarma sonora, luces de alarma, vibrador, entrada de los sensores con su filtro, clip, cargador o baterías, y la bomba de muestreo con su manguera.
- **Escena 3 (5:00–10:00):** animación de los sensores por dentro: sensor **electroquímico** para O₂, H₂S y CO (una pequeña celda que produce corriente según el gas); sensor **catalítico** para inflamables (quema el gas en una perla caliente y mide el calor), o sensor **infrarrojo** en equipos más nuevos.
- **Escena 4 (10:00–13:00):** limitaciones. El sensor catalítico necesita oxígeno para leer bien, y siliconas, plomo o concentraciones altas de H₂S lo pueden dañar (“envenenar”). Los sensores electroquímicos tienen vida útil limitada y les afectan el calor y la humedad extremos.
- **Escena 5 (13:00–15:00):** difusión frente a bomba. En modo difusión el aire llega solo al sensor y mide donde estás; con bomba y manguera puedes medir un espacio **antes** de entrar.

**Cuestionario de la clase 2**

1. ¿Qué tipo de sensor se usa normalmente para el H₂S y el CO? a) catalítico · **b) electroquímico** · c) infrarrojo · d) fotoiónico.
2. ¿Por qué se usa una bomba de muestreo? **a) Para medir un espacio antes de entrar en él** · b) para cargar la batería · c) para calibrar · d) para enfriar el sensor.
3. Verdadero o falso: el sensor catalítico puede dar lecturas erróneas si falta oxígeno. **Verdadero.**

### Clase 3 · Prueba de respuesta (bump test) y calibración (video, 15 min)

**Guion del video:**

- **Escena 1:** diferencia entre las dos pruebas. **Prueba de respuesta** (bump test): exponer el equipo brevemente a un gas de concentración conocida para confirmar que los sensores responden y las alarmas suenan. **Calibración**: ajustar la lectura del equipo para que coincida exactamente con esa concentración conocida.
- **Escena 2: cuándo hacer cada una.** La prueba de respuesta, **antes de cada día de uso**. La calibración, con la frecuencia que indique el fabricante y siempre que el equipo falle una prueba de respuesta, reciba un golpe fuerte o esté expuesto a una concentración alta.
- **Escena 3: demostración de la prueba de respuesta**, paso a paso: (1) encender en aire limpio y esperar el autodiagnóstico; (2) hacer el ajuste a cero en aire limpio; (3) conectar el cilindro de gas de prueba con su regulador y adaptador; (4) aplicar el gas; (5) comprobar que todas las lecturas suben y que suenan la alarma sonora, la visual y la vibración; (6) registrar el resultado.
- **Escena 4:** errores comunes: gas de prueba vencido, ajuste a cero dentro del espacio contaminado, saltarse la prueba “porque ayer funcionaba”.
- **Escena 5:** el equipo que falla la prueba se retira de uso y se etiqueta “NO USAR”.

**Cuestionario de la clase 3**

1. ¿Con qué frecuencia se hace la prueba de respuesta? a) una vez al año · b) una vez al mes · **c) antes de cada día de uso** · d) solo cuando suena una alarma.
2. ¿Dónde se hace el ajuste a cero? a) dentro del espacio confinado · **b) en aire limpio, lejos de fuentes de gas** · c) junto al escape de un vehículo · d) en cualquier lugar.
3. Ordena los pasos: encender en aire limpio → ajuste a cero → aplicar gas de prueba → verificar alarmas → registrar.
4. Si el detector falla la prueba de respuesta, ¿qué haces? **a) Lo retiro de uso y lo mando a calibrar** · b) lo uso con cuidado · c) lo apago y lo enciendo · d) le cambio la batería y lo uso.

### Clase 4 · Técnica de medición paso a paso (texto, 25 min)

Medir bien es tan importante como tener un buen equipo. Un detector que mide en el lugar equivocado da una falsa sensación de seguridad.

**Antes de entrar, siempre desde afuera.** Con la bomba y la manguera, mide el espacio sin abrirlo del todo o desde el borde, antes de que nadie entre.

**Orden de lectura:** primero **oxígeno**, después **inflamables** y al final **tóxicos**. El oxígeno va primero porque el sensor de inflamables necesita oxígeno para leer bien.

**Mide en tres niveles,** porque los gases se separan según su peso:

| Nivel | Qué gases tienden a acumularse | Ejemplo |
| --- | --- | --- |
| Arriba | Gases más livianos que el aire | Metano |
| Al medio | Gases de peso similar al aire | Monóxido de carbono |
| Abajo | Gases más pesados que el aire | Sulfuro de hidrógeno, vapores de combustible |

- Baja la manguera por tramos de aproximadamente **1,2 m** y detén en cada tramo el tiempo suficiente para que la muestra llegue al sensor. El tiempo depende del largo de la manguera y del equipo: revísalo en el manual.
- Mide también en las esquinas y zonas sin ventilación.
- Anota cada lectura con hora, nivel y nombre de quien midió.

**Durante el trabajo:** quien entra lleva el detector encendido en modo difusión, a la altura de la zona de respiración (pecho o cuello), durante toda la tarea. Las condiciones cambian: una soldadura, una bomba a combustión o lodo removido pueden liberar gases en minutos.

**Caso práctico:** *Antes de limpiar un reservorio de agua mides: arriba O₂ 20,9 %, LIE 0 %, CO 0, H₂S 0; abajo, junto al lodo, O₂ 20,1 %, LIE 0 %, CO 0, H₂S 6 ppm.* → ¿Se puede entrar? Respuesta desplegable: No todavía. Hay H₂S al fondo y el oxígeno bajó, señal de que otro gas desplazó aire. Ventila, vuelve a medir y aplica el procedimiento y el permiso de tu empresa.

**Cuestionario de la clase 4**

1. ¿En qué orden se leen los gases? **a) Oxígeno, inflamables, tóxicos** · b) tóxicos, inflamables, oxígeno · c) inflamables, oxígeno, tóxicos · d) da igual.
2. ¿Dónde se acumula normalmente el H₂S? a) arriba · b) al medio · **c) abajo** · d) se reparte igual.
3. Verdadero o falso: si la medición inicial fue buena, ya no hace falta llevar el detector dentro. **Falso.** *Las condiciones cambian durante el trabajo.*
4. ¿Cada cuánto se baja la manguera al medir por niveles? a) 10 cm · **b) alrededor de 1,2 m** · c) 5 m · d) solo se mide arriba.

### Clase 5 · Interpretación de lecturas y alarmas (audio, 15 min)

**Guion del audio** (conversación entre un supervisor y un vigía; se entrega con transcripción):

- **El % LIE explicado:** el Límite Inferior de Explosividad (LIE, o LEL en inglés) es la concentración mínima de un gas que puede encenderse. Para el metano es 5 % de volumen. El detector no muestra el gas en volumen, sino qué parte del camino hacia ese límite ya se recorrió: 10 % LIE de metano equivale a 0,5 % de volumen. Por eso una lectura de 10 % LIE ya es una alarma.
- **Niveles de alarma:** el equipo tiene alarma baja y alarma alta para cada gas, y alarmas por exposición promedio (TWA) y de corta duración (STEL) para los tóxicos. Los valores vienen de fábrica, pero la empresa debe revisarlos según los límites legales y su procedimiento. Cada trabajador debe conocer los valores de **su** equipo.
- **Regla de oro:** suena una alarma → sales, avisas, y solo después se investiga la causa. Nunca se silencia una alarma para “terminar rápido”.
- **Lecturas extrañas:** si la lectura de inflamables sube y luego cae a cero o muestra un signo de “fuera de rango”, la concentración puede ser tan alta que superó la escala; se trata como atmósfera explosiva. Una lectura negativa o que no se estabiliza indica un problema del equipo.

**Cuestionario de la clase 5**

1. Si el LIE del metano es 5 % de volumen, ¿a cuánto equivale una lectura de 10 % LIE? a) 10 % de volumen · b) 5 % de volumen · **c) 0,5 % de volumen** · d) 50 % de volumen.
2. Suena la alarma de H₂S mientras trabajas. ¿Qué haces primero? a) Miro la pantalla y decido · b) silencio la alarma · **c) salgo del área y aviso** · d) termino la tarea.
3. Verdadero o falso: si la lectura de inflamables sube y luego cae a cero, el peligro pasó. **Falso.** *Puede indicar una concentración por encima de la escala.*

### Clase 6 · Mantenimiento y registros (texto, 15 min)

- **Cuidado diario:** limpiar con un paño húmedo sin solventes ni siliconas, revisar que los filtros no estén tapados, cargar la batería y guardar en lugar seco.
- **Inspección antes del uso:** carcasa sin golpes, pantalla legible, manguera sin cortes ni dobleces, fecha de la última calibración vigente.
- **Registros obligatorios del equipo:** pruebas de respuesta (fecha, resultado, responsable), calibraciones (fecha, gas usado, lote y vencimiento del cilindro), mediciones de cada trabajo y alarmas ocurridas.
- **Fin de la vida útil:** los sensores se reemplazan según el fabricante o cuando ya no pasan la calibración.
- **Descargable:** plantilla en Excel del registro diario de pruebas de respuesta y mediciones.

**Cuestionario de la clase 6**

1. ¿Qué producto no debes usar para limpiar el detector? a) paño húmedo · **b) limpiadores con silicona o solventes** · c) paño seco · d) aire limpio a baja presión.
2. ¿Qué dato debe registrarse en cada calibración? **a) Fecha, gas usado, lote y vencimiento del cilindro** · b) solo la fecha · c) el color del equipo · d) el clima.
3. Verdadero o falso: un sensor dura para siempre si el equipo se cuida bien. **Falso.**

### Examen final (banco de 20 preguntas; se toman 10 al azar; nota mínima 14/20)

1. Por debajo de qué porcentaje de O₂ la atmósfera es deficiente: **19,5 %** (distractores: 20,9 %, 23,5 %, 16 %).
2. Por encima de qué porcentaje de O₂ la atmósfera es enriquecida: **23,5 %** (19,5 %, 20,9 %, 21 %).
3. El oxígeno bajó de 20,9 % a 19,9 %: ¿cuánto aire fue desplazado? **Casi 5 %** (1 %, 0,1 %, nada).
4. Gas típico de alcantarillas que paraliza el olfato: **sulfuro de hidrógeno** (metano, nitrógeno, oxígeno).
5. Gas tóxico que producen los motores a combustión: **monóxido de carbono** (H₂S, metano, argón).
6. Sensor que mide gases inflamables quemando el gas en una perla caliente: **catalítico** (electroquímico, óptico de partículas, sonoro).
7. Qué puede “envenenar” un sensor catalítico: **siliconas** (agua destilada, aire limpio, nitrógeno puro en botella).
8. Diferencia entre prueba de respuesta y calibración: **la prueba confirma que el equipo responde; la calibración ajusta la lectura** (son lo mismo; la calibración se hace a diario; la prueba la hace el fabricante).
9. Cuándo hacer la prueba de respuesta: **antes de cada día de uso**.
10. Dónde se hace el ajuste a cero: **en aire limpio**.
11. Qué se hace con un equipo que falla la prueba de respuesta: **retirarlo de uso y etiquetarlo**.
12. Orden de lectura de gases: **oxígeno, inflamables, tóxicos**.
13. Por qué el oxígeno se lee primero: **porque el sensor de inflamables necesita oxígeno para leer bien**.
14. Dónde se acumula el metano: **arriba**.
15. Dónde se acumula el H₂S: **abajo**.
16. Dónde se lleva el detector al trabajar dentro: **en la zona de respiración** (en el bolsillo del pantalón, en la mochila, afuera con el vigía).
17. Equivalencia de 10 % LIE de metano: **0,5 % de volumen**.
18. Primera acción ante una alarma: **salir del área y avisar**.
19. Lectura de inflamables que sube y cae a cero: **puede estar por encima de la escala; se trata como explosiva**.
20. Registro obligatorio de una calibración: **fecha, gas, lote y vencimiento del cilindro**.

Al generar el JSON, cada pregunta del banco lleva sus 4 alternativas completas y una explicación de 1 a 2 líneas, como en los cuestionarios de clase.

## Reglas para generar el contenido con IA

Los cursos se generan uno por uno, siguiendo el curso modelo y entregando cada uno en el formato JSON de importación.

**Instrucción base para pedir cada curso a la IA** (copiar y completar):

```text
Eres un docente experto en [especialidad] con experiencia en el Perú.
Desarrolla el curso "[nombre]" del Ateneo de Ingeniería y Tecnología,
con estas clases: [lista de clases del catálogo].
Sigue exactamente la estructura, profundidad y tono del curso modelo
"Uso de Detector Multigases" y entrégalo en el formato JSON de importación.
Nivel: [nivel]. Horas académicas: [horas]. Público: [público].
Cita la normativa peruana vigente por su número y verifica que no haya sido derogada.
```

**Reglas de contenido:**

- **Mezcla de formatos por curso:** al menos 1 clase en video (con guion por escenas y tiempos), al menos 1 en texto y, cuando el tema lo permita, 1 en audio (con guion y transcripción).
- **Cada clase incluye:** objetivo, explicación con ejemplos peruanos reales (obras, normas, instituciones), al menos un elemento interactivo (“¿Qué harías aquí?”, caso práctico o tarjetas), un resumen de 3 puntos y un cuestionario de 3 a 5 preguntas con explicación.
- **Examen final:** banco de al menos 20 preguntas que cubra todas las clases, con distractores plausibles (errores que comete la gente, no respuestas absurdas).
- **Exactitud:** cada norma, artículo, límite o valor numérico debe ser verificable. Si la IA no está segura de un dato, lo marca como `[VERIFICAR]` para revisión humana. Nunca inventar normas ni artículos.
- **Seguridad:** en cursos de SST, medio ambiente, electricidad u obra, incluir la advertencia de que el curso no reemplaza el procedimiento de la empresa ni el manual del fabricante.
- **Revisión humana obligatoria:** ningún curso se publica sin que un profesional de la especialidad lo revise y apruebe en el panel (estado *Borrador → En revisión → Publicado*). El nombre del revisor queda registrado.
- **Derechos de autor:** no copiar textos de libros, manuales ni cursos de terceros; todo se redacta de forma original. Las imágenes deben ser propias, generadas o de bancos con licencia libre.

## Fases de entrega

El orden permite empezar a emitir certificados verificables antes de tener la plataforma completa.

| Fase | Qué incluye | Resultado |
| --- | --- | --- |
| 1 | Marca aplicada, sitio público completo, catálogo, verificador por DNI y código, panel de administración de certificados (incluido el registro de certificados anteriores) | El Ateneo puede promocionar cursos y emitir certificados verificables |
| 2 | Plataforma de alumnos: registro, panel, cursos, clases, cuestionarios, progreso, certificados automáticos, importación de cursos por JSON, curso modelo cargado | Los alumnos estudian en línea |
| 3 | Pagos en línea (Mercado Pago o Culqi, con Yape), comprobantes electrónicos, capacitación corporativa | Venta automática de cursos y certificados |
| 4 | Comunidad de ateneístas (foro por curso), investigación publicada, app móvil (PWA) | Fidelización y comunidad |

### Criterios de aceptación

- [ ] Todo el sitio funciona y se ve bien en un celular de 360 px de ancho.
- [ ] Puntaje de Lighthouse de 90 o más en rendimiento, accesibilidad y SEO en la página principal.
- [ ] Ninguna página usa las palabras prohibidas de la sección *Identidad institucional*.
- [ ] La búsqueda por DNI devuelve solo certificados vigentes y muestra el mismo mensaje para un DNI inexistente que para uno sin certificados.
- [ ] El QR de un certificado impreso, escaneado con un celular, abre su página de verificación.
- [ ] Un alumno no puede ver las respuestas correctas antes de enviar un cuestionario ni leer el progreso de otro alumno.
- [ ] La barra de progreso llega a 100 % solo al aprobar el examen final.
- [ ] El certificado PDF muestra el nombre, el DNI, el curso, las horas, la nota, el código y el QR, y su hash queda registrado.
- [ ] Un certificado anulado aparece como anulado en el verificador.
- [ ] El curso modelo se importa desde su JSON sin errores.
- [ ] Libro de Reclamaciones, términos y política de privacidad publicados.
