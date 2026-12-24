"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/db";
import { orders, products, coupons } from "@/db/schema";
import { getOrderWithItems, normalizeCode } from "@/lib/queries";
import { sendShippedEmail } from "@/lib/email";

function str(fd: FormData, key: string) {
  return String(fd.get(key) ?? "").trim();
}

/**
 * Convierte un texto en un slug seguro para URL: minúsculas, sin acentos ni
 * espacios ni símbolos (se reemplazan por guiones). Evita que un slug con
 * espacios/acentos (p. ej. "terpeno limoneno") rompa la página del producto.
 */
function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Lee el arreglo de URLs de imágenes (JSON), se queda con máximo 3 válidas. */
function parseImages(raw: string): string[] {
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr
      .filter(
        (u): u is string =>
          typeof u === "string" &&
          (u.startsWith("http") || u.startsWith("/")),
      )
      .slice(0, 3);
  } catch {
    return [];
  }
}

function parseProduct(fd: FormData) {
  const priceRaw = str(fd, "price");
  const discountRaw = str(fd, "discount");
  const stockRaw = str(fd, "stock");
  return {
    slug: slugify(str(fd, "slug") || str(fd, "name")),
    name: str(fd, "name"),
    category: str(fd, "category"),
    pillar: str(fd, "pillar"),
    tagline: str(fd, "tagline"),
    description: str(fd, "description"),
    images: parseImages(str(fd, "images")),
    contains: str(fd, "contains")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    price: priceRaw === "" ? null : Math.max(0, Math.round(Number(priceRaw))),
    discount:
      discountRaw === ""
        ? null
        : Math.max(0, Math.min(100, Math.round(Number(discountRaw)))),
    stock: stockRaw === "" ? null : Math.max(0, Math.round(Number(stockRaw))),
    featured: fd.get("featured") === "on",
    active: fd.get("active") === "on",
  };
}

function revalidateAll() {
  revalidatePath("/admin/productos");
  revalidatePath("/productos");
  revalidatePath("/");
}

/**
 * Devuelve un slug único. Si el slug base ya lo usa OTRO producto, le agrega
 * un número al final (-2, -3, ...). `excludeId` evita chocar consigo mismo al
 * editar.
 */
async function uniqueSlug(base: string, excludeId?: number): Promise<string> {
  const root = base || "producto";
  let slug = root;
  let n = 1;
  for (let i = 0; i < 50; i++) {
    const clash = await db
      .select({ id: products.id })
      .from(products)
      .where(
        excludeId
          ? and(eq(products.slug, slug), ne(products.id, excludeId))
          : eq(products.slug, slug),
      )
      .limit(1);
    if (clash.length === 0) return slug;
    n += 1;
    slug = `${root}-${n}`;
  }
  return `${root}-${Date.now()}`;
}

export async function saveProduct(fd: FormData) {
  await requireAdmin();
  const idRaw = str(fd, "id");
  const data = parseProduct(fd);
  // El slug se genera del nombre si viene vacío; solo el nombre es obligatorio.
  if (!data.name) return;
  data.slug = await uniqueSlug(data.slug, idRaw ? Number(idRaw) : undefined);

  if (idRaw) {
    await db
      .update(products)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(products.id, Number(idRaw)));
  } else {
    await db.insert(products).values({ ...data, sortOrder: 999 });
  }
  revalidateAll();
  redirect("/admin/productos");
}

export async function deleteProduct(fd: FormData) {
  await requireAdmin();
  const id = Number(str(fd, "id"));
  if (id) await db.delete(products).where(eq(products.id, id));
  revalidateAll();
  redirect("/admin/productos");
}

/** Estados de ENVÍO válidos (los gestiona la administración). */
const FULFILLMENT_STATES = [
  "preparando",
  "enviado",
  "entregado",
  "cancelado",
] as const;
type Fulfillment = (typeof FULFILLMENT_STATES)[number];

/**
 * Cambia el estado de envío de un pedido desde el panel.
 * Si pasa a "enviado", dispara el correo de aviso al cliente (si hay llave).
 */
export async function setFulfillment(orderId: number, value: string) {
  await requireAdmin();
  if (!orderId || !FULFILLMENT_STATES.includes(value as Fulfillment)) return;

  await db
    .update(orders)
    .set({ fulfillment: value })
    .where(eq(orders.id, orderId));

  if (value === "enviado") {
    try {
      const data = await getOrderWithItems(orderId);
      if (data) await sendShippedEmail(data);
    } catch (e) {
      console.error("[setFulfillment] no se pudo enviar el aviso:", e);
    }
  }

  revalidatePath("/admin/ventas");
}

export async function toggleFlag(fd: FormData) {
  await requireAdmin();
  const id = Number(str(fd, "id"));
  const field = str(fd, "field");
  const value = str(fd, "value") === "true";
  if (!id) return;
  if (field === "active") {
    await db
      .update(products)
      .set({ active: value, updatedAt: new Date() })
      .where(eq(products.id, id));
  } else if (field === "featured") {
    await db
      .update(products)
      .set({ featured: value, updatedAt: new Date() })
      .where(eq(products.id, id));
  }
  revalidateAll();
}

// ---------- Cupones ----------

export async function createCoupon(fd: FormData) {
  await requireAdmin();
  const code = normalizeCode(str(fd, "code"));
  const type = str(fd, "type") === "fixed" ? "fixed" : "percent";
  const valueRaw = Math.round(Number(str(fd, "value")));
  const expiresRaw = str(fd, "expiresAt");

  if (!code) return;
  // percent: 1-100 · fixed: monto en COP > 0
  const value =
    type === "percent"
      ? Math.max(1, Math.min(100, valueRaw || 0))
      : Math.max(1, valueRaw || 0);
  if (!value) return;

  const expiresAt = expiresRaw ? new Date(expiresRaw + "T23:59:59") : null;

  await db
    .insert(coupons)
    .values({ code, type, value, active: true, expiresAt })
    .onConflictDoNothing({ target: coupons.code });

  revalidatePath("/admin/cupones");
  redirect("/admin/cupones");
}

export async function toggleCoupon(fd: FormData) {
  await requireAdmin();
  const id = Number(str(fd, "id"));
  const value = str(fd, "value") === "true";
  if (!id) return;
  await db.update(coupons).set({ active: value }).where(eq(coupons.id, id));
  revalidatePath("/admin/cupones");
}

export async function deleteCoupon(fd: FormData) {
  await requireAdmin();
  const id = Number(str(fd, "id"));
  if (id) await db.delete(coupons).where(eq(coupons.id, id));
  revalidatePath("/admin/cupones");
  redirect("/admin/cupones");
}
