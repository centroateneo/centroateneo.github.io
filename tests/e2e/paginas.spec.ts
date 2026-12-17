import { expect, test } from "@playwright/test";

const AVISO =
  "El Ateneo de Ingeniería y Tecnología es una línea de capacitación de Grupo SS Ingenieros y Constructores SRL (RUC 20610973681). Sus cursos son de formación continua y no conducen a grados ni títulos.";

test("la portada tiene sus secciones en orden", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Capacitación que se aplica en obra, en oficina y en código.",
  );
  const main = page.locator("main");
  const textos = [
    "Certificados con código QR",
    "Especialidades",
    "Cursos por especialidad",
    "El curso es gratis; pagas solo si deseas el certificado",
    "Verifica un certificado",
    "Capacitamos a tu equipo",
    "Preguntas frecuentes",
    "Únete a la comunidad de ateneístas",
  ];
  const html = ((await main.textContent()) ?? "").replace(/\s+/g, " ");
  let ultimo = -1;
  for (const t of textos) {
    const i = html.indexOf(t);
    expect(i, t).toBeGreaterThan(ultimo);
    ultimo = i;
  }
  await expect(main.getByRole("heading", { name: /^(Cómo funciona|Testimonios|Investigación)$/ })).toHaveCount(0);
  await expect(main).not.toContainText("Cómo funciona");
});

test("la barra de confianza no tiene cifras", async ({ page }) => {
  await page.goto("/");
  const barra = page.getByRole("list", { name: "Por qué el Ateneo" });
  await expect(barra.getByRole("listitem")).toHaveCount(4);
  await expect(barra).not.toContainText(/\d/);
});

test("las especialidades muestran 9 tarjetas con su conteo real", async ({ page }) => {
  await page.goto("/");
  const esp = page.getByRole("list", { name: "Especialidades" });
  await expect(esp.getByRole("listitem")).toHaveCount(9);
  await expect(esp.getByRole("listitem").first()).toContainText("18 cursos");
});

test("las pestañas por especialidad cambian los cursos", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: "Desarrollo de Software" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("Fundamentos de Programación con Python");
});

test("el verificador rápido lleva a /verificar", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Ingresa un DNI o un código de certificado").fill("12345678");
  await page.getByRole("button", { name: "Verificar" }).click();
  await expect(page).toHaveURL(/\/verificar\/\?q=12345678/);
});

test("nosotros tiene el aviso legal, misión, visión y 5 valores", async ({ page }) => {
  await page.goto("/nosotros/");
  await expect(page.locator("main")).toContainText(AVISO);
  await expect(page.locator("main")).toContainText("Misión");
  await expect(page.locator("main")).toContainText("Visión");
  await expect(page.getByRole("list", { name: "Valores" }).getByRole("listitem")).toHaveCount(5);
});

test("términos y libro de reclamaciones muestran el domicilio de la empresa", async ({ page }) => {
  for (const ruta of ["/terminos/", "/libro-de-reclamaciones/"]) {
    await page.goto(ruta);
    await expect(page.locator("main")).toContainText("Grupo SS Ingenieros y Constructores SRL");
    await expect(page.locator("main")).toContainText("Domicilio");
  }
});

test("ingresar y registro anuncian el aula", async ({ page }) => {
  for (const ruta of ["/ingresar/", "/registro/"]) {
    await page.goto(ruta);
    await expect(page.locator("main")).toContainText("El aula virtual abre pronto");
  }
});

test("investigación existe, no está en el menú y no se indexa", async ({ page }) => {
  await page.goto("/investigacion/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.getByRole("banner")).not.toContainText("Investigación");
});

test("el sitemap tiene los cursos y excluye admin y verificar", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml.match(/\/curso\//g)?.length).toBe(120);
  expect(xml).not.toContain("/admin");
  expect(xml).not.toContain("/verificar");
  expect(xml).toContain("https://centroateneo.github.io/");
});

for (const ruta of ["/", "/nosotros/", "/empresas/", "/contacto/", "/preguntas-frecuentes/", "/terminos/", "/privacidad/", "/cursos/", "/curso/residente-de-obras/"]) {
  test(`sin desborde horizontal a 360 px: ${ruta}`, async ({ page }) => {
    await page.goto(ruta);
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(ancho).toBeLessThanOrEqual(360);
  });
}
