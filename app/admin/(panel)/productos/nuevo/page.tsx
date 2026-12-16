import { ProductForm } from "@/components/admin/ProductForm";

export default function NuevoProducto() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-bosque">
        Nuevo producto
      </h1>
      <p className="mt-1 mb-8 text-bosque/55">
        Completa los datos. Puedes dejar el precio vacío si aún está por definir.
      </p>
      <ProductForm />
    </div>
  );
}
