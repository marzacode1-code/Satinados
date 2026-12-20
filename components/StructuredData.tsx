import { SITE } from "@/lib/site";

/**
 * Datos estructurados (JSON-LD) para SEO, al estilo del sitio del Dr. Borda:
 * un bloque de negocio (Store) y un bloque FAQPage con las preguntas frecuentes.
 * Ayudan a que Google muestre resultados enriquecidos.
 */

const FAQS = [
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

export function StructuredData() {
  const store = {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": SITE.baseUrl,
    name: SITE.name,
    image: `${SITE.baseUrl}/opengraph-image.png`,
    logo: `${SITE.baseUrl}/brand/lockup.png`,
    url: SITE.baseUrl,
    description:
      "Smoke shop en Colombia: parafernalia (pipas, bongs, grinders, papeles, vaporizadores) y línea CBD. Envíos a todo el país. Mayores de 18 años.",
    telephone: `+${SITE.whatsappNumber}`,
    email: SITE.pqrsEmail,
    priceRange: "$$",
    currenciesAccepted: "COP",
    paymentAccepted: "Tarjeta, PSE, Nequi, contraentrega",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Valle del Cauca",
      addressCountry: "CO",
    },
    areaServed: { "@type": "Country", name: "Colombia" },
    sameAs: [SITE.instagram],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(store) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
    </>
  );
}
