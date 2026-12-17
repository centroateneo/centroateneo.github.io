/** Minúsculas y sin tildes, para búsquedas. */
export function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** Quita las marcas internas de revisión ([VERIFICAR …]) antes de publicar un texto. */
export function limpiarMarcas(texto: string): string {
  return texto.replace(/\s*\[VERIFICAR[^\]]*\]/g, "");
}
