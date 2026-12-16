import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";

export const orderStatus = pgEnum("order_status", [
  "PENDING",
  "APPROVED",
  "DECLINED",
  "VOIDED",
  "ERROR",
]);

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  pillar: text("pillar").notNull(), // "línea" del producto (Parafernalia / CBD / Accesorios)
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  images: text("images").array().notNull().default([]), // 1–3 fotos (Vercel Blob); vacío = placeholder
  contains: text("contains").array().notNull().default([]), // material / características
  price: integer("price"), // COP (pesos enteros); null = por definir
  discount: integer("discount"), // % opcional
  stock: integer("stock"), // null = sin control de inventario; 0 = agotado
  featured: boolean("featured").notNull().default(false),
  active: boolean("active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  reference: text("reference").notNull().unique(),
  status: orderStatus("status").notNull().default("PENDING"),
  customerName: text("customer_name").notNull(),
  customerCedula: text("customer_cedula").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerEmail: text("customer_email").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  department: text("department").notNull(),
  // Transportadora elegida por el cliente (Coordinadora | Interrapidísimo | Servientrega)
  carrier: text("carrier"),
  subtotal: integer("subtotal").notNull(),
  total: integer("total").notNull(),
  couponCode: text("coupon_code"), // cupón aplicado (si hubo)
  discount: integer("discount").notNull().default(0), // descuento en COP
  wompiTxId: text("wompi_tx_id"),
  paymentMethod: text("payment_method"),
  // Estado de ENVÍO que gestiona la administración (distinto del estado de pago):
  // preparando | enviado | entregado | cancelado
  fulfillment: text("fulfillment").notNull().default("preparando"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const coupons = pgTable("coupons", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(), // se guarda en MAYÚSCULAS
  type: text("type").notNull().default("percent"), // percent | fixed
  value: integer("value").notNull(), // % (1-100) o monto en COP
  active: boolean("active").notNull().default(true),
  expiresAt: timestamp("expires_at"), // null = sin vencimiento
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productSlug: text("product_slug").notNull(),
  productName: text("product_name").notNull(),
  unitPrice: integer("unit_price").notNull(),
  quantity: integer("quantity").notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type Coupon = typeof coupons.$inferSelect;
