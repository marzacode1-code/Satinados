import { NextResponse } from "next/server";
import {
  checkCredentials,
  createToken,
  SESSION_COOKIE,
  cookieOptions,
} from "@/lib/auth";

export async function POST(req: Request) {
  let body: { email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Datos inválidos" }, { status: 400 });
  }

  if (!checkCredentials(body.email ?? "", body.password ?? "")) {
    return NextResponse.json(
      { error: "Correo o contraseña incorrectos" },
      { status: 401 },
    );
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, createToken(), cookieOptions);
  return res;
}
