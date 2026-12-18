import Link from "next/link";
import Image from "next/image";
import { SITE, waLink } from "@/lib/site";
import { InstagramIcon, WhatsappIcon } from "@/components/icons";

export function StoreFooter() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <Image
            src="/brand/lockup.png"
            alt="Satinados Kush House"
            width={1179}
            height={1060}
            className="h-24 w-auto"
          />
          <p className="mt-4 max-w-xs font-body text-sm text-white/60">
            Tu smoke shop: parafernalia y línea CBD. Envíos a toda Colombia.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-honey-gradient text-ink transition-transform hover:-translate-y-1"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={waLink("¡Hola! Quiero más información de Satinados Kush House.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-honey-gradient text-ink transition-transform hover:-translate-y-1"
            >
              <WhatsappIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-widest text-honey-400">
            TIENDA
          </h3>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-white/70">
            <li><Link href="/productos" className="hover:text-honey-400">Productos</Link></li>
            <li><Link href="/seguimiento" className="hover:text-honey-400">Seguir mi pedido</Link></li>
            <li><Link href="/#nosotros" className="hover:text-honey-400">Sobre nosotros</Link></li>
            <li><Link href="/#faq" className="hover:text-honey-400">Preguntas frecuentes</Link></li>
            <li><Link href="/#contacto" className="hover:text-honey-400">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-widest text-honey-400">
            LEGAL
          </h3>
          <ul className="mt-4 space-y-2.5 font-body text-sm text-white/70">
            <li><Link href="/legal/privacidad" className="hover:text-honey-400">Privacidad</Link></li>
            <li><Link href="/legal/terminos" className="hover:text-honey-400">Términos y condiciones</Link></li>
            <li><Link href="/legal/envios" className="hover:text-honey-400">Envíos y devoluciones</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-6 text-center sm:px-8">
          <p className="font-body text-xs text-white/50">
            +18 · Consumo responsable · © {new Date().getFullYear()} Satinados Kush House
          </p>
        </div>
      </div>
    </footer>
  );
}
