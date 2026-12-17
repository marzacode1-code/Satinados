import type { Metadata } from "next";
import { LegalShell } from "@/components/store/LegalShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo Satinados Kush House trata tus datos personales.",
};

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-xl tracking-wide text-ink">{children}</h2>
);

export default function PrivacidadPage() {
  return (
    <LegalShell title="Política de privacidad" updated="diciembre de 2026">
      <p>
        En Satinados Kush House (SKH) respetamos tu privacidad. Esta política
        explica qué datos recolectamos y cómo los usamos, conforme a la Ley 1581
        de 2012 de Colombia sobre protección de datos personales.
      </p>

      <H>Qué datos recolectamos</H>
      <p>
        Para procesar tus pedidos recolectamos tu nombre, número de identificación,
        teléfono, correo electrónico y dirección de envío. No almacenamos los datos
        de tu tarjeta: los pagos se procesan directamente a través de la pasarela
        Wompi.
      </p>

      <H>Para qué los usamos</H>
      <p>
        Usamos tus datos únicamente para gestionar tu compra, coordinar el envío,
        enviarte la confirmación y el seguimiento de tu pedido, y atender tus
        solicitudes. No vendemos tu información a terceros.
      </p>

      <H>Con quién los compartimos</H>
      <p>
        Compartimos los datos estrictamente necesarios con las transportadoras
        (para entregar tu pedido), con Wompi (para procesar el pago) y con el
        proveedor de correos transaccionales, siempre con fines de cumplir tu
        compra.
      </p>

      <H>Tus derechos</H>
      <p>
        Puedes consultar, actualizar o solicitar la supresión de tus datos
        escribiéndonos a {SITE.pqrsEmail}. Atenderemos tu solicitud en los plazos
        que establece la ley.
      </p>
    </LegalShell>
  );
}
