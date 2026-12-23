/**
 * Capa de acceso a datos (solo servidor).
 *
 * Funciona CON o SIN base de datos:
 * - Si hay DATABASE_URL, lee/escribe en la base de datos.
 * - Si no (o si la BD falla), la tienda usa el catálogo estático del código
 *   como respaldo, para que la web siga funcionando (preview sin BD).
 */
import "server-only";
import { db } from "@/db";
import { products, orders, orderItems, coupons } from "@/db/schema";
import { and, asc, desc, eq, inArray, like, sql } from "drizzle-orm";
import type { Product, Pillar } from "@/lib/products";
import {
  products as staticProducts,
  featuredProducts as staticFeatured,
  getProduct as getStaticProduct,
  effectivePrice,
} from "@/lib/products";

type Row = typeof products.$inferSelect;

/** ¿Hay base de datos configurada? */
function dbOn() {
  return !!process.env.DATABASE_URL;
}

/** Convierte una fila de la BD al tipo que usa la UI. */
function toUi(row: Row): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    pillar: row.pillar as Pillar,
    tagline: row.tagline,
    description: row.description,
    contains: row.contains,
    price: row.price,
    discount: row.discount,
    images: row.images ?? [],
    stock: row.stock,
    featured: row.featured,
  };
}

// ---------- Tienda (con respaldo estático) ----------

