import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Dominio definitivo de la tienda.
const CANONICAL_HOST = "satinados.com";

/**
 * Redirige el tráfico que llega por el dominio por defecto de Vercel
 * (satinados.vercel.app y sus alias *.vercel.app) hacia el dominio
 * definitivo satinados.com, conservando la ruta y los parámetros.
 * Así el dominio de Vercel no queda "suelto" y todo apunta a la marca.
 */
export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";

  if (host.endsWith(".vercel.app")) {
    const url = new URL(req.nextUrl.pathname + req.nextUrl.search, `https://${CANONICAL_HOST}`);
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

// Aplica a todo menos a los assets internos de Next y archivos estáticos.
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
