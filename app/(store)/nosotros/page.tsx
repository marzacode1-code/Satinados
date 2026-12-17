import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Satinados Kush House es una colmena con identidad: cultura, comunidad y calidad. Conoce nuestra misión y visión.",
};

export default function NosotrosPage() {
  return (
    <>
      {/* Intro */}
      <section className="mx-auto max-w-4xl px-5 pt-16 text-center sm:px-8">
        <Image
          src="/brand/bee-mascot.png"
          alt="Satinados Kush House"
          width={1179}
          height={1387}
          className="mx-auto h-40 w-auto"
          priority
        />
        <p className="mt-6 font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-600">
          La colmena
        </p>
        <h1 className="mt-3 font-display text-5xl leading-[1.05] tracking-wide text-ink md:text-6xl">
          SOMOS <span className="text-honey">SATINADOS</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl font-body text-lg leading-relaxed text-ink/70">
          Satinados Kush House nació de la calle y la cultura, con una idea
          simple: crear una colmena donde la gente que vive la cultura encuentre
          productos con identidad, buena vibra y atención de verdad. Más que una
          tienda, somos comunidad.
        </p>
      </section>

      {/* Misión y Visión */}
      <section className="mx-auto mt-16 grid max-w-5xl gap-6 px-5 sm:px-8 md:grid-cols-2">
        <div className="rounded-3xl border border-ink/10 bg-honey-50 p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-honey-gradient font-display text-xl text-ink">
            M
          </div>
          <h2 className="mt-5 font-display text-2xl tracking-wide text-ink">
            Misión
          </h2>
          <p className="mt-3 font-body leading-relaxed text-ink/70">
            Ofrecer parafernalia y productos de bienestar de calidad a la
            comunidad adulta de Colombia, con un servicio cercano, envíos
            confiables y una experiencia de compra fácil y segura.
          </p>
        </div>

        <div className="rounded-3xl border border-ink/10 bg-ink p-8 text-white">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-honey-gradient font-display text-xl text-ink">
            V
          </div>
          <h2 className="mt-5 font-display text-2xl tracking-wide text-honey-400">
            Visión
          </h2>
          <p className="mt-3 font-body leading-relaxed text-white/75">
            Ser la smoke shop de referencia en Colombia: la colmena que marca
            tendencia por su cultura, su comunidad y la calidad de todo lo que
            ofrece.
          </p>
        </div>
      </section>

      {/* Valores */}
      <section className="mx-auto mt-16 max-w-5xl px-5 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { t: "Cultura", d: "Una marca con identidad propia, nacida de la calle." },
            { t: "Comunidad", d: "La colmena somos todos: aquí se junta la gente que vibra igual." },
            { t: "Calidad", d: "Selección con criterio y atención al detalle, de principio a fin." },
          ].map((v) => (
            <div key={v.t} className="rounded-3xl border border-ink/10 bg-white p-7">
              <h3 className="font-display text-xl tracking-wide text-ink">{v.t}</h3>
              <p className="mt-2 font-body text-ink/65">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-16 max-w-3xl px-5 text-center sm:px-8">
        <h2 className="font-display text-3xl tracking-wide text-ink">
          Entra a la colmena
        </h2>
        <p className="mt-2 font-body text-ink/65">
          Explora el catálogo y encuentra lo tuyo.
        </p>
        <Link href="/productos" className="btn-honey mt-6">
          Ver productos
        </Link>
      </section>
    </>
  );
}
