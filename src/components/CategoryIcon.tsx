import {
  Building2,
  Code2,
  DraftingCompass,
  FileSpreadsheet,
  HardHat,
  Landmark,
  Leaf,
  PenTool,
  Ruler,
  type LucideIcon,
} from "lucide-react";
import type { Siglas } from "@/lib/catalogo";

export const ICONOS: Record<Siglas, LucideIcon> = {
  SST: HardHat,
  AMB: Leaf,
  CIV: Ruler,
  CON: Building2,
  ARQ: DraftingCompass,
  OFI: FileSpreadsheet,
  DEV: Code2,
  DIS: PenTool,
  GPP: Landmark,
};

export function CategoryIcon({ siglas, className = "" }: { siglas: Siglas; className?: string }) {
  const Icono = ICONOS[siglas];
  return <Icono aria-hidden className={className} strokeWidth={1.5} />;
}
