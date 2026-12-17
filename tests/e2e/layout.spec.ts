import { expect, test } from "@playwright/test";

const AVISO =
  "El Ateneo de Ingeniería y Tecnología es una línea de capacitación de Grupo SS Ingenieros y Constructores SRL (RUC 20610973681). Sus cursos son de formación continua y no conducen a grados ni títulos.";

test("el menú lateral abre y cierra con el teclado", async ({ page }) => {
  await page.goto("/");
  const boton = page.getByRole("button", { name: "Abrir menú" });
  await boton.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("dialog", { name: "Menú" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link", { name: "Verificar certificado" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
});

test("el pie tiene el aviso legal, el RUC y el Libro de Reclamaciones", async ({ page }) => {
  await page.goto("/");
  const pie = page.getByRole("contentinfo");
  await expect(pie).toContainText(AVISO);
  await expect(pie).toContainText("RUC 20610973681");
  await expect(pie.getByRole("link", { name: /Libro de Reclamaciones/ })).toHaveAttribute(
    "href",
    "/libro-de-reclamaciones/",
  );
});

for (const ruta of ["/", "/cursos/"]) {
  test(`hay botón flotante de WhatsApp en ${ruta}`, async ({ page }) => {
    await page.goto(ruta);
    await expect(page.getByRole("link", { name: "Escríbenos por WhatsApp" })).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\/51950857659/,
    );
  });
}

test("la cabecera no muestra docentes, investigación ni redes", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const cabecera = page.getByRole("banner");
  await expect(cabecera).not.toContainText(/Docentes|Investigación|Facebook|Instagram|TikTok|LinkedIn/);
  await expect(cabecera.getByRole("link", { name: "Crear cuenta" })).toHaveAttribute("href", "/registro/");
  await expect(cabecera.getByRole("link", { name: "Ingresar" })).toHaveAttribute("href", "/ingresar/");
});
