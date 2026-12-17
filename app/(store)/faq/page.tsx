import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion, type QA } from "@/components/store/FaqAccordion";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Resolvemos tus dudas sobre envíos, pagos, edad mínima y devoluciones en Satinados Kush House.",
};

const FAQS: QA[] = [
  {
    q: "¿Hacen envíos a todo el país?",
    a: "Sí, enviamos a toda Colombia a través de Coordinadora, Interrapidísimo o Servientrega. Eliges la transportadora en el checkout.",
  },
  {
    q: "¿Cuánto tarda en llegar mi pedido?",
    a: "En ciudades principales suele tardar de 1 a 3 días hábiles, y de 3 a 6 días en zonas apartadas, según la transportadora.",
  },
  {
    q: "¿Qué medios de pago aceptan?",
    a: "Pago en línea seguro con Wompi: tarjeta de crédito/débito, PSE, Nequi y más. Recibirás la confirmación de tu compra por correo.",
  },
  {
    q: "¿Necesito ser mayor de edad para comprar?",
    a: "Sí. Nuestros productos son únicamente para mayores de 18 años. Al ingresar confirmas que cumples la edad mínima.",
  },
  {
    q: "¿Los productos CBD son legales en Colombia?",
    a: "Trabajamos con parafernalia (accesorios) y productos de CBD dentro del marco permitido. Son productos de bienestar para público adulto; consume con responsabilidad.",
  },
  {
    q: "¿Puedo cambiar o devolver un producto?",
    a: "Sí, dentro de los términos de nuestra política de envíos y devoluciones. Si tu producto llegó defectuoso o equivocado, escríbenos y lo solucionamos.",
  },
  {
    q: "¿Cómo sigo mi pedido?",
    a: "Con el número de pedido que te llega al correo, entra a la sección “Seguir mi pedido” y verás su estado en tiempo real.",
  },
];

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-8">
      <p className="font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-600">
        Ayuda
      </p>
      <h1 className="mt-3 font-display text-5xl tracking-wide text-ink md:text-6xl">
        PREGUNTAS <span className="text-honey">FRECUENTES</span>
      </h1>
      <p className="mt-4 font-body text-lg text-ink/65">
        Todo lo que necesitas saber antes de comprar.
      </p>

      <div className="mt-12">
        <FaqAccordion items={FAQS} />
      </div>

      <div className="mt-12 rounded-3xl bg-ink p-8 text-center text-white">
        <h2 className="font-display text-2xl tracking-wide">
          ¿No encuentras tu respuesta?
        </h2>
        <p className="mt-2 font-body text-sm text-white/70">
          Escríbenos y te ayudamos con gusto.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a
            href={waLink("¡Hola! Tengo una pregunta.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-honey"
          >
            WhatsApp
          </a>
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center rounded-full border-2 border-white/30 px-7 py-3 font-body font-extrabold uppercase tracking-wide text-white transition-all hover:border-honey-400 hover:text-honey-400"
          >
            Contacto
          </Link>
        </div>
      </div>
    </section>
  );
}
