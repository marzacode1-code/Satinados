import { put } from "@vercel/blob";
import { isAdmin } from "@/lib/auth";

/**
 * POST /api/admin/upload
 * Sube la foto de un producto a Vercel Blob y devuelve su URL pública.
 * Protegido: requiere sesión de administrador.
 *
 * Form-data: campo "file" (imagen).
 */

export const runtime = "nodejs";

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export async function POST(req: Request) {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return Response.json(
      {
        error:
          "Falta configurar el almacenamiento de imágenes (Vercel Blob). Crea el store en Vercel.",
      },
      { status: 400 },
    );
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return Response.json({ error: "No se recibió ninguna imagen." }, { status: 400 });
  }
  if (!ALLOWED.includes(file.type)) {
    return Response.json(
      { error: "Formato no permitido. Usa JPG, PNG, WEBP o AVIF." },
      { status: 400 },
    );
  }
  if (file.size > MAX_BYTES) {
    return Response.json(
      { error: "La imagen supera el máximo de 5 MB." },
      { status: 400 },
    );
  }

  try {
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
    const key = `productos/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const blob = await put(key, file, {
      access: "public",
      contentType: file.type,
    });
    return Response.json({ ok: true, url: blob.url });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error al subir la imagen" },
      { status: 500 },
    );
  }
}
