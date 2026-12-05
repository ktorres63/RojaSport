import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, WhatsAppIcon } from "@/components/icons";
import { getWhatsAppDisplay, getWhatsAppUrl, whatsappBaseMessage } from "@/lib/whatsapp";

const shopLinks = [
  { href: "/", label: "Inicio" },
  { href: "/catalog", label: "Catálogo" },
  { href: "/cart", label: "Carrito" },
  { href: "/#colecciones", label: "Colecciones" },
  { href: "/#nosotros", label: "Nosotros" },
];

const socialLinks = [
  { href: "https://www.instagram.com", label: "Instagram" },
  { href: "https://www.facebook.com", label: "Facebook" },
  { href: "https://www.tiktok.com", label: "TikTok" },
];

export function SiteFooter() {
  const whatsappUrl = getWhatsAppUrl(whatsappBaseMessage);
  const whatsappDisplay = getWhatsAppDisplay();

  return (
    <footer className="bg-ink text-bone">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-10 border-b border-bone/10 pb-12 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-16">
          <div>
            <p className="label label-light">ROJASPORT</p>
            <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.05] sm:text-4xl lg:text-5xl">
              YoungLA y Gymshark, listas para el esfuerzo.
            </h2>
          </div>
          <div className="flex flex-col items-start gap-5 md:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-bone/60 md:text-right">
              Prendas de YoungLA y Gymshark para el gimnasio, la ruta y el día a
              día. Seleccionamos cada pieza para que dure.
            </p>
            <Link href="/catalog" className="btn btn-primary">
              Ver catálogo
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="font-display text-2xl tracking-tight text-bone"
            >
              ROJASPORT
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone/70">
              Tienda de ropa deportiva en Arequipa. YoungLA y Gymshark para
              acompañar el movimiento, no para estorbarlo.
            </p>
            <p className="mt-5 text-xs font-medium text-bone/60">
              Arequipa, Perú
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-bone/65">Tienda</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-bone/70 transition-colors hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-bone/65">Contacto</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-bone/70 transition-colors hover:text-bone"
                >
                  <WhatsAppIcon className="size-3.5 text-bone/65" />
                  {whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href="mailto:hola@rojasport.ec"
                  className="text-bone/70 transition-colors hover:text-bone"
                >
                  hola@rojasport.ec
                </a>
              </li>
              <li className="text-bone/65">Lun–Sáb · 09:00–18:00</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-bone/65">Síguenos</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-bone/70 transition-colors hover:text-bone"
                  >
                    {link.label}
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-bone/10 pt-6 text-xs text-bone/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ROJASPORT. Todos los derechos reservados.</p>
          <p>Compra asistida por WhatsApp · Sin pagos en línea</p>
        </div>
      </div>
    </footer>
  );
}
