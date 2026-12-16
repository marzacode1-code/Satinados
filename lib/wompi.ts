/**
 * Lógica de Wompi (lado servidor).
 * Las llaves viven en variables de entorno, NUNCA en el código ni en el repo.
 * Mientras no estén configuradas, el sitio usa el flujo de WhatsApp.
 */
import crypto from "node:crypto";

export function wompiConfig() {
  const publicKey = process.env.WOMPI_PUBLIC_KEY ?? "";
  const integritySecret = process.env.WOMPI_INTEGRITY_SECRET ?? "";
  const eventsSecret = process.env.WOMPI_EVENTS_SECRET ?? "";

  const configured = publicKey.startsWith("pub_") && integritySecret.length > 0;
  const sandbox = publicKey.startsWith("pub_test_");
  const apiBase = sandbox
    ? "https://sandbox.wompi.co/v1"
    : "https://production.wompi.co/v1";

  return {
    publicKey,
    integritySecret,
    eventsSecret,
    configured,
    sandbox,
    apiBase,
    checkoutUrl: "https://checkout.wompi.co/p/",
  };
}

export function generateReference() {
  return `SKH-${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
}

/** Firma de integridad: SHA256(reference + amountInCents + currency + secret). */
export function integritySignature(
  reference: string,
  amountInCents: number,
  currency: string,
  secret: string,
) {
  return crypto
    .createHash("sha256")
    .update(`${reference}${amountInCents}${currency}${secret}`)
    .digest("hex");
}

/**
 * Valida el checksum de un evento (webhook) de Wompi.
 * El webhook es la fuente de verdad; nunca confiar solo en el redirect.
 */
export function verifyEventChecksum(event: unknown, secret: string): boolean {
  try {
    const e = event as {
      signature?: { checksum?: string; properties?: string[] };
      timestamp?: number | string;
      data?: Record<string, unknown>;
    };
    const props = e.signature?.properties ?? [];
    const checksum = e.signature?.checksum ?? "";
    if (!secret || !checksum || props.length === 0) return false;

    let concat = "";
    for (const path of props) {
      const value = path
        .split(".")
        .reduce<unknown>(
          (obj, key) =>
            obj && typeof obj === "object"
              ? (obj as Record<string, unknown>)[key]
              : undefined,
          e.data,
        );
      concat += String(value);
    }
    concat += String(e.timestamp ?? "") + secret;

    const computed = crypto
      .createHash("sha256")
      .update(concat)
      .digest("hex")
      .toUpperCase();
    return computed === String(checksum).toUpperCase();
  } catch {
    return false;
  }
}
