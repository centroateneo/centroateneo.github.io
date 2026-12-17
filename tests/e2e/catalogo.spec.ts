import { expect, test } from "@playwright/test";

test("el catálogo muestra los 120 cursos", async ({ page }) => {
  await page.goto("/cursos/");
  await expect(page.getByRole("article")).toHaveCount(120);
});

test("el filtro por categoría deja 12 cursos de DEV", async ({ page }) => {
  await page.goto("/cursos/");
  await page.getByRole("button", { name: "Filtros" }).click();
  await page.getByRole("checkbox", { name: "Desarrollo de Software" }).check();
  await expect(page.getByRole("article")).toHaveCount(12);
  await expect(page.getByText("12 cursos")).toBeVisible();
});

test("el buscador filtra sin tildes", async ({ page }) => {
  await page.goto("/cursos/");
  await page.getByRole("searchbox", { name: "Buscar cursos" }).fill("excavacion");
  await expect(page.getByRole("article").first()).toContainText("Excavaciones");
});

test("la categoría SST muestra 18 cursos", async ({ page }) => {
  await page.goto("/cursos/sst/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Seguridad y Salud en el Trabajo");
  await expect(page.getByRole("article")).toHaveCount(18);
});

test("el detalle del curso modelo está completo", async ({ page }) => {
  await page.goto("/curso/uso-de-detector-multigases/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Uso de Detector Multigases");
  await expect(page.getByRole("list", { name: "Temario" }).getByRole("listitem")).toHaveCount(6);
  const ld = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(ld!)["@type"]).toBe("Course");
  await expect(page.getByRole("link", { name: "Consultar por WhatsApp" })).toHaveAttribute(
    "href",
    "https://wa.me/51950857659?text=" +
      encodeURIComponent("Hola, quiero información del curso Uso de Detector Multigases"),
  );
  await expect(page.getByText("Matricularme")).toHaveCount(0);
  await expect(page.getByText("[VERIFICAR")).toHaveCount(0);
  await expect(page.getByText("Al terminar podrás")).toBeVisible();
});

test("ninguna página de curso muestra marcas de revisión", async ({ page }) => {
  await page.goto("/curso/trabajos-en-altura/");
  await expect(page.locator("body")).not.toContainText("[VERIFICAR");
});
