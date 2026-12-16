/**
 * Siembra el catálogo estático en la base de datos.
 * Idempotente: si un producto ya existe (por slug), no lo sobrescribe
 * (para no pisar cambios hechos desde el panel).
 *
 * Ejecutar: npm run db:seed
 */
import "dotenv/config";
import { db } from "./index";
import { products as productsTable } from "./schema";
import { products as seedProducts } from "../lib/products";

async function main() {
  console.log(`Sembrando ${seedProducts.length} productos…`);
  for (const p of seedProducts) {
    await db
      .insert(productsTable)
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
      .onConflictDoNothing({ target: productsTable.slug });
  }
  console.log("✓ Listo.");
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
