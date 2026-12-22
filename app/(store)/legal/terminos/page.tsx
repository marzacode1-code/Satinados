import type { Metadata } from "next";
import { LegalShell } from "@/components/store/LegalShell";
import { SITE, LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Condiciones de uso y de compra en la tienda Satinados Kush House.",
};

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-xl tracking-wide text-ink">{children}</h2>
);

export default function TerminosPage() {
  const responsable = LEGAL.razonSocial || SITE.name;
  return (
    <LegalShell title="Términos y condiciones" updated="diciembre de 2026">
      <p>
        Estos términos y condiciones regulan el uso del sitio web{" "}
        {SITE.baseUrl.replace(/^https?:\/\//, "")} y la compra de productos de{" "}
        {SITE.name} (en adelante, “la Tienda”). Al navegar, registrarte o realizar
        una compra, declaras que los has leído y que los aceptas en su totalidad.
      </p>

      <H>Responsable de la Tienda</H>
      <p>
        La Tienda es operada por {responsable}
        {LEGAL.nit ? `, identificada con NIT ${LEGAL.nit}` : ""}
        {LEGAL.ciudad ? `, con domicilio en ${LEGAL.ciudad}` : ""}. Para cualquier
        solicitud, petición, queja o reclamo (PQRS) puedes escribirnos al correo{" "}
        {SITE.pqrsEmail} o por WhatsApp.
      </p>

      <H>Edad mínima (mayores de 18 años)</H>
      <p>
        Este sitio y sus productos son exclusivamente para personas mayores de 18
        años. Al ingresar y comprar, declaras bajo tu responsabilidad que cumples
        la edad mínima. Nos reservamos el derecho de solicitar verificación de edad
        y de cancelar pedidos cuando existan motivos razonables para dudar de ella.
        El consumo responsable es decisión y responsabilidad de cada persona.
      </p>

      <H>Productos</H>
      <p>
        Comercializamos parafernalia (accesorios) y productos de la línea CBD
        dentro del marco permitido por la legislación colombiana. Las imágenes,
        colores y descripciones son referenciales y pueden variar ligeramente
        respecto del producto físico. La disponibilidad está sujeta a existencias.
      </p>

      <H>Precios y pagos</H>
      <p>
        Los precios se expresan en pesos colombianos (COP) e incluyen los impuestos
        aplicables, salvo que se indique lo contrario. El valor del envío se informa
        antes de finalizar la compra. Los pagos se procesan de forma segura a través
        de la pasarela Wompi (tarjeta de crédito o débito, PSE, Nequi y otros
        medios habilitados). No almacenamos los datos de tu medio de pago. Un pedido
        se considera confirmado únicamente cuando el pago ha sido aprobado.
      </p>

      <H>Confirmación y seguimiento del pedido</H>
      <p>
        Al aprobarse el pago recibirás un correo con el número de referencia de tu
        pedido, con el que podrás consultar su estado en la sección “Seguir mi
        pedido”. Los tiempos y la cobertura de entrega se detallan en nuestra
        política de{" "}
        <a className="underline" href="/legal/envios">
          Envíos y devoluciones
        </a>
        .
      </p>

      <H>Derecho de retracto</H>
      <p>
        De acuerdo con el artículo 47 de la Ley 1480 de 2011 (Estatuto del
        Consumidor), en las compras realizadas por medios electrónicos tienes
        derecho a retractarte dentro de los cinco (5) días hábiles siguientes a la
        entrega del producto, devolviéndolo en las mismas condiciones en que lo
        recibiste. Por tratarse de productos de uso e higiene personal, el retracto
        no aplica cuando el producto ha sido abierto o usado, salvo defecto de
        fábrica. Para ejercerlo, escríbenos a {SITE.pqrsEmail}.
      </p>

      <H>Reversión del pago</H>
      <p>
        Conforme al artículo 51 de la Ley 1480 de 2011, cuando la compra se pague
        con tarjeta de crédito, débito u otro instrumento electrónico, podrás
        solicitar la reversión del pago en los casos previstos por la ley (fraude,
        operación no solicitada, producto no recibido o que no corresponde a lo
        pedido), notificándolo dentro de los cinco (5) días hábiles siguientes.
      </p>

      <H>Garantía</H>
      <p>
        Todos los productos cuentan con la garantía legal establecida en el Estatuto
        del Consumidor frente a defectos de fabricación o de calidad. Si tu producto
        presenta una falla, contáctanos para gestionar el cambio o la solución que
        corresponda.
      </p>

      <H>Uso del sitio</H>
      <p>
        Te comprometes a usar el sitio de buena fe, a entregar información veraz y a
        no realizar conductas que afecten su funcionamiento o seguridad. Podemos
        suspender o cancelar pedidos y accesos ante usos fraudulentos o contrarios a
        estos términos.
      </p>

      <H>Propiedad de marca</H>
      <p>
        La marca {SITE.name}, su logo, su mascota y los contenidos del sitio son
        propiedad de sus titulares y no pueden reproducirse ni usarse sin
        autorización escrita.
      </p>

      <H>Ley aplicable y controversias</H>
      <p>
        Estos términos se rigen por las leyes de la República de Colombia. Cualquier
        controversia se tramitará ante las autoridades competentes del domicilio de
        la Tienda, sin perjuicio de los derechos que la ley reconoce al consumidor.
      </p>

      <H>Cambios</H>
      <p>
        Podemos actualizar estos términos en cualquier momento. La versión vigente
        es la publicada en esta página, con su fecha de última actualización.
      </p>
    </LegalShell>
  );
}
