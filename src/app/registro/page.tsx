import type { Metadata } from "next";
import { ProximamenteAula } from "@/components/ProximamenteAula";

export const metadata: Metadata = { title: "Crear cuenta", robots: { index: false } };

export default function RegistroPage() {
  return <ProximamenteAula titulo="Crear cuenta" />;
}
