"use client";

import { useRef, useState } from "react";

/**
 * Galería de 1 a 3 imágenes por producto.
 * Sube cada archivo a /api/admin/upload (Vercel Blob) y guarda las URLs
 * en un input oculto (name="images", JSON) que viaja con el formulario.
 */
export function ImageUpload({ initial = [] }: { initial?: string[] }) {
  const [urls, setUrls] = useState<string[]>(initial.slice(0, 3));
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const canAdd = urls.length < 3 && !uploading;

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setError("");
    setUploading(true);

    const next = [...urls];
    for (const file of files) {
      if (next.length >= 3) break;
      try {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Error al subir");
        next.push(data.url as string);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al subir la imagen");
        break;
      }
    }
    setUrls(next);
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  function remove(url: string) {
    setUrls((prev) => prev.filter((u) => u !== url));
  }

  function move(url: string, dir: -1 | 1) {
    setUrls((prev) => {
      const i = prev.indexOf(url);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= prev.length) return prev;
      const copy = [...prev];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });
  }

  return (
    <div>
      <input type="hidden" name="images" value={JSON.stringify(urls)} />

      <div className="grid grid-cols-3 gap-3">
        {urls.map((url, i) => (
          <div
            key={url}
            className="group relative aspect-square overflow-hidden rounded-xl border border-linea bg-bruma"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt={`Imagen ${i + 1}`} className="h-full w-full object-cover" />
            {i === 0 && (
              <span className="absolute left-1.5 top-1.5 rounded-full bg-bosque/85 px-2 py-0.5 text-[10px] font-medium text-marfil">
                Principal
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-gradient-to-t from-black/55 to-transparent p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => move(url, -1)}
                  disabled={i === 0}
                  className="rounded bg-white/85 px-1.5 text-xs text-bosque disabled:opacity-30"
                  title="Mover a la izquierda"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => move(url, 1)}
                  disabled={i === urls.length - 1}
                  className="rounded bg-white/85 px-1.5 text-xs text-bosque disabled:opacity-30"
                  title="Mover a la derecha"
                >
                  →
                </button>
              </div>
              <button
                type="button"
                onClick={() => remove(url)}
                className="rounded bg-white/85 px-2 text-xs font-medium text-red-700"
              >
                Quitar
              </button>
            </div>
          </div>
        ))}

        {canAdd && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-linea bg-white text-bosque/50 transition-colors hover:border-salvia hover:text-salvia"
          >
            <span className="text-2xl leading-none">+</span>
            <span className="text-xs">Agregar</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        multiple
        onChange={onPick}
        className="hidden"
      />

      <p className="mt-2 text-xs text-bosque/50">
        {uploading
          ? "Subiendo imagen…"
          : `De 1 a 3 imágenes (JPG, PNG o WEBP, máx. 5 MB). La primera es la principal. ${urls.length}/3`}
      </p>
      {error && <p className="mt-1 text-xs text-red-700">⚠ {error}</p>}
    </div>
  );
}
