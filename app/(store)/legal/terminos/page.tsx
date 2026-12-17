import type { Metadata } from "next";
import { LegalShell } from "@/components/store/LegalShell";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Condiciones de uso de la tienda Satinados Kush House.",
};

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-xl tracking-wide text-ink">{children}</h2>
);

export default function TerminosPage() {
  return (
    <LegalShell title="Términos y condiciones" updated="diciembre de 2026">
      <p>
        Al usar este sitio y realizar una compra, aceptas los siguientes términos.
      </p>

      <H>Edad mínima</H>
      <p>
        Este sitio y sus productos son exclusivamente para mayores de 18 años. Al
        ingresar y comprar, declaras que cumples la edad mínima. El consumo es
        responsabilidad de cada persona.
      </p>

      <H>Productos</H>
      <p>
        Comercializamos parafernalia (accesorios) y productos de la línea CBD
        dentro del marco permitido en Colombia. Las imágenes y descripciones son
        referenciales; los productos pueden variar ligeramente.
      </p>

      <H>Precios y pagos</H>
      <p>
        Los precios están en pesos colombianos (COP) e incluyen los impuestos
        aplicables. Los pagos se procesan de forma segura a través de Wompi
        (tarjeta, PSE, Nequi y otros medios). Un pedido se confirma cuando el pago
        es aprobado.
      </p>

      <H>Propiedad de marca</H>
      <p>
        La marca Satinados Kush House, su logo y sus contenidos son propiedad de
        sus titulares y no pueden usarse sin autorización.
      </p>

      <H>Cambios</H>
      <p>
        Podemos actualizar estos términos en cualquier momento. La versión vigente
        es la publicada en esta página.
      </p>
    </LegalShell>
  );
}
