import { z } from "zod";
import json from "../../data/catalogo.json";

export const SIGLAS = ["SST", "AMB", "CIV", "CON", "ARQ", "OFI", "DEV", "DIS", "GPP"] as const;
export const SiglasSchema = z.enum(SIGLAS);
export const NivelSchema = z.enum(["básico", "intermedio", "avanzado"]);
export const TipoClaseSchema = z.enum(["video", "texto", "audio"]);

export const CategoriaSchema = z.object({
  siglas: SiglasSchema,
  slug: z.string(),
  nombre: z.string(),
  descripcion: z.string(),
  publico: z.string(),
  icono: z.string(),
  orden: z.number().int(),
});

export const ClaseSchema = z.object({
  orden: z.number().int().positive(),
  titulo: z.string().min(3),
  tipo: TipoClaseSchema,
  duracion_min: z.number().int().nonnegative(),
});

export const FaqSchema = z.object({ pregunta: z.string(), respuesta: z.string() });

export const CursoSchema = z.object({
  slug: z.string(),
  siglas: SiglasSchema,
  titulo: z.string(),
  nivel: NivelSchema,
  horas: z.number().int().positive(),
  precio_curso: z.number().nonnegative(),
  precio_certificado: z.number().nonnegative(),
  gratuito: z.boolean(),
  resumen: z.string(),
  descripcion: z.string(),
  dirigido_a: z.string(),
  requisitos: z.array(z.string()),
  objetivos: z.array(z.string()),
  clases: z.array(ClaseSchema).min(5).max(7),
  faqs: z.array(FaqSchema),
  estado_revision: z.enum(["pendiente", "aprobado"]),
});

export const CatalogoSchema = z.object({
  categorias: z.array(CategoriaSchema).length(9),
  cursos: z.array(CursoSchema),
});

export type Siglas = z.infer<typeof SiglasSchema>;
export type Nivel = z.infer<typeof NivelSchema>;
export type TipoClase = z.infer<typeof TipoClaseSchema>;
export type Categoria = z.infer<typeof CategoriaSchema>;
export type Clase = z.infer<typeof ClaseSchema>;
export type Curso = z.infer<typeof CursoSchema>;

const catalogo = CatalogoSchema.parse(json);

export function getCategorias(): Categoria[] {
  return [...catalogo.categorias].sort((a, b) => a.orden - b.orden);
}

export function getCategoria(siglasOSlug: string): Categoria | undefined {
  return catalogo.categorias.find(
    (c) => c.siglas === siglasOSlug.toUpperCase() || c.slug === siglasOSlug,
  );
}

export function getCursos(filtro?: { siglas?: Siglas }): Curso[] {
  return filtro?.siglas
    ? catalogo.cursos.filter((c) => c.siglas === filtro.siglas)
    : catalogo.cursos;
}

export function getCurso(slug: string): Curso | undefined {
  return catalogo.cursos.find((c) => c.slug === slug);
}

export function contarCursos(siglas: Siglas): number {
  return getCursos({ siglas }).length;
}
