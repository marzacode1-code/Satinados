/**
 * Catálogo Satinados Kush House — parafernalia + línea CBD.
 *
 * NOTA DE CONTENIDO: el catálogo que se entrega cubre accesorios (parafernalia)
 * y productos de CBD legales en Colombia. Los precios son PROVISIONALES y los
 * define la administración desde el panel. El cliente gestiona su propio
 * catálogo y es responsable de la legalidad de lo que publique.
 */

// "Línea" del producto (se guarda en la columna `pillar`).
export type Pillar = "Parafernalia" | "CBD" | "Accesorios";

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  pillar: Pillar;
  tagline: string;
  description: string;
  contains: string[]; // material / características
  price: number | null; // COP — provisional, editable en el panel
  discount?: number | null; // % de descuento opcional (1-100)
  images?: string[]; // 1–3 fotos del producto; si falta se usa el placeholder
  stock?: number | null; // null = sin control de inventario; 0 = agotado
  featured?: boolean;
};

export const CATEGORIES = [
  "Cápsulas / cartuchos",
  "Vaporizadores de THC listos para usar / disposables",
  "Baterías para cápsulas",
  "Dispositivos para extracciones",
  "Dispositivos herbales",
  "Extracciones sólidas y semisólidas",
  "Parafernalia, accesorios y repuestos",
] as const;

