import type { Metadata } from "next";
import { SITE, waLink } from "@/lib/site";
import { InstagramIcon, WhatsappIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbenos por WhatsApp o Instagram. Satinados Kush House — envíos a toda Colombia.",
};

export default function ContactoPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-8">
      <p className="font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-600">
        Contacto
      </p>
      <h1 className="mt-3 font-display text-5xl tracking-wide text-ink md:text-6xl">
        HABLEMOS
      </h1>
      <p className="mt-4 font-body text-lg text-ink/65">
        ¿Dudas con un producto o tu pedido? Escríbenos, respondemos rápido.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <a
          href={waLink("¡Hola Satinados! Quiero más información.")}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-3xl border border-ink/10 bg-white p-8 transition-all hover:-translate-y-1 hover:border-honey-400"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-honey-gradient text-ink">
            <WhatsappIcon className="h-6 w-6" />
          </div>
          <h2 className="mt-5 font-display text-2xl tracking-wide text-ink">
            WhatsApp
          </h2>
          <p className="mt-2 font-body text-ink/60">
            La vía más rápida para pedidos y dudas.
          </p>
          <span className="mt-4 inline-block font-body text-sm font-bold text-honey-600 group-hover:text-ink">
            Escribir ahora →
          </span>
        </a>

        <a
          href={SITE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-3xl border border-ink/10 bg-white p-8 transition-all hover:-translate-y-1 hover:border-honey-400"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-honey-gradient text-ink">
            <InstagramIcon className="h-6 w-6" />
          </div>
          <h2 className="mt-5 font-display text-2xl tracking-wide text-ink">
            Instagram
          </h2>
          <p className="mt-2 font-body text-ink/60">
            Novedades, lanzamientos y la vida de la colmena.
          </p>
          <span className="mt-4 inline-block font-body text-sm font-bold text-honey-600 group-hover:text-ink">
            @skh.oficialhouse →
          </span>
        </a>
      </div>

      <div className="mt-6 rounded-3xl bg-honey-50 p-8 text-center">
        <p className="font-body text-sm text-ink/60">Correo</p>
        <a
          href={`mailto:${SITE.pqrsEmail}`}
          className="mt-1 inline-block font-display text-xl tracking-wide text-ink hover:text-honey-600"
        >
          {SITE.pqrsEmail}
        </a>
        <p className="mt-4 font-body text-xs text-ink/50">
          {SITE.location} · Envíos a toda Colombia · +18
        </p>
      </div>
    </section>
  );
}
