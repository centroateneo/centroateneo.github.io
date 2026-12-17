import faqs from "../../data/faqs.json";

export type FaqGeneral = { grupo: string; destacada: boolean; pregunta: string; respuesta: string };

export function getFaqs(): FaqGeneral[] {
  return faqs;
}

export function getFaqsDestacadas(): FaqGeneral[] {
  return faqs.filter((f) => f.destacada).slice(0, 5);
}