export const products: Product[] = [
  // ---------- PIPAS ----------
  {
    id: 1,
    slug: "pipa-vidrio-clasica",
    name: "Pipa de Vidrio Clásica",
    category: "Pipas",
    pillar: "Parafernalia",
    tagline: "Vidrio grueso, formato de bolsillo.",
    description:
      "Pipa de vidrio borosilicato resistente, cómoda de sostener y fácil de limpiar. Diseño compacto para llevar a todas partes.",
    contains: ["Vidrio borosilicato", "~10 cm"],
    price: 35000,
    featured: true,
  },
  {
    id: 2,
    slug: "pipa-silicona-irrompible",
    name: "Pipa de Silicona Irrompible",
    category: "Pipas",
    pillar: "Parafernalia",
    tagline: "A prueba de caídas.",
    description:
      "Pipa de silicona de grado alimenticio con cazoleta de acero desmontable. Flexible, irrompible y súper fácil de limpiar.",
    contains: ["Silicona", "Cazoleta de acero"],
    price: 30000,
  },

  // ---------- BONGS ----------
  {
    id: 3,
    slug: "bong-vidrio-30cm",
    name: "Bong de Vidrio 30 cm",
    category: "Bongs",
    pillar: "Parafernalia",
    tagline: "Filtración suave con percolador.",
    description:
      "Bong de vidrio de 30 cm con percolador y hielera para un golpe más suave y fresco. Incluye cazoleta desmontable.",
    contains: ["Vidrio borosilicato", "30 cm", "Percolador"],
    price: 120000,
    featured: true,
  },
  {
    id: 4,
    slug: "bong-silicona-plegable",
    name: "Bong de Silicona Plegable",
    category: "Bongs",
    pillar: "Parafernalia",
    tagline: "Resistente y portátil.",
    description:
      "Bong de silicona plegable e irrompible, ideal para viaje. Se desarma para limpieza profunda.",
    contains: ["Silicona", "Base desmontable"],
    price: 95000,
  },

  // ---------- GRINDERS ----------
  {
    id: 5,
    slug: "grinder-metalico-4-piezas",
    name: "Grinder Metálico 4 Piezas",
    category: "Grinders",
    pillar: "Accesorios",
    tagline: "Picado parejo + recolector.",
    description:
      "Grinder de aluminio de 4 piezas con dientes afilados, tamiz y cámara recolectora de polen (kief). Rosca magnética.",
    contains: ["Aluminio", "4 piezas", "Ø 50 mm"],
    price: 45000,
    featured: true,
  },
  {
    id: 6,
    slug: "grinder-acrilico-3-piezas",
    name: "Grinder Acrílico 3 Piezas",
    category: "Grinders",
    pillar: "Accesorios",
    tagline: "Económico y práctico.",
    description:
      "Grinder liviano de 3 piezas, perfecto para empezar. Buen picado y precio amigable.",
    contains: ["Acrílico", "3 piezas"],
    price: 18000,
  },

  // ---------- PAPELES ----------
  {
    id: 7,
    slug: "papel-rolling-king-size",
    name: "Papel Rolling King Size",
    category: "Papeles",
    pillar: "Accesorios",
    tagline: "Combustión lenta y pareja.",
    description:
      "Papel de fumar King Size de goma arábiga, quema lenta y uniforme. Incluye filtros de cartón (tips).",
    contains: ["32 hojas", "Tips incluidos"],
    price: 8000,
  },
  {
    id: 8,
    slug: "conos-prearmados",
    name: "Conos Prearmados x6",
    category: "Papeles",
    pillar: "Accesorios",
    tagline: "Listos para llenar.",
    description:
      "Pack de 6 conos prearmados con filtro, listos para rellenar. Ahorra tiempo y quedan perfectos.",
    contains: ["6 conos", "Con filtro"],
    price: 12000,
  },

  // ---------- VAPORIZADORES ----------
  {
    id: 9,
    slug: "vaporizador-hierba-seca",
    name: "Vaporizador de Hierba Seca",
    category: "Vaporizadores",
    pillar: "Parafernalia",
    tagline: "Temperatura regulable.",
    description:
      "Vaporizador portátil para hierba seca con control de temperatura y batería recargable por USB-C. Pantalla LED.",
    contains: ["Cámara cerámica", "USB-C", "Temp. regulable"],
    price: 220000,
    featured: true,
  },

  // ---------- CBD ----------
  {
    id: 10,
    slug: "aceite-cbd-full-spectrum",
    name: "Aceite CBD Full Spectrum 30 ml",
    category: "CBD",
    pillar: "CBD",
    tagline: "Bienestar de uso diario.",
    description:
      "Aceite de CBD de espectro completo en frasco gotero de 30 ml. Producto de bienestar; sigue las indicaciones del empaque. Mayores de 18 años.",
    contains: ["30 ml", "Gotero graduado"],
    price: 90000,
  },
  {
    id: 11,
    slug: "gomitas-cbd",
    name: "Gomitas de CBD x20",
    category: "CBD",
    pillar: "CBD",
    tagline: "Dosis práctica y sabor fruta.",
    description:
      "Gomitas con CBD, prácticas y de sabor frutal. Producto de bienestar para público adulto. Consume con moderación.",
    contains: ["20 unidades", "Sabor mixto"],
    price: 65000,
  },

  // ---------- ACCESORIOS ----------
  {
    id: 12,
    slug: "encendedor-recargable-usb",
    name: "Encendedor Recargable USB",
    category: "Accesorios",
    pillar: "Accesorios",
    tagline: "Sin gas, a prueba de viento.",
    description:
      "Encendedor eléctrico de arco de plasma, recargable por USB y resistente al viento. Sin gas ni llama.",
    contains: ["Arco de plasma", "USB", "Recargable"],
    price: 25000,
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatCOP(price: number | null) {
  if (price == null) return "Precio por definir";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(price);
}

/** ¿Tiene un descuento por producto válido (1-100)? */
export function hasDiscount(p: {
  price: number | null;
  discount?: number | null;
}): boolean {
  return p.price != null && p.discount != null && p.discount > 0;
}

/**
 * Precio final a cobrar por un producto, ya con su descuento por porcentaje
 * aplicado (redondeado). Si no hay descuento, devuelve el precio normal.
 */
export function effectivePrice(p: {
  price: number | null;
  discount?: number | null;
}): number | null {
  if (p.price == null) return null;
  if (!p.discount || p.discount <= 0) return p.price;
  return Math.round(p.price * (1 - p.discount / 100));
}
