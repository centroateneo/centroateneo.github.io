# Fase 1 · Sitio público, verificador y panel de certificados — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar en `https://centroateneo.github.io` el sitio del Ateneo con el catálogo de 120 cursos, el verificador de certificados y un panel para emitirlos.

**Architecture:** Next.js con exportación estática, publicado en GitHub Pages con GitHub Actions. Todo lo que necesita servidor vive en Supabase: PostgreSQL con RLS, Storage privado, Auth y tres Edge Functions (`verificar`, `certificado`, `formularios`). El catálogo vive en `data/catalogo.json`; un script lo copia a Supabase.

**Tech Stack:** Node 26, Next.js (App Router, `output: 'export'`), TypeScript, Tailwind CSS, shadcn/ui, lucide-react, zod, Vitest, Playwright, Supabase (supabase-js, CLI, Edge Functions en Deno), pdf-lib, qrcode, Cloudflare Turnstile, Resend.

**Spec:** `docs/superpowers/specs/2026-12-16-fase1-sitio-publico-design.md` (diseño aprobado). Base: `Instructivo para IA sitio web y plataforma del Ateneo de Ingeniería y Tecnología.md`. Los ejecutores leen los dos.

## Global Constraints

- Repositorio: `centroateneo/centroateneo.github.io`, rama `main`, sitio servido en la raíz (sin `basePath`).
- URL base fija: `https://centroateneo.github.io` (constante `SITE_URL` en `src/lib/site.ts`).
- Todo en español del Perú, con tildes y ñ correctas. Usted en certificados; tú en el resto.
- Términos prohibidos en el sitio compilado (`out/` sin `/admin`): carrera, título profesional, grado académico, diplomado oficial, colegiatura, créditos, instituto, escuela superior, universidad, “válido ante MINEDU”, “reconocido por SUNEDU”. Se buscan como frases completas. Como excepción, se permiten nombres propios de entidades que empiezan con “Instituto Nacional” (INEI, INACAL). “Licencia” y “grado” solos **no** se prohíben, porque son términos técnicos legítimos (licencias de edificación, grado de compactación).
- Aviso legal exacto en el pie y en `/nosotros`: *“El Ateneo de Ingeniería y Tecnología es una línea de capacitación de Grupo SS Ingenieros y Constructores SRL (RUC 20610973681). Sus cursos son de formación continua y no conducen a grados ni títulos.”*
- Colores: solo los 12 tokens del instructivo (`--negro` #0E0E10 … `--info` #4A7FB0); dorado ≤ 10 % de superficie; contraste AA.
- Fuentes: Cormorant Garamond 600–700 (≥ 28 px), Inter 400/500/600 (16 px, interlineado 1,6), JetBrains Mono 500.
- Movimiento 150–250 ms; respetar `prefers-reduced-motion`.
- WhatsApp: `https://wa.me/51950857659?text=<mensaje codificado>`.
- Precios: curso S/ 150, certificado S/ 100; AutoCAD Moderno con IA: curso S/ 0, certificado S/ 100.
- Director Académico: “Ing. Elyoenay Sem Beremiz Solis Cardenas”, cargo “Director Académico”.
- Sin docentes, horario ni redes sociales en ninguna página.
- Sin “Cómo funciona”, “Matricularme”, Investigación ni Testimonios visibles en fase 1.
- Datos faltantes se muestran como `[PENDIENTE: …]` y se leen de `src/lib/site.ts` (`EMPRESA.domicilio`, `EMPRESA.correo`).
- Nunca en el repo ni en el cliente: `service_role`, secreto de Turnstile, clave de Resend.
- Celular de 360 px; Lighthouse ≥ 90 (rendimiento, accesibilidad, SEO) en `/` y una página de curso.

## Review Focus

1. **Documento con espacios, guiones o ceros a la izquierda** (“ 0123 4567 ”) → se normaliza a 8 dígitos y encuentra el certificado; un CE con letras minúsculas también se normaliza. Pruebas en Task 9 y Task 11.
2. **Código escrito en minúsculas, con espacios o con O/0 e I/1 confundidos** → se normaliza a mayúsculas sin espacios y, si el control falla, se avisa “Revisa el código” sin consultar al servidor. Prueba en Task 9.
3. **Dos emisiones simultáneas de la misma categoría y año** → reciben correlativos distintos (sin duplicados). Prueba en Task 10.
4. **Abrir un QR con la red lenta o con la Edge Function caída** → la página muestra “No pudimos consultar en este momento, intenta de nuevo” y nunca “No encontrado”. Prueba en Task 13.
5. **Nombre con tildes, ñ o muy largo (≥ 60 caracteres)** en el PDF → se ve con la fuente de marca, sin caracteres rotos, y se reduce el tamaño para que entre en una línea. Prueba en Task 12.

---

## Estructura de archivos

```
.github/workflows/deploy.yml          # verificar + compilar + publicar Pages
.github/workflows/supabase.yml        # migraciones, funciones, seed
data/catalogo.json                    # 9 categorías, 120 cursos
public/brand/*.svg                    # logotipo y versiones
public/og/                            # imágenes Open Graph generadas
scripts/check-forbidden-words.ts
scripts/parse-instructivo.ts          # extrae el catálogo del instructivo
scripts/seed-catalogo.ts
scripts/og-images.ts
src/app/                              # rutas del sitio (ver Tasks 5–8, 13, 14)
src/components/                       # Header, Footer, WhatsAppButton, CourseCard, CourseArt, ...
src/lib/site.ts                       # constantes de empresa y sitio
src/lib/catalogo.ts                   # tipos zod y consultas al catálogo
src/lib/whatsapp.ts
src/lib/supabase.ts                   # cliente con clave anon
supabase/migrations/*.sql
supabase/functions/_shared/codigo.ts  # código y control (usado también por Next)
supabase/functions/_shared/documento.ts
supabase/functions/verificar/index.ts
supabase/functions/certificado/index.ts
supabase/functions/formularios/index.ts
tests/unit/*.test.ts                  # Vitest
tests/integration/*.test.ts           # contra el proyecto de Supabase (necesitan SUPABASE_* en el entorno)
tests/e2e/*.spec.ts                   # Playwright contra `out/` servido
docs/guia-configuracion.md            # guía para el titular (Supabase, Turnstile, Resend, secretos)
```

`src/lib` importa `supabase/functions/_shared/*.ts` mediante el alias `@shared/*`, así el código y el control son idénticos en el navegador y en Deno. Los archivos compartidos no usan APIs de Node ni de Deno: solo Web Crypto.

---

### Task 1: Proyecto base, marca en tokens y publicación automática

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx` (provisional), `src/lib/site.ts`, `scripts/check-forbidden-words.ts`, `vitest.config.ts`, `.github/workflows/deploy.yml`, `.gitignore`, `README.md`
- Test: `tests/unit/forbidden-words.test.ts`

**Interfaces:**
- Produces: `SITE_URL`, `EMPRESA = { razonSocial, ruc, domicilio, correo, ciudad: "Pucallpa, Ucayali", whatsapp: "51950857659" }`, `DIRECTOR = { nombre, cargo }`, `PRECIOS = { curso: 150, certificado: 100 }` en `src/lib/site.ts`; `findForbiddenWords(html: string): string[]` en `scripts/check-forbidden-words.ts`; script `npm run check:words` que recorre `out/**/*.html` excepto `out/admin/**` y sale con código 1 si hay hallazgos.

- [ ] **Step 1:** `git init` en `D:\SoftProjects\ateneo`; crear la app con `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm` (antes, mover el instructivo a `docs/instructivo.md` para que el directorio no bloquee la creación). Configurar `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`.
- [ ] **Step 2:** Escribir `tests/unit/forbidden-words.test.ts`: `findForbiddenWords("<p>Nuestro instituto</p>")` contiene `"instituto"`; `findForbiddenWords("<p>Certificado de aprobación</p>")` es `[]`; insensible a mayúsculas y tildes (“Diplomado Oficial”, “créditos”/“creditos”); `"Licencias de Edificación"`, `"grado de compactación"` e `"Instituto Nacional de Estadística e Informática"` devuelven `[]`.
- [ ] **Step 3:** Ejecutar `npx vitest run tests/unit/forbidden-words.test.ts` → FAIL.
- [ ] **Step 4:** Implementar `findForbiddenWords` con regex de palabra completa sobre el texto sin etiquetas y normalizado (NFD sin diacríticos, minúsculas).
- [ ] **Step 5:** Ejecutar la prueba → PASS.
- [ ] **Step 6:** Tokens: definir los 12 colores como variables CSS en `globals.css` y en `tailwind.config.ts` (`negro`, `grafito`, `carbon`, `oro`, `oro-claro`, `oro-profundo`, `marfil`, `piedra`, `exito`, `alerta`, `error`, `info`); `next/font/google` para las tres fuentes (`--font-serif`, `--font-sans`, `--font-mono`); radios 8 px (tarjeta) y 6 px (botón); `body` fondo `negro`, texto `marfil`. Inicializar shadcn/ui con estos tokens.
- [ ] **Step 7:** `deploy.yml`: en `push` a `main` → `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npx vitest run tests/unit`, `npm run build`, `npm run check:words`, luego `actions/upload-pages-artifact` (carpeta `out`) y `actions/deploy-pages`. Añadir `out/.nojekyll`.
- [ ] **Step 8:** `npm run build && npm run check:words` → sin errores.
- [ ] **Step 9:** Crear el repo `gh repo create centroateneo/centroateneo.github.io --public --source . --push` (pedir confirmación al titular antes: publica contenido), activar Pages con fuente “GitHub Actions” (`gh api -X POST repos/centroateneo/centroateneo.github.io/pages -f build_type=workflow`). Verificar que `https://centroateneo.github.io` responde 200.
- [ ] **Step 10:** Commit `chore: proyecto base, tokens de marca y despliegue en Pages`.

### Task 2: Logotipo (con elección del titular)

**Files:**
- Create: `public/brand/propuestas/{a,b,c}.svg`, luego `public/brand/{horizontal,vertical,isotipo,mono-oro,mono-negro,mono-blanco}.svg`, `src/app/icon.svg`, `src/app/apple-icon.png`, `src/components/Logo.tsx`
- Test: `tests/unit/logo.test.ts`

**Interfaces:**
- Produces: `<Logo variant="horizontal" | "vertical" | "isotipo" tone="color" | "oro" | "negro" | "blanco" className? />`; archivos SVG en `public/brand/`.

- [ ] **Step 1:** Dibujar 3 propuestas del isotipo según el instructivo: una A como compás de dibujo técnico, con travesaño de tres nodos conectados, dentro de un círculo dorado de trazo fino. Variar la proporción del compás, el estilo de los nodos y el grosor. Las 3 propuestas se muestran sobre `negro` y sobre `marfil`, con el logotipo completo: “ATENEO” en Cormorant 700 versales con tracking +12 %, “DE INGENIERÍA Y TECNOLOGÍA” en Inter 500, una línea dorada y “Centro de Investigación y Capacitación” en cursiva. Los textos se convierten a trazos para que el SVG no dependa de las fuentes.
- [ ] **Step 2:** Publicar las 3 propuestas como artifact privado y **esperar la elección del titular**.
- [ ] **Step 3:** Con la elegida, generar las 6 versiones, el favicon y `apple-icon.png` (180 px). Zona de seguridad = altura de la A.
- [ ] **Step 4:** Prueba: cada SVG de `public/brand/` se analiza como XML, tiene `viewBox`, no contiene `<text>` y solo usa colores de la paleta (`#C9A54C`, `#E3C77D`, `#9C7A2E`, `#0E0E10`, `#F4EFE4`, `#FFFFFF`). Ejecutar → PASS.
- [ ] **Step 5:** Commit `feat(marca): logotipo y versiones`.

### Task 3: Catálogo estructurado (9 categorías, 120 cursos)

**Files:**
- Create: `scripts/parse-instructivo.ts`, `data/catalogo.json`, `src/lib/catalogo.ts`
- Test: `tests/unit/catalogo.test.ts`

**Interfaces:**
- Produces (`src/lib/catalogo.ts`):
  - `type Nivel = "básico" | "intermedio" | "avanzado"`; `type TipoClase = "video" | "texto" | "audio"`
  - `Categoria { siglas: Siglas; slug: string; nombre: string; descripcion: string; publico: string; icono: string /* nombre lucide */; orden: number }`
  - `Clase { orden: number; titulo: string; tipo: TipoClase; duracion_min: number }`
  - `Curso { slug; siglas: Siglas; titulo; nivel: Nivel; horas: number; precio_curso: number; precio_certificado: number; gratuito: boolean; resumen: string; descripcion: string; dirigido_a: string; requisitos: string[]; objetivos: string[]; clases: Clase[]; faqs: {pregunta: string; respuesta: string}[]; estado_revision: "pendiente" | "aprobado" }`
  - `type Siglas = "SST"|"AMB"|"CIV"|"CON"|"ARQ"|"OFI"|"DEV"|"DIS"|"GPP"`
  - `CatalogoSchema` (zod), `getCategorias(): Categoria[]`, `getCursos(filtro?: {siglas?: Siglas}): Curso[]`, `getCurso(slug: string): Curso | undefined`, `contarCursos(siglas: Siglas): number`

- [ ] **Step 1:** Escribir `tests/unit/catalogo.test.ts`: `CatalogoSchema.parse(json)` no falla; 9 categorías en orden SST, AMB, CIV, CON, ARQ, OFI, DEV, DIS, GPP; conteos 18, 12, 14, 16, 12, 12, 12, 12, 12 (total 120); slugs únicos y en formato `^[a-z0-9]+(-[a-z0-9]+)*$`; cada curso tiene 5–7 clases; `getCurso("autocad-moderno-con-ia").gratuito === true` con `precio_curso 0` y `precio_certificado 100`; el resto tiene 150/100; `getCurso("uso-de-detector-multigases").clases.length === 6`.
- [ ] **Step 2:** Ejecutar → FAIL.
- [ ] **Step 3:** `parse-instructivo.ts` lee las tablas del instructivo (`docs/instructivo.md`) y genera el esqueleto: título (sin notas en cursiva), nivel en minúsculas, horas, clases separadas por ` · ` con su número quitado. Las descripciones de las categorías salen del párrafo bajo cada encabezado. Los campos de redacción quedan vacíos y `estado_revision: "pendiente"`. Slug: título en minúsculas, sin tildes, sin signos.
- [ ] **Step 4:** Ejecutar `npx tsx scripts/parse-instructivo.ts` y luego la prueba → PASS (el esquema acepta textos vacíos en esta tarea; Task 4 los vuelve obligatorios).
- [ ] **Step 5:** Commit `feat(catalogo): 120 cursos estructurados desde el instructivo`.

### Task 4: Redacción del contenido de los 120 cursos

**Files:**
- Modify: `data/catalogo.json`, `src/lib/catalogo.ts` (campos obligatorios)
- Test: `tests/unit/catalogo-contenido.test.ts`

**Interfaces:**
- Consumes: `CatalogoSchema` de Task 3.

- [ ] **Step 1:** Prueba: para cada curso, `resumen` de 120–200 caracteres; `descripcion` de 2–3 párrafos (≥ 400 caracteres); `dirigido_a` ≥ 60 caracteres; 1–4 `requisitos`; 3–6 `objetivos`, cada uno empieza con verbo en infinitivo; cada clase tiene `tipo` y `duracion_min` entre 10 y 45; al menos 1 clase `video` y 1 `texto` por curso; exactamente 3 `faqs`; `findForbiddenWords` sobre todo el texto devuelve `[]`; ningún texto contiene cifras de alumnos ni nombres de docentes. En “Uso de Detector Multigases” los tipos y duraciones son los del curso modelo (texto 20, video 15, video 15, texto 25, audio 15, texto 15).
- [ ] **Step 2:** Ejecutar → FAIL.
- [ ] **Step 3:** Redactar por categoría (9 lotes, uno por categoría; pueden ir en paralelo con subagentes, cada uno escribe solo su categoría en `data/redaccion/<SIGLAS>.json` y un script final los fusiona). Seguir las reglas de contenido del instructivo: normativa peruana solo si es verificable; si hay duda, `[VERIFICAR]`; los cursos de residente, supervisor, valorizaciones, administración directa y contrataciones citan la Ley 32069 sin artículos inventados; redacción original; modalidad virtual. `estado_revision` queda en `"pendiente"`.
- [ ] **Step 4:** Ejecutar la prueba → PASS. Listar en la salida los cursos con `[VERIFICAR]`.
- [ ] **Step 5:** Commit `feat(catalogo): redacción de los 120 cursos (pendiente de revisión)`.

### Task 5: Estructura común (cabecera, pie, WhatsApp)

**Files:**
- Create: `src/components/{Header,MobileMenu,Footer,WhatsAppButton,Container,Button,SectionTitle,NodesBackground}.tsx`, `src/lib/whatsapp.ts`
- Modify: `src/app/layout.tsx`
- Test: `tests/unit/whatsapp.test.ts`, `tests/e2e/layout.spec.ts`

**Interfaces:**
- Consumes: `Logo`, `getCategorias`, `EMPRESA`.
- Produces: `waLink(mensaje: string): string`; `<Button variant="oro" | "borde" | "fantasma" href? />`; `<NodesBackground intensity="tenue" | "minima" />` (SVG en línea, sin imágenes).

- [ ] **Step 1:** Pruebas: `waLink("Hola, quiero información del curso Excel Básico")` === `"https://wa.me/51950857659?text=Hola%2C%20quiero%20informaci%C3%B3n%20del%20curso%20Excel%20B%C3%A1sico"`. E2E a 360 px: el menú lateral abre y cierra con el teclado; el pie contiene el aviso legal exacto, “RUC 20610973681” y un enlace a `/libro-de-reclamaciones`; el botón flotante de WhatsApp existe en `/` y en `/cursos/`; la cabecera no contiene “Docentes”, “Investigación” ni redes sociales.
- [ ] **Step 2:** Ejecutar → FAIL.
- [ ] **Step 3:** Implementar. Cabecera fija: logo horizontal; menú Cursos (desplegable por categorías), Nosotros, Empresas, Verificar certificado; a la derecha **Ingresar** (borde) y **Crear cuenta** (oro), ambos a `/ingresar/` y `/registro/`. Pie: logo vertical, categorías, legales, “Pucallpa, Ucayali · Plataforma virtual”, razón social y RUC, aviso legal, ícono del Libro de Reclamaciones.
- [ ] **Step 4:** Ejecutar → PASS.
- [ ] **Step 5:** Commit `feat(sitio): cabecera, pie y botón de WhatsApp`.

### Task 6: Ilustraciones de curso y tarjeta de curso

**Files:**
- Create: `src/components/CourseArt.tsx`, `src/components/CourseCard.tsx`, `src/components/Price.tsx`
- Test: `tests/unit/price.test.tsx`

**Interfaces:**
- Produces: `<CourseArt siglas={Siglas} seed={slug} />` (SVG determinista: textura de nodos + icono lucide de la categoría, tratamiento oscuro y cálido); `<CourseCard curso={Curso} />` con imagen, categoría, nombre, nivel, horas, n.º de clases, “Virtual”, precio, etiqueta “Certificado” y enlace “Ver curso”; `formatPrecio(curso: Curso): string`.

- [ ] **Step 1:** Prueba: `formatPrecio(autocad)` === `"Gratis · certificado S/ 100"`; `formatPrecio(excel)` === `"S/ 150 · certificado S/ 100"`; `CourseArt` con el mismo `seed` produce el mismo SVG.
- [ ] **Step 2:** FAIL → implementar → PASS.
- [ ] **Step 3:** Commit `feat(sitio): tarjeta e ilustraciones de curso`.

### Task 7: Catálogo, categorías y detalle de curso

**Files:**
- Create: `src/app/cursos/page.tsx`, `src/app/cursos/CatalogoFiltros.tsx` (cliente), `src/app/cursos/[categoria]/page.tsx`, `src/app/curso/[slug]/page.tsx`, `src/components/{Temario,CertificatePreview,Faq}.tsx`, `src/lib/seo.ts`, `scripts/og-images.ts`
- Test: `tests/unit/filtros.test.ts`, `tests/unit/seo.test.ts`, `tests/e2e/catalogo.spec.ts`

**Interfaces:**
- Consumes: `getCursos`, `getCurso`, `getCategorias`, `CourseCard`, `waLink`, `formatPrecio`.
- Produces: `filtrarCursos(cursos: Curso[], f: {q?: string; siglas?: Siglas[]; nivel?: Nivel[]; horasMax?: number; gratis?: boolean}): Curso[]`; `courseJsonLd(curso: Curso): object`; `<CertificatePreview curso={Curso} />` (HTML que imita el certificado con “Nombre Apellido Apellido”, DNI “12345678” y código `AIT-2027-XXX-000000-00`).

- [ ] **Step 1:** Pruebas: `filtrarCursos(todos, {q: "excavacion"})` incluye “Supervisión de Trabajos en Excavaciones” (sin tildes, sin mayúsculas); `{siglas:["DEV"], nivel:["básico"]}` devuelve 4 cursos; `{gratis:true}` devuelve solo AutoCAD. `courseJsonLd` tiene `@type: "Course"`, `provider.name: "Ateneo de Ingeniería y Tecnología"`, `offers.price` y `inLanguage: "es-PE"`. E2E: `/cursos/` muestra 120 tarjetas; el filtro DEV deja 12; `/cursos/sst/` muestra 18; `/curso/uso-de-detector-multigases/` tiene el temario con 6 clases, el JSON-LD y el botón **Consultar por WhatsApp** con el `href` correcto, y no tiene el texto “Matricularme”.
- [ ] **Step 2:** FAIL.
- [ ] **Step 3:** Implementar. Las páginas usan `generateStaticParams`. El detalle muestra: nombre, categoría, descripción, a quién va dirigido, requisitos, “Al terminar podrás…”, temario (icono por tipo y duración), horas, nivel, modalidad Virtual, precio, vista previa del certificado, preguntas frecuentes, **Consultar por WhatsApp** y **Compartir por WhatsApp**. `og-images.ts` genera `public/og/<slug>.png` (1200×630, marca y título) antes de compilar (`prebuild`).
- [ ] **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat(sitio): catálogo, categorías y detalle de curso`.

