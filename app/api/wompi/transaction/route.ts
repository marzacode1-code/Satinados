import { wompiConfig } from "@/lib/wompi";

/**
 * GET /api/wompi/transaction?id=<transactionId>
 * Consulta el estado real de la transacción en Wompi (verificación del lado servidor).
 */
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Falta id" }, { status: 400 });

  const cfg = wompiConfig();
  if (!cfg.configured) {
    return Response.json({ status: "NOT_CONFIGURED" });
  }

  try {
    const res = await fetch(`${cfg.apiBase}/transactions/${id}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    const json = await res.json();
    const t = json?.data;
    return Response.json({
      status: t?.status ?? "UNKNOWN",
      reference: t?.reference ?? null,
      amountInCents: t?.amount_in_cents ?? null,
      paymentMethod: t?.payment_method_type ?? null,
    });
  } catch {
    return Response.json({ status: "ERROR" }, { status: 502 });
  }
}
