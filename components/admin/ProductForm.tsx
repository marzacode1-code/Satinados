import Link from "next/link";
import { saveProduct } from "@/app/admin/actions";
import { CATEGORIES } from "@/lib/products";
import { ImageUpload } from "./ImageUpload";

type ProductData = {
  id: number;
  slug: string;
  name: string;
  category: string;
  pillar: string;
  tagline: string;
  description: string;
  contains: string[];
  price: number | null;
  discount: number | null;
  stock: number | null;
  images: string[];
  featured: boolean;
  active: boolean;
};

// "Línea" del producto (se guarda en la columna pillar).
const LINEAS = ["Parafernalia", "CBD", "Accesorios"];

function Label({ children }: { children: React.ReactNode }) {
  return <span className="text-sm font-medium text-bosque/70">{children}</span>;
}

const inputCls =
  "mt-1.5 w-full rounded-xl border border-linea bg-white px-4 py-2.5 text-sm outline-none focus:border-salvia";

export function ProductForm({ product }: { product?: ProductData }) {
  const editing = !!product;

  return (
    <form action={saveProduct} className="max-w-2xl">
      {editing && <input type="hidden" name="id" value={product.id} />}

      <div className="grid gap-5">
        <div className="block">
          <Label>Imágenes del producto</Label>
          <div className="mt-2">
            <ImageUpload initial={product?.images ?? []} />
          </div>
        </div>

        <label className="block">
          <Label>Nombre</Label>
          <input name="name" required defaultValue={product?.name} className={inputCls} />
        </label>

        <label className="block">
          <Label>Slug (URL)</Label>
          <input
            name="slug"
            required
            defaultValue={product?.slug}
            placeholder="pipa-de-vidrio-clasica"
            className={inputCls}
          />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <Label>Categoría</Label>
            <select name="category" defaultValue={product?.category ?? CATEGORIES[0]} className={inputCls}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <Label>Línea</Label>
            <select name="pillar" defaultValue={product?.pillar ?? LINEAS[0]} className={inputCls}>
              {LINEAS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block">
          <Label>Frase corta (tagline)</Label>
          <input name="tagline" defaultValue={product?.tagline} className={inputCls} />
        </label>

        <label className="block">
          <Label>Descripción</Label>
          <textarea
            name="description"
            rows={4}
            defaultValue={product?.description}
            className={inputCls}
          />
        </label>

        <label className="block">
          <Label>Material / características (separados por coma)</Label>
          <input
            name="contains"
            defaultValue={product?.contains.join(", ")}
            placeholder="Vidrio borosilicato, 30 cm, Percolador"
            className={inputCls}
          />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <Label>Precio (COP, sin puntos)</Label>
            <input
              name="price"
              type="number"
              min="0"
              defaultValue={product?.price ?? ""}
              placeholder="45000"
              className={inputCls}
            />
          </label>
          <label className="block">
            <Label>Descuento (%) opcional</Label>
            <input
              name="discount"
              type="number"
              min="0"
              max="100"
              defaultValue={product?.discount ?? ""}
              className={inputCls}
            />
          </label>
        </div>

        <label className="block">
          <Label>Stock (unidades disponibles)</Label>
          <input
            name="stock"
            type="number"
            min="0"
            defaultValue={product?.stock ?? ""}
            placeholder="Déjalo vacío para no controlar inventario"
            className={inputCls}
          />
          <span className="mt-1 block text-xs text-bosque/45">
            En 0 se muestra “Agotado” y no se puede comprar. Vacío = sin control
            de inventario (venta ilimitada).
          </span>
        </label>

        <div className="flex flex-wrap gap-6 pt-1">
          <label className="flex items-center gap-2 text-sm text-bosque/80">
            <input type="checkbox" name="active" defaultChecked={product?.active ?? true} />
            Activo (visible en la tienda)
          </label>
          <label className="flex items-center gap-2 text-sm text-bosque/80">
            <input type="checkbox" name="featured" defaultChecked={product?.featured ?? false} />
            Destacado en inicio
          </label>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-4">
        <button className="rounded-full bg-bosque px-7 py-3 text-sm font-medium text-marfil hover:scale-[1.02]">
          {editing ? "Guardar cambios" : "Crear producto"}
        </button>
        <Link href="/admin/productos" className="text-sm text-bosque/60 hover:text-bosque">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
