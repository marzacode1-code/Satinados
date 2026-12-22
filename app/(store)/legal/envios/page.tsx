import type { Metadata } from "next";
import { LegalShell } from "@/components/store/LegalShell";
import { SITE } from "@/lib/site";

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
        Enviamos a toda Colombia a través de transportadoras como Coordinadora,
        Interrapidísimo y Servientrega. Según tu ubicación, podrás elegir la
        transportadora disponible en el momento de la compra.
      </p>

      <H>Tiempos de entrega</H>
      <p>
        En ciudades principales la entrega suele tardar entre 1 y 3 días hábiles, y
        entre 3 y 6 días hábiles en zonas más apartadas, según la transportadora y
        la cobertura de tu dirección. Estos tiempos son estimados y empiezan a
        contar una vez despachado el pedido.
      </p>

      <H>Costos de envío</H>
      <p>
        El costo del envío se calcula según la transportadora y el destino, y se
        muestra claramente antes de finalizar tu compra. Cuando apliquen promociones
        de envío (por ejemplo, envío gratis por monto mínimo), se indicarán en la
        tienda.
      </p>

      <H>Seguimiento</H>
      <p>
        Al confirmarse tu pago recibirás por correo el número de referencia de tu
        pedido. Con él puedes consultar el estado en la sección “Seguir mi pedido”.
        Cuando el pedido sea despachado, te compartiremos la guía de la
        transportadora.
      </p>

      <H>Empaque discreto</H>
      <p>
        Todos los pedidos se envían en empaque discreto, sin referencias visibles al
        contenido, cuidando tu privacidad.
      </p>

      <H>Derecho de retracto</H>
      <p>
        En compras por internet puedes retractarte dentro de los cinco (5) días
        hábiles siguientes a la entrega, conforme al artículo 47 de la Ley 1480 de
        2011, devolviendo el producto en las mismas condiciones en que lo recibiste.
        Por tratarse de productos de uso e higiene personal, el retracto no aplica a
        artículos abiertos o usados, salvo defecto de fábrica.
      </p>

      <H>Cambios y devoluciones</H>
      <p>
        Si tu producto llega defectuoso, equivocado o con daños de transporte,
        escríbenos dentro de los cinco (5) días siguientes a recibirlo, adjuntando
        fotos y tu número de pedido, y lo solucionamos con un cambio o la gestión
        que corresponda según la garantía legal. No se aceptan devoluciones de
        artículos abiertos o usados, salvo defecto de fábrica.
      </p>

      <H>Pedidos no entregados</H>
      <p>
        Si la transportadora no logra entregar tu pedido por datos de dirección
        incompletos o errados, o por ausencia en varias visitas, nos pondremos en
        contacto para reprogramar. Costos adicionales de reenvío por estas causas
        pueden correr por cuenta del comprador.
      </p>

      <H>Contacto</H>
      <p>
        Para cualquier asunto sobre tu envío, escríbenos a {SITE.pqrsEmail} o por
        WhatsApp y con gusto te ayudamos.
      </p>
    </LegalShell>
  );
}