### Task 8: Portada y páginas informativas

**Files:**
- Create: `src/app/page.tsx` (reemplaza el provisional), `src/app/{nosotros,empresas,contacto,preguntas-frecuentes,terminos,privacidad,ingresar,registro,investigacion}/page.tsx`, `src/app/not-found.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `data/faqs.json`
- Test: `tests/e2e/paginas.spec.ts`

**Interfaces:**
- Consumes: componentes de Tasks 5–7; `enviarFormulario` de Task 13 para `/empresas` (hasta que exista, el formulario solo ofrece el enlace a WhatsApp).

- [ ] **Step 1:** E2E: la portada tiene, en orden, el título “Capacitación que se aplica en obra, en oficina y en código.”, la barra de confianza (4 datos, sin cifras), 9 tarjetas de especialidad con su conteo real, las pestañas por categoría, la banda del curso gratuito con “El curso es gratis; pagas solo si deseas el certificado”, el verificador rápido, la banda para empresas, 5 preguntas frecuentes y “Únete a la comunidad de ateneístas”; **no** contiene “Cómo funciona”, “Testimonios” ni “Investigación”. `/nosotros/` contiene el aviso legal exacto, la misión, la visión y los 5 valores. `/terminos/` y `/libro-de-reclamaciones/` muestran `EMPRESA.domicilio`. `/ingresar/` y `/registro/` dicen “El aula virtual abre pronto”. `/investigacion/` existe, no está en el menú y tiene `noindex`. `sitemap.xml` lista las 120 páginas de curso y excluye `/admin` y `/verificar`. Ninguna página es más ancha que 360 px.
- [ ] **Step 2:** FAIL → implementar → PASS. Términos y privacidad: redactar con los datos de la empresa; privacidad cubre la Ley 29733, la verificación pública por documento, el registro de consultas y la finalidad de los formularios.
- [ ] **Step 3:** Commit `feat(sitio): portada y páginas informativas`.

### Task 9: Código de certificado y normalización de documentos

**Files:**
- Create: `supabase/functions/_shared/codigo.ts`, `supabase/functions/_shared/documento.ts`
- Test: `tests/unit/codigo.test.ts`, `tests/unit/documento.test.ts`

**Interfaces:**
- Produces:
  - `ALFABETO = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"`
  - `calcularControl(base: string): Promise<string>`, donde `base` es `"AIT-2027-SST-000123"`. Algoritmo: `SHA-256(base)` con Web Crypto → `ALFABETO[b[0] % 32] + ALFABETO[b[1] % 32]`.
  - `armarCodigo(anio: number, siglas: Siglas, correlativo: number): Promise<string>` → `AIT-2027-SST-000123-XX`
  - `normalizarCodigo(entrada: string): string` → mayúsculas, sin espacios, guiones únicos. En el correlativo (6 dígitos) reemplaza `O→0` e `I→1`. El control se deja tal cual: su alfabeto no tiene `0`, `O`, `1` ni `I`, así que no se adivina.
  - `validarCodigo(entrada: string): Promise<{ok: true; codigo: string} | {ok: false; motivo: "formato" | "control"}>`
  - `normalizarDocumento(tipo: "DNI" | "CE", entrada: string): {ok: true; num: string} | {ok: false}`: DNI → quitar espacios, guiones y puntos; exactamente 8 dígitos (acepta ceros a la izquierda). CE → mayúsculas sin espacios; 9–12 caracteres alfanuméricos.
  - `ocultarDocumento(num: string): string` → `"****" + últimos 4`.
  - `detectarTipoEntrada(entrada: string): "documento" | "codigo"` → `"codigo"` si empieza con `AIT` tras normalizar.

