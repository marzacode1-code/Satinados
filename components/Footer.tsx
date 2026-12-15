import Image from "next/image";
import { InstagramIcon, WhatsappIcon } from "./icons";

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
            href="https://www.instagram.com/skh.oficialhouse/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-honey-gradient text-ink transition-transform hover:-translate-y-1"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a
            href="https://wa.me/573000000000"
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
        <a
          href="https://marzaslab.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-xs font-semibold text-ink/50 transition-colors hover:text-honey-600"
        >
          Desarrollado por @ARZAZ · CEO marzaslab.com
        </a>
      </div>
    </footer>
  );
}