export async function getActiveProducts(): Promise<Product[]> {
  if (!dbOn()) return staticProducts;
  try {
    const rows = await db
      .select()
      .from(products)
      .where(eq(products.active, true))
      .orderBy(asc(products.sortOrder), asc(products.id));
    return rows.map(toUi);
  } catch {
    return staticProducts;
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  if (!dbOn()) return staticFeatured;
  try {
    const rows = await db
      .select()
      .from(products)
      .where(and(eq(products.active, true), eq(products.featured, true)))
      .orderBy(asc(products.sortOrder), asc(products.id));
    return rows.map(toUi);
  } catch {
    return staticFeatured;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!dbOn()) return getStaticProduct(slug) ?? null;
  try {
    const rows = await db
      .select()
      .from(products)
      .where(eq(products.slug, slug))
      .limit(1);
    return rows[0] ? toUi(rows[0]) : null;
  } catch {
    return getStaticProduct(slug) ?? null;
  }
}

export async function getRelated(
  category: string,
  excludeSlug: string,
  limit = 4,
): Promise<Product[]> {
  const fromStatic = () =>
    staticProducts
      .filter((p) => p.category === category && p.slug !== excludeSlug)
      .slice(0, limit);
  if (!dbOn()) return fromStatic();
  try {
    const rows = await db
      .select()
      .from(products)
      .where(and(eq(products.active, true), eq(products.category, category)))
      .orderBy(asc(products.sortOrder), asc(products.id));
    return rows
      .filter((r) => r.slug !== excludeSlug)
      .slice(0, limit)
      .map(toUi);
  } catch {
    return fromStatic();
  }
}

export async function getActiveSlugs(): Promise<string[]> {
  if (!dbOn()) return staticProducts.map((p) => p.slug);
  try {
    const rows = await db
      .select({ slug: products.slug })
      .from(products)
      .where(eq(products.active, true));
    return rows.map((r) => r.slug);
  } catch {
    return staticProducts.map((p) => p.slug);
  }
}

/**
 * Arma las líneas del pedido con nombre y precio REALES (BD o catálogo estático)
 * y calcula el total en centavos (evita manipulación del cliente).
 */
export async function buildOrderLines(
  items: { slug: string; quantity: number }[],
) {
  type Line = {
    productSlug: string;
    productName: string;
    unitPrice: number;
    quantity: number;
  };
  const build = (
    lookup: (
      slug: string,
    ) => { name: string; price: number | null; discount?: number | null } | undefined,
  ) => {
    const lines: Line[] = [];
    let totalCents = 0;
    for (const it of items) {
      const info = lookup(it.slug);
      if (!info || info.price == null) continue;
      // Precio unitario YA con el descuento por producto aplicado.
      const unit = effectivePrice(info) ?? info.price;
      const q = Math.max(1, Math.min(99, Math.floor(it.quantity || 0)));
      lines.push({
        productSlug: it.slug,
        productName: info.name,
        unitPrice: unit,
        quantity: q,
      });
      totalCents += unit * 100 * q;
    }
    return { lines, totalCents };
  };

  const fromStatic = () =>
    build((slug) => {
      const p = getStaticProduct(slug);
      return p ? { name: p.name, price: p.price, discount: p.discount } : undefined;
    });

  if (items.length === 0) return { lines: [] as Line[], totalCents: 0 };
  if (!dbOn()) return fromStatic();

  try {
    const rows = await db
      .select({
        slug: products.slug,
        name: products.name,
        price: products.price,
        discount: products.discount,
      })
      .from(products)
      .where(
        and(
          eq(products.active, true),
          inArray(products.slug, items.map((i) => i.slug)),
        ),
      );
    const map = new Map(rows.map((r) => [r.slug, r]));
    return build((slug) => map.get(slug));
  } catch {
    return fromStatic();
  }
}

// ---------- Admin (requiere base de datos) ----------

export async function getAllProductsAdmin() {
  try {
    return await db.select().from(products).orderBy(asc(products.sortOrder), asc(products.id));
  } catch {
    return [] as Row[];
  }
}

export async function getProductById(id: number) {
  const [p] = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return p ?? null;
}

export async function getDashboardStats() {
  try {
    const prods = await db.select({ active: products.active }).from(products);
    const ords = await db
      .select({ status: orders.status, total: orders.total })
      .from(orders);
    const approved = ords.filter((o) => o.status === "APPROVED");
    return {
      totalProducts: prods.length,
      activeProducts: prods.filter((p) => p.active).length,
      totalOrders: ords.length,
      approvedOrders: approved.length,
      revenue: approved.reduce((s, o) => s + o.total, 0),
      dbReady: true,
    };
  } catch {
    return {
      totalProducts: 0,
      activeProducts: 0,
      totalOrders: 0,
      approvedOrders: 0,
      revenue: 0,
      dbReady: false,
    };
  }
}

// ---------- Pedidos ----------

export type OrderInput = {
  reference: string;
  customerName: string;
  customerCedula: string;
  customerPhone: string;
  customerEmail: string;
  address: string;
  city: string;
  department: string;
  carrier?: string | null;
  subtotal: number;
  total: number;
  couponCode?: string | null;
  discount?: number;
  items: {
    productSlug: string;
    productName: string;
    unitPrice: number;
    quantity: number;
  }[];
};

export async function createOrder(input: OrderInput) {
  const [order] = await db
    .insert(orders)
    .values({
      reference: input.reference,
      customerName: input.customerName,
      customerCedula: input.customerCedula,
      customerPhone: input.customerPhone,
      customerEmail: input.customerEmail,
      address: input.address,
      city: input.city,
      department: input.department,
      carrier: input.carrier ?? null,
      subtotal: input.subtotal,
      total: input.total,
      couponCode: input.couponCode ?? null,
      discount: input.discount ?? 0,
    })
    .returning();
  if (input.items.length > 0) {
    await db
      .insert(orderItems)
      .values(input.items.map((i) => ({ ...i, orderId: order.id })));
  }
  return order;
}

export async function getRecentOrders(limit = 50) {
  return db.select().from(orders).orderBy(desc(orders.createdAt)).limit(limit);
}

export async function getOrderWithItems(id: number) {
  const [order] = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  if (!order) return null;
  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, id));
  return { order, items };
}

export async function updateOrderByReference(
  reference: string,
  status: "PENDING" | "APPROVED" | "DECLINED" | "VOIDED" | "ERROR",
  wompiTxId?: string,
  paymentMethod?: string,
) {
  await db
    .update(orders)
    .set({ status, wompiTxId, paymentMethod })
    .where(eq(orders.reference, reference));
}

// ---------- Ventas / pedidos (panel) ----------

export type OrderWithItems = {
  order: typeof orders.$inferSelect;
  items: (typeof orderItems.$inferSelect)[];
};

