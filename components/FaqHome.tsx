"use client";

import { Reveal } from "./Reveal";
import { FaqAccordion, type QA } from "./store/FaqAccordion";

const FAQS: QA[] = [
  {
    q: "¿Hacen envíos a todo el país?",
    a: "Sí, enviamos a toda Colombia a través de Coordinadora, Interrapidísimo o Servientrega. Eliges la transportadora en el checkout.",
  },
  {
    q: "¿Cuánto tarda en llegar mi pedido?",
    a: "En ciudades principales suele tardar de 1 a 3 días hábiles, y de 3 a 6 días en zonas más apartadas, según la transportadora.",
  },
  {
    q: "¿Qué medios de pago aceptan?",
    a: "Pagas los productos en línea de forma segura con Wompi: tarjeta, PSE, Nequi y más. El valor del envío se paga contraentrega a la transportadora.",
  },
  {
    q: "¿Necesito ser mayor de edad para comprar?",
    a: "Sí. Nuestros productos son únicamente para mayores de 18 años. Al ingresar confirmas que cumples la edad mínima.",
  },
  {
    q: "¿Los productos CBD son legales en Colombia?",
    a: "Trabajamos con parafernalia (accesorios) y productos de CBD dentro del marco permitido. Son productos para público adulto; consume con responsabilidad.",
  },
  {
    q: "¿Puedo cambiar o devolver un producto?",
    a: "Sí, dentro de los términos de nuestra política de envíos y devoluciones. Si tu producto llegó defectuoso o equivocado, escríbenos y lo solucionamos.",
  },
  {
    q: "¿Cómo sigo mi pedido?",
    a: "Con el número de pedido que te llega al correo, entra a “Seguir mi pedido” en la tienda y verás su estado en tiempo real.",
  },
];

export function FaqHome() {
  return (
    <section id="faq" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 bg-honeycomb opacity-[0.05]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <Reveal>
            <span className="font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-600">
              Ayuda
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-wide text-ink sm:text-6xl">
              PREGUNTAS <span className="text-honey">FRECUENTES</span>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12">
            <FaqAccordion items={FAQS} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
