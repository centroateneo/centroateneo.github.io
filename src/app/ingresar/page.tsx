import type { Metadata } from "next";
import { ProximamenteAula } from "@/components/ProximamenteAula";

export const metadata: Metadata = { title: "Ingresar", robots: { index: false } };

export default function IngresarPage() {
  return <ProximamenteAula titulo="Ingresar" />;
}