- [ ] **Step 1:** Pruebas: `armarCodigo(2027,"SST",123)` coincide con `/^AIT-2027-SST-000123-[A-HJ-NP-Z2-9]{2}$/` y es estable; `validarCodigo` acepta su resultado escrito en minúsculas y con espacios; cambiar un dígito del correlativo → `{ok:false, motivo:"control"}`; `"AIT-2027-SST-OOO123-XX"` normaliza el correlativo a `000123`; `"ABC"` → `motivo:"formato"`. `normalizarDocumento("DNI"," 0123-4567 ")` → `{ok:true, num:"01234567"}`; `"1234567"` → `{ok:false}`; `normalizarDocumento("CE","001234567")` → `{ok:true, num:"001234567"}`; `ocultarDocumento("12345678")` === `"****5678"`.
- [ ] **Step 2:** FAIL → implementar → PASS.
- [ ] **Step 3:** Commit `feat(certificados): código con control y normalización de documentos`.

### Task 10: Base de datos de Supabase y despliegue automático

> Necesita el proyecto de Supabase del titular. Antes de esta tarea, entregar `docs/guia-configuracion.md` (paso 1) y esperar a que el titular cree el proyecto y cargue los secretos en GitHub.

**Files:**
- Create: `docs/guia-configuracion.md`, `supabase/config.toml`, `supabase/migrations/0001_esquema.sql`, `0002_rls.sql`, `0003_funciones.sql`, `0004_storage.sql`, `scripts/seed-catalogo.ts`, `.github/workflows/supabase.yml`, `src/lib/supabase.ts`
- Test: `tests/integration/db.test.ts`