/** Lista de pedidos (más recientes primero) con sus líneas, para el panel y el Excel. */
export async function getOrdersWithItems(limit = 200): Promise<OrderWithItems[]> {
  try {
    const ords = await db
      .select()
      .from(orders)
      .orderBy(desc(orders.createdAt))
      .limit(limit);
    if (ords.length === 0) return [];
    const ids = ords.map((o) => o.id);
    const its = await db
      .select()
      .from(orderItems)
      .where(inArray(orderItems.orderId, ids));
    const byOrder = new Map<number, (typeof orderItems.$inferSelect)[]>();
    for (const it of its) {
      const arr = byOrder.get(it.orderId) ?? [];
      arr.push(it);
      byOrder.set(it.orderId, arr);
    }
    return ords.map((o) => ({ order: o, items: byOrder.get(o.id) ?? [] }));
  } catch {
    return [];
  }
}

/** Un pedido con sus líneas, buscado por referencia (para los emails del webhook). */
export async function getOrderByReference(
  reference: string,
): Promise<OrderWithItems | null> {
  const [order] = await db
    .select()
    .from(orders)
    .where(eq(orders.reference, reference))
    .limit(1);
  if (!order) return null;
  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, order.id));
  return { order, items };
}

/** Pedidos ficticios para probar el panel (referencia con prefijo TEST-). */
export async function seedTestOrders() {
  const now = Date.now();
  const samples = [
    {
      ref: "TEST-0001",
      status: "APPROVED" as const,
      name: "María Fernanda Gómez",
      cedula: "1144123456",
      phone: "3155551234",
      email: "maria.gomez@example.com",
      address: "Cra 23 #45-18, Barrio El Prado",
      city: "Cali",
      department: "Valle del Cauca",
      carrier: "Coordinadora",
      daysAgo: 0,
      lines: [
        { slug: "grinder-metalico-4-piezas", name: "Grinder Metálico 4 Piezas", price: 45000, qty: 2 },
        { slug: "papel-rolling-king-size", name: "Papel Rolling King Size", price: 8000, qty: 3 },
      ],
    },
    {
      ref: "TEST-0002",
      status: "APPROVED" as const,
      name: "Andrés Felipe Ramírez",
      cedula: "1130998877",
      phone: "3209876543",
      email: "andres.ramirez@example.com",
      address: "Calle 9 Norte #12-50, Apto 302",
      city: "Medellín",
      department: "Antioquia",
      carrier: "Servientrega",
      daysAgo: 1,
      lines: [
        { slug: "bong-vidrio-30cm", name: "Bong de Vidrio 30 cm", price: 120000, qty: 1 },
      ],
    },
    {
      ref: "TEST-0003",
      status: "PENDING" as const,
      name: "Laura Valentina Ríos",
      cedula: "1088776655",
      phone: "3011239988",
      email: "laura.rios@example.com",
      address: "Av 6 #28-14",
      city: "Bogotá",
      department: "Cundinamarca",
      carrier: "Interrapidísimo",
      daysAgo: 2,
      lines: [
        { slug: "pipa-vidrio-clasica", name: "Pipa de Vidrio Clásica", price: 35000, qty: 2 },
        { slug: "aceite-cbd-full-spectrum", name: "Aceite CBD Full Spectrum 30 ml", price: 90000, qty: 1 },
      ],
    },
  ];

  let created = 0;
  for (const s of samples) {
    const total = s.lines.reduce((sum, l) => sum + l.price * l.qty, 0);
    const createdAt = new Date(now - s.daysAgo * 86400000 - 3600000);
    try {
      const [ord] = await db
        .insert(orders)
        .values({
          reference: s.ref,
          status: s.status,
          customerName: s.name,
          customerCedula: s.cedula,
          customerPhone: s.phone,
          customerEmail: s.email,
          address: s.address,
          city: s.city,
          department: s.department,
          carrier: s.carrier,
          subtotal: total,
          total,
          paymentMethod: s.status === "APPROVED" ? "CARD" : null,
          createdAt,
        })
        .onConflictDoNothing({ target: orders.reference })
        .returning();
      if (ord) {
        await db.insert(orderItems).values(
          s.lines.map((l) => ({
            orderId: ord.id,
            productSlug: l.slug,
            productName: l.name,
            unitPrice: l.price,
            quantity: l.qty,
          })),
        );
        created++;
      }
    } catch (e) {
      console.error("seedTestOrders:", e);
    }
  }
  return created;
}

