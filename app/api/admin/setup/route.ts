import { sql } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { products as seedProducts } from "@/lib/products";
import { isAdmin } from "@/lib/auth";

/**
 * POST /api/admin/setup
 * Inicializa la base de datos: crea las tablas (si no existen) y carga el
 * catálogo inicial. Protegido: requiere sesión de administrador.
 * Es idempotente: se puede ejecutar varias veces sin duplicar nada.
 */

const DDL = `
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'order_status') THEN
    CREATE TYPE order_status AS ENUM ('PENDING','APPROVED','DECLINED','VOIDED','ERROR');
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS products (
  id serial PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  category text NOT NULL,
  pillar text NOT NULL,
  tagline text NOT NULL,
  description text NOT NULL,
  contains text[] NOT NULL DEFAULT '{}',
  price integer,
  discount integer,
  stock integer,
  featured boolean NOT NULL DEFAULT false,
  active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

-- Migraciones incrementales (idempotentes): columnas añadidas después.
ALTER TABLE products ADD COLUMN IF NOT EXISTS images text[] NOT NULL DEFAULT '{}';
ALTER TABLE products ADD COLUMN IF NOT EXISTS stock integer;

CREATE TABLE IF NOT EXISTS orders (
  id serial PRIMARY KEY,
  reference text NOT NULL UNIQUE,
  status order_status NOT NULL DEFAULT 'PENDING',
  customer_name text NOT NULL,
  customer_cedula text NOT NULL,
  customer_phone text NOT NULL,
  customer_email text NOT NULL,
  address text NOT NULL,
  city text NOT NULL,
  department text NOT NULL,
  carrier text,
  subtotal integer NOT NULL,
  total integer NOT NULL,
  coupon_code text,
  discount integer NOT NULL DEFAULT 0,
  wompi_tx_id text,
  payment_method text,
  fulfillment text NOT NULL DEFAULT 'preparando',
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id serial PRIMARY KEY,
  order_id integer NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_slug text NOT NULL,
  product_name text NOT NULL,
  unit_price integer NOT NULL,
  quantity integer NOT NULL
);

CREATE TABLE IF NOT EXISTS coupons (
  id serial PRIMARY KEY,
  code text NOT NULL UNIQUE,
  type text NOT NULL DEFAULT 'percent',
  value integer NOT NULL,
  active boolean NOT NULL DEFAULT true,
  expires_at timestamp,
  created_at timestamp NOT NULL DEFAULT now()
);

-- Para bases de datos ya creadas: columnas/estados añadidos después.
ALTER TABLE orders ADD COLUMN IF NOT EXISTS fulfillment text NOT NULL DEFAULT 'preparando';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS coupon_code text;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS discount integer NOT NULL DEFAULT 0;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS carrier text;
`;

export async function POST() {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  if (!process.env.DATABASE_URL) {
    return Response.json(
      { error: "Falta configurar DATABASE_URL" },
      { status: 400 },
    );
  }

  try {
    // 1. Crear tablas
    await db.execute(sql.raw(DDL));

    // 2. Cargar productos (sin duplicar)
    for (const p of seedProducts) {
      await db
        .insert(products)
        .values({
          slug: p.slug,
          name: p.name,
          category: p.category,
          pillar: p.pillar,
          tagline: p.tagline,
          description: p.description,
          contains: p.contains,
          price: p.price,
          featured: p.featured ?? false,
          sortOrder: p.id,
          active: true,
        })
        .onConflictDoNothing({ target: products.slug });
    }

    const count = (await db.select({ id: products.id }).from(products)).length;
    return Response.json({ ok: true, products: count });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error al inicializar" },
      { status: 500 },
    );
  }
}