**Interfaces:**
- Produces:
  - Tablas del diseño (sección 11): `holders`, `categories`, `courses`, `lessons`, `certificates`, `certificate_history`, `cert_counters`, `verification_logs`, `audit_logs`, `settings`, `complaints`, `quote_requests`, `admins`. `certificates.estado in ('vigente','anulado')`, `tipo in ('aprobacion','participacion')`, `nota numeric(4,2) null check (nota between 0 and 20)` (nula si es participación), `codigo unique`. `holders` único `(tipo_doc, num_doc)`, `acepta_verificacion boolean not null`.
  - `siguiente_correlativo(p_anio int, p_siglas text) returns int`: `insert … on conflict do update set ultimo = ultimo + 1 returning ultimo` (atómico).
  - `es_admin() returns boolean` (`exists` en `admins` con `auth.uid()`).
  - RLS activo en todas las tablas; políticas solo para `es_admin()`; ninguna política para `anon`.
  - Buckets privados `certificados` y `firmas`.
  - `getSupabase()` en `src/lib/supabase.ts` con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

- [ ] **Step 1:** Escribir `docs/guia-configuracion.md`: crear el proyecto `ateneo` en `sa-east-1`; crear el token de acceso; crear el sitio de Turnstile para `centroateneo.github.io`; crear la cuenta de Resend. Dónde pegar cada valor: secretos de GitHub `SUPABASE_ACCESS_TOKEN`, `SUPABASE_PROJECT_REF`, `SUPABASE_DB_PASSWORD`; variables `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`; secretos de funciones `TURNSTILE_SECRET`, `RESEND_API_KEY`. Cómo crear el primer administrador. **Pausar aquí hasta que el titular confirme.**
- [ ] **Step 2:** Pruebas de integración (se omiten si no hay `SUPABASE_URL`): con la clave `anon`, `select` en `holders`, `certificates` y `verification_logs` devuelve 0 filas o un error de permisos; `insert` en `certificates` falla. Con `service_role`, 20 llamadas en paralelo a `siguiente_correlativo(2027,'SST')` devuelven 20 enteros distintos y consecutivos. Tras el `seed` hay 9 categorías y 120 cursos.
- [ ] **Step 3:** Ejecutar `npx vitest run tests/integration/db.test.ts` → FAIL.
- [ ] **Step 4:** Escribir las migraciones y `seed-catalogo.ts` (upsert por `slug`). `supabase.yml`: en `push` a `main` que toque `supabase/**` o `data/catalogo.json` → `supabase link`, `supabase db push`, `supabase functions deploy`, `npx tsx scripts/seed-catalogo.ts`.
- [ ] **Step 5:** Push; esperar a que el workflow termine en verde; ejecutar las pruebas → PASS.
- [ ] **Step 6:** Commit `feat(db): esquema, RLS, correlativos y despliegue de Supabase`.

