import type { Metadata } from "next";
import { LegalShell } from "@/components/store/LegalShell";

export const metadata: Metadata = {
  title: "Envíos y devoluciones",
  description:
    "Cobertura, tiempos de entrega y política de cambios y devoluciones de Satinados Kush House.",
};

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-xl tracking-wide text-ink">{children}</h2>
);

export default function EnviosPage() {
  return (
    <LegalShell title="Envíos y devoluciones" updated="diciembre de 2026">
      <H>Cobertura</H>
      <p>
        Enviamos a toda Colombia a través de Coordinadora, Interrapidísimo y
        Servientrega. Puedes elegir la transportadora de tu preferencia en el
        momento de la compra.
      </p>

      <H>Tiempos de entrega</H>
      <p>
        En ciudades principales la entrega suele tardar entre 1 y 3 días hábiles, y
        entre 3 y 6 días hábiles en zonas más apartadas, según la transportadora y
        la cobertura de tu dirección.
      </p>

      <H>Seguimiento</H>
      <p>
        Al confirmar tu pago recibirás por correo el número de tu pedido. Con él
        puedes consultar el estado en la sección “Seguir mi pedido”.
      </p>

      <H>Cambios y devoluciones</H>
      <p>
        Si tu producto llega defectuoso, equivocado o con daños de transporte,
        escríbenos dentro de los 5 días siguientes a recibirlo y lo solucionamos
        con un cambio o la gestión correspondiente. Por tratarse de productos de
        uso personal, no se aceptan devoluciones de artículos abiertos o usados,
        salvo defecto de fábrica.
      </p>

      <H>Costos</H>
      <p>
        El costo del envío se calcula según la transportadora y el destino. Cuando
        apliquen promociones de envío, se indicarán claramente en la tienda.
      </p>
    </LegalShell>
  );
}
