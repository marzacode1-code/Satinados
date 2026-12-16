"use client";

import { deleteProduct } from "@/app/admin/actions";

/**
 * Botón de eliminar producto con confirmación.
 * Evita borrados accidentales: pide confirmar antes de ejecutar la acción.
 */
export function DeleteProductButton({
  id,
  name,
}: {
  id: number;
  name: string;
}) {
  return (
    <form
      action={deleteProduct}
      onSubmit={(e) => {
        if (
          !window.confirm(
            `¿Eliminar "${name}"? Esta acción no se puede deshacer.`,
          )
        ) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button className="text-bosque/40 hover:text-red-600">Eliminar</button>
    </form>
  );
}