### Task 11: Edge Function `verificar`

**Files:**
- Create: `supabase/functions/verificar/index.ts`
- Test: `tests/integration/verificar.test.ts`

**Interfaces:**
- Consumes: `normalizarDocumento`, `validarCodigo`, `ocultarDocumento`.
- Produces: `POST /functions/v1/verificar`
  - Cuerpo `{ modo: "documento", tipo_doc: "DNI"|"CE", num: string, turnstile: string }` → `200 { encontrado: false }` o `200 { encontrado: true, titular: string, certificados: CertPublico[] }` (solo vigentes y de titulares con `acepta_verificacion`).
  - Cuerpo `{ modo: "codigo", codigo: string }` → `200 { estado: "valido"|"anulado"|"no_encontrado", certificado?: CertPublico & { titular: string; documento: string /* oculto */; anulado_en?: string; pdf_url?: string /* firmada, 10 min */ } }`.
  - `CertPublico = { codigo, curso, categoria, horas, fecha_emision, nota: number|null, tipo }`.
  - `429 { error: "limite" }` a partir de la 11.ª consulta en 60 s desde la misma IP (`x-forwarded-for`, primer valor). `400 { error: "turnstile" | "entrada" }`.
  - Nunca devuelve correo, celular, fecha de nacimiento ni el documento completo. CORS solo para `https://centroateneo.github.io` y `http://localhost:3000`.

