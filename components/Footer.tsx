import Image from "next/image";
import { InstagramIcon, WhatsappIcon } from "./icons";
import { SITE, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 py-14 text-center">
        <Image
          src="/brand/lockup.png"
          alt="Satinados Kush House"
          width={1179}
          height={1060}
          className="h-28 w-auto"
        />

        <div className="flex items-center gap-4">
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-honey-gradient text-ink transition-transform hover:-translate-y-1"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a
            href={waLink("¡Hola Satinados! Quiero más información.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-honey-gradient text-ink transition-transform hover:-translate-y-1"
          >
            <WhatsappIcon className="h-5 w-5" />
          </a>
        </div>

        <p className="font-body text-sm font-semibold uppercase tracking-wide text-ink/50">
          +18 · Consumo responsable
        </p>

        <div className="h-px w-full max-w-xs bg-ink/10" />

        <p className="font-body text-xs text-ink/40">
          © {new Date().getFullYear()} Satinados Kush House. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
