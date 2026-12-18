/**
 * Configuración central del sitio.
 * El cliente puede cambiar aquí el WhatsApp, las redes y el correo
 * sin tocar el resto del código. (Valores provisionales.)
 */

export const SITE = {
  name: "Satinados Kush House",
  // Número en formato internacional sin "+" ni espacios (Colombia: 57...)
  whatsappNumber: "573235147505",
  instagram: "https://www.instagram.com/skh.oficialhouse/",
  facebook: "",
  pqrsEmail: "satinadoskushhouse@gmail.com",
  location: "Buga, Valle del Cauca",
  // URL pública del sitio (para enlaces en correos, SEO y OpenGraph).
  baseUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.satinadoskushhouse.com",
};

/** Enlace a la página de seguimiento de un pedido por su referencia. */
export function trackUrl(reference: string) {
  return `${SITE.baseUrl}/pedido/${encodeURIComponent(reference)}`;
}

/** Construye un enlace de WhatsApp con un mensaje opcional pre-escrito. */
export function waLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