- [ ] **Step 1:** Pruebas (con datos sembrados por la prueba con `service_role`: un titular con un certificado vigente y otro anulado; un titular sin consentimiento): búsqueda por DNI con espacios devuelve solo el vigente; DNI inexistente y DNI sin certificados devuelven el **mismo** cuerpo `{encontrado:false}`; titular sin consentimiento → `{encontrado:false}`; código anulado → `estado:"anulado"` con fecha; la respuesta no contiene la cadena del DNI completo; la 11.ª llamada en un minuto → 429; cada llamada deja una fila en `verification_logs` con criterio, ip y resultado. Turnstile: usar la clave de prueba oficial de Cloudflare que siempre aprueba (`1x0000000000000000000000000000000AA`) en el entorno de prueba.
- [ ] **Step 2:** FAIL → implementar → desplegar (push) → PASS.
- [ ] **Step 3:** Commit `feat(verificar): función de verificación con límite y registro`.

### Task 12: Edge Function `certificado` (emitir, reemitir, anular, PDF)

**Files:**
- Create: `supabase/functions/certificado/index.ts`, `supabase/functions/certificado/pdf.ts`, `supabase/functions/certificado/fonts/*.ttf`, `supabase/functions/_shared/numeros.ts`
- Test: `tests/unit/numeros.test.ts`, `tests/integration/certificado.test.ts`

