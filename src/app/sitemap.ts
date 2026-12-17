import type { MetadataRoute } from "next";
import { getCategorias, getCursos } from "@/lib/catalogo";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const FIJAS = ["", "cursos/", "nosotros/", "empresas/", "contacto/", "preguntas-frecuentes/", "terminos/", "privacidad/", "libro-de-reclamaciones/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...FIJAS.map((r) => ({ url: `${SITE_URL}/${r}`, priority: r === "" ? 1 : 0.6 })),
    ...getCategorias().map((c) => ({ url: `${SITE_URL}/cursos/${c.slug}/`, priority: 0.8 })),
    ...getCursos().map((c) => ({ url: `${SITE_URL}/curso/${c.slug}/`, priority: 0.7 })),
  ];
}