/** Borra los pedidos de prueba (referencia TEST-%) y sus líneas. */
export async function clearTestOrders() {
  const rows = await db
    .select({ id: orders.id })
    .from(orders)
    .where(like(orders.reference, "TEST-%"));
  const ids = rows.map((r) => r.id);
  if (ids.length === 0) return 0;
  await db.delete(orderItems).where(inArray(orderItems.orderId, ids));
  await db.delete(orders).where(inArray(orders.id, ids));
  return ids.length;
}

// ---------- Cupones ----------

export type CouponCheck =
  | { valid: true; code: string; type: "percent" | "fixed"; value: number; discount: number }
  | { valid: false; reason: string };

/** Normaliza el código: sin espacios y en MAYÚSCULAS. */
export function normalizeCode(code: string) {
  return code.trim().toUpperCase().replace(/\s+/g, "");
}

/** Lista de cupones para el panel (más recientes primero). */
export async function getCoupons() {
  try {
    return await db.select().from(coupons).orderBy(desc(coupons.createdAt));
  } catch {
    return [];
  }
}

/**
 * Valida un cupón contra un subtotal (en COP) y calcula el descuento.
 * No confía en el cliente: SIEMPRE se vuelve a validar en el servidor.
 */
export async function validateCoupon(
  rawCode: string,
  subtotalPesos: number,
): Promise<CouponCheck> {
  const code = normalizeCode(rawCode);
  if (!code) return { valid: false, reason: "Ingresa un código." };
  if (!dbOn()) return { valid: false, reason: "Cupones no disponibles." };

  let row;
  try {
    [row] = await db.select().from(coupons).where(eq(coupons.code, code)).limit(1);
  } catch {
    return { valid: false, reason: "No se pudo validar el cupón." };
  }

  if (!row) return { valid: false, reason: "Ese código no existe." };
  if (!row.active) return { valid: false, reason: "Este cupón está desactivado." };
  if (row.expiresAt && new Date(row.expiresAt).getTime() < Date.now()) {
    return { valid: false, reason: "Este cupón ya venció." };
  }

  const type = row.type === "fixed" ? "fixed" : "percent";
  let discount =
    type === "percent"
      ? Math.round((subtotalPesos * row.value) / 100)
      : row.value;
  // El descuento nunca supera el subtotal.
  discount = Math.max(0, Math.min(discount, subtotalPesos));

  return { valid: true, code, type, value: row.value, discount };
}

// ---------- Stock ----------

/**
 * Descuenta inventario de los productos de un pedido (solo los que tienen
 * control de stock, es decir stock IS NOT NULL). Nunca baja de 0.
 */
export async function decrementStock(
  items: { productSlug: string; quantity: number }[],
) {
  for (const it of items) {
    const q = Math.max(0, Math.floor(it.quantity || 0));
    if (q === 0) continue;
    try {
      await db
        .update(products)
        .set({ stock: sql`GREATEST(${products.stock} - ${q}, 0)` })
        .where(and(eq(products.slug, it.productSlug), sql`${products.stock} IS NOT NULL`));
    } catch (e) {
      console.error("[decrementStock] error con", it.productSlug, e);
    }
  }
}

/** Mapa slug→stock para los productos indicados (null = sin control). */
export async function getStockMap(slugs: string[]) {
  const map = new Map<string, number | null>();
  if (slugs.length === 0 || !dbOn()) return map;
  try {
    const rows = await db
      .select({ slug: products.slug, stock: products.stock })
      .from(products)
      .where(inArray(products.slug, slugs));
    for (const r of rows) map.set(r.slug, r.stock);
  } catch {
    /* sin stock disponible */
  }
  return map;
}
