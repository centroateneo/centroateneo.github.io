import type { Metadata } from "next";
import { DatosProveedor } from "@/components/DatosProveedor";
import { PageHeader, Prose } from "@/components/PageHeader";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Política de privacidad",
  alternates: { canonical: "/privacidad/" },
};

export default function PrivacidadPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Política de privacidad">
        Cómo tratamos tus datos personales, conforme a la Ley 29733, Ley de Protección de Datos Personales,
        y su reglamento.
      </PageHeader>
      <Container className="py-16">
        <Prose>
          <p>Última actualización: 16 de diciembre de 2026.</p>
          <h2>1. Responsable del tratamiento</h2>
          <DatosProveedor />
          <h2>2. Qué datos tratamos</h2>
          <ul>
            <li>
              <strong>Titulares de certificados:</strong> tipo y número de documento, nombres y apellidos,
              curso, fechas, horas y nota.
            </li>
            <li>
              <strong>Libro de Reclamaciones:</strong> los datos que ingresas en el formulario (nombre,
              documento, domicilio, teléfono, correo y detalle del reclamo).
            </li>
            <li>
              <strong>Consultas al verificador:</strong> fecha, dirección IP, criterio buscado y resultado, con
              fines de seguridad y auditoría.
            </li>
          </ul>
          <p>
            Los formularios de contacto y de cotización abren WhatsApp con tu mensaje: esos datos no se guardan
            en el sitio y se rigen por las condiciones de WhatsApp.
          </p>
          <h2>3. Verificación pública de certificados</h2>
          <p>
            Con tu autorización expresa, cualquier persona puede comprobar tus certificados ingresando tu número
            de documento o el código del certificado. En la verificación solo se muestran tu nombre, tu documento
            parcialmente oculto y los datos del certificado. <strong>Nunca</strong> se muestran tu correo, teléfono,
            dirección ni fecha de nacimiento. Puedes retirar esta autorización en cualquier momento escribiéndonos.
          </p>
          <h2>4. Finalidades</h2>
          <ul>
            <li>Emitir, conservar y permitir la verificación de certificados.</li>
            <li>Atender reclamos, quejas y consultas.</li>
            <li>Proteger el sitio contra el uso abusivo del verificador.</li>
          </ul>
          <h2>5. Conservación y seguridad</h2>
          <p>
            Los certificados se conservan de forma indefinida para que sigan siendo verificables. Los datos se
            almacenan en servidores con acceso restringido y cifrado en tránsito. Los registros de consultas se
            conservan el tiempo necesario para fines de seguridad.
          </p>
          <h2>6. Tus derechos</h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición escribiéndonos por los
            medios indicados arriba. Si consideras que no fueron atendidos, puedes acudir a la Autoridad Nacional
            de Protección de Datos Personales.
          </p>
          <h2>7. Cookies y analítica</h2>
          <p>Este sitio no usa cookies publicitarias ni de seguimiento.</p>
        </Prose>
      </Container>
    </>
  );
}
