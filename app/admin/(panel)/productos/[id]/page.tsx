import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { getProductById } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function EditarProducto({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProductById(Number(params.id));
  if (!product) notFound();

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-bosque">
        Editar producto
      </h1>
      <p className="mt-1 mb-8 text-bosque/55">{product.name}</p>
      <ProductForm product={product} />
    </div>
  );
}