**Interfaces:**
- Consumes: `armarCodigo`, `siguiente_correlativo`, `es_admin`.
- Produces:
  - `notaEnLetras(n: number): string` (0–20, enteros; “17 (diecisiete)”); `fechaLarga(d: Date): string` → “15 de marzo de 2027”.
  - `generarPdf(datos: DatosPdf): Promise<Uint8Array>`, donde `DatosPdf = { tipo, titular, tipo_doc, num_doc, curso, horas, fecha_inicio, fecha_fin, nota|null, fecha_emision, codigo, url_verificacion, firmante: {nombre, cargo, firma_png?: Uint8Array}, temario?: {titulo, duracion_min}[] }`.
  - `POST /functions/v1/certificado` (requiere JWT de un admin; si no, 403):
    - `{ accion: "emitir", holder_id, course_id, tipo, nota?, fecha_inicio, fecha_fin, incluir_temario }` → `{ id, codigo }`. Rechaza con 400 si el titular no tiene `acepta_verificacion`, si `tipo="aprobacion"` y la nota es < 14 o nula, o si las fechas están invertidas.
    - `{ accion: "reemitir", id, motivo }` → mismo código, PDF nuevo, fila en `certificate_history`.
    - `{ accion: "anular", id, motivo }` → `estado="anulado"`, `anulado_en`, `motivo_anulacion`.
    - `{ accion: "descargar", id }` → `{ url }` firmada (10 min).
    - Toda acción escribe en `audit_logs`.
  - URL del QR: `https://centroateneo.github.io/verificar/?c=<codigo>`.

- [ ] **Step 1:** Pruebas unitarias: `notaEnLetras(17)` === `"17 (diecisiete)"`, `notaEnLetras(20)` === `"20 (veinte)"`, `notaEnLetras(14)` === `"14 (catorce)"`; `fechaLarga(new Date("2027-03-15T12:00:00-05:00"))` === `"15 de marzo de 2027"`.
- [ ] **Step 2:** Pruebas de integración: emitir devuelve un código válido según `validarCodigo`; el PDF guardado tiene un SHA-256 igual a `certificates.hash_sha256`; el texto extraído del PDF (pdf-lib o `pdf-parse`) contiene el nombre, “DNI N.° 12345678”, el curso, “24 horas académicas”, “17 (diecisiete)”, el código y “Grupo SS Ingenieros y Constructores SRL – RUC 20610973681”; un titular “María Ñahui Quispe de la Cruz Huamaní Villanueva” se emite sin errores y su nombre aparece en el texto con ñ y tildes; emitir sin consentimiento → 400; con un JWT que no es admin → 403; anular cambia el estado y la verificación por código devuelve `anulado`; reemitir conserva el código y crea historial.
- [ ] **Step 3:** FAIL.
- [ ] **Step 4:** Implementar `pdf.ts` con pdf-lib + `@pdf-lib/fontkit` (fuentes de marca incrustadas, subconjunto), A4 horizontal, según el diseño de la sección 9 del diseño y la sección *Certificados* del instructivo: fondo marfil, textura de nodos tenue, doble marco dorado, logo vertical (SVG convertido a trazos y dibujado como path), textos, línea de firma (imagen si existe en `settings.firma_director`), código en JetBrains Mono, QR ≥ 2,5 cm (71 pt) abajo a la derecha. El nombre se reduce desde 40 pt hasta que su ancho quepa en 70 % de la página. Página 2 opcional con el temario.
- [ ] **Step 5:** Desplegar → PASS. Guardar un PDF de ejemplo en `docs/ejemplos/certificado-ejemplo.pdf` y mostrarlo al titular.
- [ ] **Step 6:** Commit `feat(certificados): emisión, reemisión, anulación y PDF`.

### Task 13: Verificador (páginas) y formularios públicos

**Files:**
- Create: `src/app/verificar/page.tsx` + `src/app/verificar/Verificador.tsx` (cliente), `src/components/{Turnstile,SelloVerificacion,LinkedInButton}.tsx`, `src/lib/api.ts`, `supabase/functions/formularios/index.ts`, `src/app/libro-de-reclamaciones/page.tsx` + `FormReclamo.tsx`, `supabase/functions/formularios/constancia.ts`
- Modify: `src/app/empresas/page.tsx`, `src/app/page.tsx` (verificador rápido)
- Test: `tests/unit/api.test.ts`, `tests/e2e/verificar.spec.ts`, `tests/integration/formularios.test.ts`

