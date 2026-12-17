import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={waLink("Hola, quiero información sobre los cursos del Ateneo.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-oro text-negro shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-colors hover:bg-oro-claro"
    >
      <MessageCircle aria-hidden className="h-7 w-7" strokeWidth={1.75} />
    </a>
  );
}
