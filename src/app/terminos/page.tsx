import type { Metadata } from "next";
import Link from "next/link";
import { DatosProveedor } from "@/components/DatosProveedor";
import { PageHeader, Prose } from "@/components/PageHeader";
import { Container } from "@/components/ui";
import { AVISO_LEGAL, PRECIOS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos de uso",
  alternates: { canonical: "/terminos/" },
};

export default function TerminosPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Términos de uso" />
      <Container className="py-16">
        <Prose>
          <p>Última actualización: 16 de diciembre de 2026.</p>
          <h2>1. Quiénes somos</h2>
          <p>
            Este sitio es operado por la empresa indicada a continuación, que ofrece cursos de capacitación
            bajo el nombre comercial Ateneo de Ingeniería y Tecnología.
          </p>
          <DatosProveedor />
          <p>{AVISO_LEGAL}</p>
          <h2>2. Uso del sitio</h2>
          <p>
            Puedes navegar el sitio, consultar el catálogo y verificar certificados sin crear una cuenta. Te
            comprometes a usarlo de buena fe: no intentes recorrer de forma masiva el verificador, vulnerar
            sus medidas de seguridad ni usar sus contenidos con fines ilícitos.
          </p>
          <h2>3. Cursos y certificados</h2>
          <ul>
            <li>Los cursos son de formación continua y se dictan en modalidad virtual.</li>
            <li>
              Al aprobar un curso se emite un <strong>certificado de aprobación</strong>; en seminarios y talleres
              sin examen se emite una <strong>constancia de participación</strong>. Ambos son emitidos por la
              empresa y expresan la duración en horas académicas.
            </li>
            <li>Todo certificado tiene un código único y un QR que permite verificarlo en línea.</li>
            <li>
              Un certificado solo puede anularse por causa justificada. El certificado anulado se conserva y el
              verificador lo muestra como tal.
            </li>
          </ul>
          <h2>4. Precios</h2>
          <p>
            Salvo que la página de un curso indique otra cosa, cada curso cuesta S/ {PRECIOS.curso} y su
            certificado S/ {PRECIOS.certificado}. Los precios incluyen los impuestos de ley y pueden cambiar; el
            precio aplicable es el vigente al momento de la contratación.
          </p>
          <h2>5. Propiedad intelectual</h2>
          <p>
            Los textos, guías, videos, audios, el logotipo y el diseño del sitio son de la empresa o se usan con
            licencia. No está permitido reproducirlos ni distribuirlos sin autorización.
          </p>
          <h2>6. Contenido técnico</h2>
          <p>
            Los cursos de seguridad, medio ambiente y obra no reemplazan el procedimiento de tu empresa, el
            manual del fabricante de tus equipos ni la normativa vigente, que siempre prevalecen.
          </p>
          <h2>7. Reclamos</h2>
          <p>
            Puedes presentar un reclamo o una queja en nuestro{" "}
            <Link href="/libro-de-reclamaciones/">Libro de Reclamaciones</Link>. Responderemos en el plazo legal.
          </p>
          <h2>8. Ley aplicable</h2>
          <p>Estos términos se rigen por las leyes de la República del Perú.</p>
        </Prose>
      </Container>
    </>
  );
}
