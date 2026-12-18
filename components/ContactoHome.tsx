"use client";

import { Reveal } from "./Reveal";
import { SITE, waLink } from "@/lib/site";
import { InstagramIcon, WhatsappIcon } from "./icons";

export function ContactoHome() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-honey-50 py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-honeycomb opacity-[0.06]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-600">
            Contacto
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-wide text-ink sm:text-6xl">
            HABLEMOS
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-md font-body text-lg text-ink/65">
            ¿Dudas con un producto o tu pedido? Escríbenos, respondemos rápido.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <a
              href={waLink("¡Hola Satinados! Quiero más información.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-ink/10 bg-white p-8 text-left transition-all hover:-translate-y-1 hover:border-honey-400"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-honey-gradient text-ink">
                <WhatsappIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl tracking-wide text-ink">
                WhatsApp
              </h3>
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
              className="group rounded-3xl border border-ink/10 bg-white p-8 text-left transition-all hover:-translate-y-1 hover:border-honey-400"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-honey-gradient text-ink">
                <InstagramIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl tracking-wide text-ink">
                Instagram
              </h3>
              <p className="mt-2 font-body text-ink/60">
                Novedades, lanzamientos y la vida de la colmena.
              </p>
              <span className="mt-4 inline-block font-body text-sm font-bold text-honey-600 group-hover:text-ink">
                @skh.oficialhouse →
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-6 rounded-3xl bg-white p-7">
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
        </Reveal>
      </div>
    </section>
  );
}
