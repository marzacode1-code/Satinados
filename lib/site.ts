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
  location: "Valle del Cauca",
  // URL pública del sitio (para enlaces en correos, SEO y OpenGraph).
  baseUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.satinadoskushhouse.com",
};

/**
 * Datos legales del responsable del tratamiento de datos y del comercio.
 * El cliente SOLO debe llenar estos campos una vez y aplican a todas las
 * páginas legales (términos, política de datos y envíos).
 * Deja en "" los que no apliquen: no se mostrarán.
 */
export const LEGAL = {
  // Razón social o nombre del comerciante registrado. Si aún no hay una
  // sociedad, puede ir el nombre del comerciante persona natural.
  razonSocial: "Satinados Kush House",
  // NIT o cédula del responsable (ej. "900.123.456-7"). Vacío = no se muestra.
  nit: "",
  // Nombre del representante legal o responsable. Vacío = no se muestra.
  representante: "",
  // Ciudad y departamento de domicilio.
  ciudad: "Valle del Cauca, Colombia",
  // Dirección física de notificaciones (opcional). Vacío = no se muestra.
  direccion: "",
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
