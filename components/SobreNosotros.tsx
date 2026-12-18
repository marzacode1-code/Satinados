"use client";

import { Reveal } from "./Reveal";
import { Parallax } from "./Parallax";

export function SobreNosotros() {
  return (
    <section
      id="nosotros"
      className="relative overflow-hidden bg-white py-24 md:py-32"
    >
      {/* textura de panal sutil */}
      <div
        className="pointer-events-none absolute inset-0 bg-honeycomb opacity-[0.05]"
        aria-hidden
      />
      <Parallax
        speed={-0.22}
        className="absolute right-[-60px] top-16 w-48 opacity-25 md:w-72"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/honeycomb-cluster.svg" alt="" aria-hidden />
      </Parallax>

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <Reveal>
            <span className="font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-600">
              Sobre nosotros
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-wide text-ink sm:text-6xl">
              SATINADOS <span className="text-honey">KUSH HOUSE</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-xl font-body text-lg font-semibold text-ink/60">
              El resultado de nuestro estilo de vida.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-2xl font-body text-[17px] leading-relaxed text-ink/70">
              Satinados Kush nació en el Valle del Cauca de nuestra pasión por la cultura
              cannábica y las extracciones. Con el tiempo, esa pasión tomó forma
              de casa: un lugar donde podemos conversar con confianza, aprender
              de la experiencia de otros y compartir esta cultura con el cuidado,
              el respeto y la atención al detalle que merece.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {/* Misión */}
          <Reveal>
            <div className="h-full rounded-3xl border border-ink/10 bg-honey-50 p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-honey-gradient font-display text-xl text-ink">
                M
              </div>
              <h3 className="mt-5 font-display text-2xl tracking-wide text-ink">
                Nuestra misión
              </h3>
              <div className="mt-3 space-y-3 font-body text-[15px] leading-relaxed text-ink/70">
                <p>
                  Trabajamos todos los días para hacer de Satinados Kush House un
                  espacio de confianza para nuestra comunidad adulta. Los Diez
                  Mandamientos del Autoconsumo guían nuestra manera de actuar y de
                  acompañar a quienes se acercan a la casa. Compartimos de forma
                  gratuita lo que aprendemos sobre el cannabis, las extracciones y
                  la reducción de riesgos, para que cada persona pueda tomar
                  decisiones más informadas.
                </p>
                <p>
                  Como tienda, buscamos y seleccionamos productos exclusivos de
                  marcas independientes. También desarrollamos productos propios,
                  una línea de ropa y una identidad que exprese la cultura de
                  Satinados Kush, reconociendo a los cultivadores, extractores,
                  distribuidores y marcas que hacen posible lo que ofrecemos.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Visión */}
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-ink/10 bg-ink p-8 text-white">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-honey-gradient font-display text-xl text-ink">
                V
              </div>
              <h3 className="mt-5 font-display text-2xl tracking-wide text-honey-400">
                Nuestra visión
              </h3>
              <div className="mt-3 space-y-3 font-body text-[15px] leading-relaxed text-white/75">
                <p>
                  Queremos consolidar en el Valle del Cauca una casa más amplia, organizada y
                  confiable para nuestra comunidad adulta: un espacio donde
                  compartir la cultura cannábica y también hablar de
                  entrenamiento, alimentación, buenos hábitos y emprendimiento.
                  Quien llegue con un oficio, un negocio o una experiencia que
                  compartir, encontrará gente dispuesta a escuchar, aprender y
                  apoyarse.
                </p>
                <p>
                  Aspiramos a ser un referente nacido en el Valle del Cauca y a ganarnos un
                  lugar en el gremio cannábico colombiano, aportando a una
                  conversación más madura dentro del sector y reduciendo el
                  estigma hacia las personas que consumen cannabis.
                </p>
                <p>
                  A largo plazo queremos crecer como empresa, llevar nuestra marca
                  propia más lejos y desarrollar proyectos de cultivo y
                  transformación dentro del marco legal aplicable, conservando
                  siempre la cercanía que hace especial a la casa.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