**Interfaces:**
- Consumes: `POST verificar` (Task 11), `validarCodigo`, `detectarTipoEntrada`.
- Produces:
  - `verificarDocumento(tipo, num, turnstile)`, `verificarCodigo(codigo)`, `enviarFormulario(tipo: "reclamo"|"cotizacion", datos, turnstile)`; todas devuelven `Resultado<T> = {ok:true; data:T} | {ok:false; error:"red"|"limite"|"turnstile"|"entrada"}`.
  - `/verificar/` sin `?c` muestra el buscador (un campo que acepta documento o código, el selector DNI/CE y Turnstile invisible). Con `?c=` consulta el código al cargar y muestra el sello. Página `noindex`.
  - `linkedInUrl(cert): string` → `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=…&organizationName=Ateneo%20de%20Ingenier%C3%ADa%20y%20Tecnolog%C3%ADa&issueYear=…&issueMonth=…&certUrl=…&certId=…`.
  - `POST /functions/v1/formularios`: `reclamo` → guarda con correlativo `LR-2027-000001`, envía con Resend la constancia en PDF al correo del consumidor y a `EMPRESA.correo`, y devuelve `{ correlativo, constancia_url }`. `cotizacion` → guarda y devuelve `{ ok: true }`. Ambos con Turnstile y un límite de 5 por hora por IP.

- [ ] **Step 1:** Pruebas: `api.test.ts` con `fetch` simulado: un error de red → `{ok:false,error:"red"}`; un 429 → `"limite"`. E2E con la función simulada mediante `page.route`: `?c=<válido>` muestra “✓ Certificado válido”, `****5678` y el botón de LinkedIn; `?c=<anulado>` muestra “Certificado anulado” y la fecha; `?c=AIT-2027-SST-000123-ZZ` (control malo) muestra “Revisa el código” **sin** llamar a la red; una respuesta 500 muestra “No pudimos consultar en este momento, intenta de nuevo” y nunca “No encontrado”; una búsqueda por DNI sin resultados muestra el texto exacto del instructivo. Integración: un reclamo crea el correlativo `LR-<año>-NNNNNN` y la 6.ª solicitud en una hora → 429.
- [ ] **Step 2:** FAIL → implementar → PASS. El formulario del Libro de Reclamaciones sigue el formato oficial (DS 011-2011-PCM y modificatorias): datos del proveedor (`EMPRESA`), fecha, consumidor (nombre, documento, domicilio, teléfono, correo; padre o madre si es menor), bien contratado (servicio, monto, descripción), tipo (reclamo o queja, con sus definiciones), detalle, pedido, casilla de declaración y aviso del plazo de respuesta de 15 días hábiles.
- [ ] **Step 3:** Commit `feat(verificar): páginas del verificador y formularios públicos`.

### Task 14: Panel de administración

**Files:**
- Create: `src/app/admin/layout.tsx` (guardia de sesión, `noindex`), `src/app/admin/page.tsx` (resumen), `src/app/admin/{ingresar,titulares,certificados,reclamaciones,cotizaciones,configuracion,auditoria}/page.tsx`, `src/app/admin/certificados/EmitirForm.tsx`, `src/lib/admin.ts`
- Test: `tests/e2e/admin.spec.ts`, `tests/unit/emitir-form.test.ts`

**Interfaces:**
- Consumes: `getSupabase`, `POST certificado`, tablas con RLS para admin.
- Produces: rutas del panel; `validarEmision(datos): {ok:true} | {ok:false; errores: Record<string,string>}`. Valida: titular con consentimiento (si no lo tiene, el formulario pide marcarlo e indicar el medio: “Formulario firmado”, “WhatsApp” o “Correo”), nota entre 14 y 20 si es de aprobación, nota vacía si es de participación, fechas en orden.

- [ ] **Step 1:** Pruebas unitarias de `validarEmision` con los casos anteriores. E2E (contra Supabase real con un administrador de prueba; se omite sin credenciales): ingresar; crear titular con DNI “ 0123-4567 ” → se guarda como `01234567`; un DNI duplicado muestra “Ya existe un titular con ese documento”; emitir un certificado de aprobación con nota 17 → aparece en la lista con su código, y el PDF se descarga; anular con motivo → estado “Anulado”; en Configuración, subir una firma PNG y reemitir → el PDF nuevo tiene la imagen; Auditoría muestra las 4 acciones. Sin sesión, `/admin/certificados/` redirige a `/admin/ingresar/`.
- [ ] **Step 2:** FAIL → implementar → PASS. Corregir el nombre o documento de un titular exige un motivo y deja registro en `audit_logs`; Reclamaciones muestra la fecha límite (15 días hábiles, sin contar sábados ni domingos) y permite registrar la respuesta.
- [ ] **Step 3:** Commit `feat(admin): panel de titulares, certificados, reclamaciones y configuración`.

### Task 15: Aceptación de la Fase 1

**Files:**
- Create: `tests/e2e/aceptacion.spec.ts`, `lighthouserc.json`
- Modify: `.github/workflows/deploy.yml` (Lighthouse CI tras compilar)

- [ ] **Step 1:** Lighthouse CI en modo móvil sobre `out/` servido: `/` y `/curso/uso-de-detector-multigases/` ≥ 0,9 en performance, accessibility y seo. Ejecutar → corregir hasta PASS.
- [ ] **Step 2:** E2E de aceptación a 360 px sobre todas las rutas públicas: sin desbordamiento horizontal; `check:words` pasa.
- [ ] **Step 3:** Prueba manual con el titular: emitir un certificado real de prueba, imprimirlo, escanear el QR con un celular y comprobar que abre su verificación en `https://centroateneo.github.io/verificar/?c=…`; buscarlo por DNI; anularlo y volver a verificarlo.
- [ ] **Step 4:** Recorrer los criterios de aceptación del diseño (sección 13) y marcar cada uno con la evidencia.
- [ ] **Step 5:** Commit `test: aceptación de la Fase 1`.
