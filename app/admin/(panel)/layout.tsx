import Link from "next/link";
import Image from "next/image";
import { requireAdmin } from "@/lib/auth";

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-marfil">
      <header className="border-b border-linea bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-8">
            <Link href="/admin">
              <Image
                src="/brand/wordmark.png"
                alt="Satinados Kush House"
                width={1179}
                height={418}
                className="h-8 w-auto"
              />
            </Link>
            <nav className="hidden gap-6 sm:flex">
              <Link href="/admin" className="text-sm font-medium text-bosque/70 hover:text-bosque">
                Resumen
              </Link>
              <Link href="/admin/productos" className="text-sm font-medium text-bosque/70 hover:text-bosque">
                Productos
              </Link>
              <Link href="/admin/ventas" className="text-sm font-medium text-bosque/70 hover:text-bosque">
                Ventas
              </Link>
              <Link href="/admin/cupones" className="text-sm font-medium text-bosque/70 hover:text-bosque">
                Cupones
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-bosque/50 hover:text-bosque" target="_blank">
              Ver tienda ↗
            </Link>
            <form action="/api/admin/logout" method="post">
              <button className="rounded-full border border-linea px-4 py-2 text-sm text-bosque/70 hover:border-bosque/40 hover:text-bosque">
                Salir
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">{children}</main>
    </div>
  );
}
