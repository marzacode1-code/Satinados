import type { Metadata } from "next";
import { LegalShell } from "@/components/store/LegalShell";
import { SITE, LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de tratamiento de datos personales",
  description:
    "Política de tratamiento de datos personales (habeas data) de Satinados Kush House, conforme a la Ley 1581 de 2012.",
};

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-xl tracking-wide text-ink">{children}</h2>
);

export default function PrivacidadPage() {
  const responsable = LEGAL.razonSocial || SITE.name;
  return (
    <LegalShell
      title="Política de tratamiento de datos personales"
      updated="diciembre de 2026"
    >
      <p>
        En {SITE.name} (SKH) protegemos tu información personal. Esta política
        describe cómo recolectamos, usamos, almacenamos y protegemos tus datos, y
        los derechos que puedes ejercer, en cumplimiento de la Ley 1581 de 2012, el
        Decreto 1377 de 2013 y demás normas colombianas sobre protección de datos
        personales (habeas data).
      </p>

      <H>Responsable del tratamiento</H>
      <p>
        {responsable}
        {LEGAL.nit ? `, NIT ${LEGAL.nit},` : ""} es el responsable del tratamiento
        de tus datos personales
        {LEGAL.ciudad ? `, con domicilio en ${LEGAL.ciudad}` : ""}.
        {LEGAL.direccion ? ` Dirección: ${LEGAL.direccion}.` : ""} Canal de
        atención: {SITE.pqrsEmail}.
      </p>

      <H>Qué datos recolectamos</H>
      <p>
        Para gestionar tus pedidos y atender tus solicitudes recolectamos datos de
        identificación y contacto: nombre, número de documento, teléfono, correo
        electrónico y dirección de envío. No recolectamos ni almacenamos los datos
        de tu tarjeta o medio de pago: estos se procesan directamente en la pasarela
        Wompi. No solicitamos datos sensibles, y te pedimos no enviarlos a través de
        nuestros canales.
      </p>

      <H>Finalidades del tratamiento</H>
      <p>
        Usamos tus datos para: (i) procesar, facturar y despachar tus compras; (ii)
        coordinar el envío con las transportadoras; (iii) enviarte la confirmación y
        el seguimiento de tu pedido; (iv) atender tus peticiones, quejas, reclamos y
        solicitudes de garantía; y (v) cuando nos autorices de forma previa y
        expresa, enviarte información comercial o promociones. No vendemos tu
        información a terceros.
      </p>

      <H>Autorización</H>
      <p>
        Al registrarte o completar una compra, y aceptar esta política, autorizas de
        manera previa, expresa e informada el tratamiento de tus datos para las
        finalidades aquí descritas. Puedes retirar tu autorización en cualquier
        momento, siempre que no exista un deber legal o contractual de conservarlos.
      </p>

      <H>Con quién compartimos tus datos</H>
      <p>
        Compartimos únicamente los datos estrictamente necesarios con: las
        transportadoras (para entregar tu pedido), Wompi (para procesar el pago) y
        nuestro proveedor de correos transaccionales (para notificarte). Estos
        terceros actúan como encargados y solo tratan los datos para cumplir con tu
        compra.
      </p>

      <H>Derechos del titular</H>
      <p>
        Como titular de los datos tienes derecho a: conocer, actualizar y rectificar
        tus datos; solicitar prueba de la autorización otorgada; ser informado sobre
        el uso que se les da; presentar quejas ante la Superintendencia de Industria
        y Comercio (SIC) por infracciones a la ley; y revocar la autorización o
        solicitar la supresión de tus datos cuando no exista un deber legal de
        conservarlos.
      </p>

      <H>Cómo ejercer tus derechos</H>
      <p>
        Puedes consultar, actualizar, rectificar o solicitar la supresión de tus
        datos, o revocar la autorización, escribiéndonos a {SITE.pqrsEmail}.
        Atenderemos las consultas en un término máximo de diez (10) días hábiles y
        los reclamos en un máximo de quince (15) días hábiles, conforme a la ley;
        cuando no sea posible, te informaremos los motivos y la nueva fecha.
      </p>

      <H>Conservación y seguridad</H>
      <p>
        Conservamos tus datos solo durante el tiempo necesario para cumplir las
        finalidades descritas y las obligaciones legales y contables aplicables.
        Aplicamos medidas técnicas y administrativas razonables para protegerlos
        frente a accesos no autorizados, pérdida o alteración.
      </p>

      <H>Cookies</H>
      <p>
        El sitio puede usar cookies y tecnologías similares para su funcionamiento y
        para mejorar tu experiencia de navegación. Puedes configurar o eliminar las
        cookies desde tu navegador; algunas funciones podrían verse afectadas si las
        desactivas.
      </p>

      <H>Cambios en esta política</H>
      <p>
        Podemos actualizar esta política para ajustarla a cambios legales u
        operativos. La versión vigente es la publicada en esta página, con su fecha
        de última actualización.
      </p>
    </LegalShell>
  );
}
