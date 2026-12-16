/**
 * Autenticación del panel de administración.
 * Credenciales en variables de entorno (ADMIN_EMAIL / ADMIN_PASSWORD).
 * Sesión en una cookie httpOnly firmada con HMAC (ADMIN_SESSION_SECRET).
 */
import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "skh_admin";
const MAX_AGE = 60 * 60 * 8; // 8 horas

function secret() {
  return process.env.ADMIN_SESSION_SECRET || "insecure-dev-secret";
}

export function createToken() {
  const payload = `admin.${Date.now()}`;
  const sig = crypto.createHmac("sha256", secret()).update(payload).digest("hex");
  return `${Buffer.from(payload).toString("base64url")}.${sig}`;
}

export function verifyToken(token?: string): boolean {
  if (!token) return false;
  const [b64, sig] = token.split(".");
  if (!b64 || !sig) return false;
  const payload = Buffer.from(b64, "base64url").toString();
  const expected = crypto
    .createHmac("sha256", secret())
    .update(payload)
    .digest("hex");
  if (sig.length !== expected.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

export function checkCredentials(email: string, password: string): boolean {
  const E = process.env.ADMIN_EMAIL;
  const P = process.env.ADMIN_PASSWORD;
  return !!E && !!P && email.trim().toLowerCase() === E.toLowerCase() && password === P;
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return verifyToken(store.get(SESSION_COOKIE)?.value);
}

/** Úsalo en layouts/acciones del panel: redirige al login si no hay sesión válida. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: MAX_AGE,
  secure: process.env.NODE_ENV === "production",
};
