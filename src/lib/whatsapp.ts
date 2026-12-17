import { EMPRESA } from "./site";

export function waLink(mensaje?: string): string {
  const base = `https://wa.me/${EMPRESA.whatsapp}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}

/** Enlace para compartir una URL por WhatsApp (sin destinatario). */
export function waCompartir(texto: string): string {
  return `https://wa.me/?text=${encodeURIComponent(texto)}`;
}
