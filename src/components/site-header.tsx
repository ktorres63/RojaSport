"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import {
  BagIcon,
  CloseIcon,
  MenuIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { getWhatsAppUrl, whatsappBaseMessage } from "@/lib/whatsapp";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/catalog", label: "Catálogo" },
  { href: "/#colecciones", label: "Colecciones" },
  { href: "/#nosotros", label: "Nosotros" },
];

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/catalog") return pathname.startsWith("/catalog");
  return false;
}

export function SiteHeader() {
  const pathname = usePathname();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const whatsappUrl = getWhatsAppUrl(whatsappBaseMessage);
  const overHero = pathname === "/" && !scrolled && !menuOpen;

  return (
    <>

      <header
        className={`sticky top-0 z-50 border-b text-bone transition-colors duration-300 ${
          overHero ? "border-transparent bg-transparent" : "border-bone/10 bg-coal"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-20">
          <Link
            href="/"
            className="shrink-0"
            aria-label="ROJASPORT, ir al inicio"
          >
            <Image
              src="/images/logo-nav.png"
              alt="ROJASPORT — Ropa de alta calidad"
              width={800}
              height={389}
              loading="eager"
              className="h-12 w-auto md:h-16"
            />
          </Link>

          <nav aria-label="Navegación principal" className="hidden md:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => {
                const active = isActivePath(pathname, link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative py-2 text-sm font-medium transition-colors hover:text-bone ${
                        active
                          ? "text-bone after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-crimson"
                          : "text-bone/65"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/cart"
              className="group flex h-10 items-center gap-2 border border-bone/25 px-3 text-sm font-medium text-bone transition-colors hover:border-bone md:h-11 md:px-4"
              aria-label={
                count > 0
                  ? `Carrito, ${count} ${count === 1 ? "artículo" : "artículos"}`
                  : "Carrito, vacío"
              }
            >
              <BagIcon className="size-4.5" />
              <span className="hidden sm:inline">Carrito</span>
              {count > 0 ? (
                <span className="grid size-5 place-items-center bg-crimson text-[0.65rem] font-bold tabular-nums text-bone">
                  {count > 99 ? "99+" : count}
                </span>
              ) : null}
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center border border-bone/25 text-bone transition-colors hover:border-bone md:hidden"
            >
              <span className="sr-only">
                {menuOpen ? "Cerrar menú" : "Abrir menú"}
              </span>
              {menuOpen ? (
                <CloseIcon className="size-5" />
              ) : (
                <MenuIcon className="size-5" />
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!menuOpen}
          className="border-t border-bone/10 bg-coal md:hidden"
        >
          <nav aria-label="Navegación móvil" className="shell py-4">
            <ul className="divide-y divide-bone/10">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={
                      isActivePath(pathname, link.href) ? "page" : undefined
                    }
                    className="flex items-center justify-between py-3.5 text-base font-medium text-bone/85"
                  >
                    {link.label}
                    <span aria-hidden className="text-bone/35">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-4 w-full"
              onClick={() => setMenuOpen(false)}
            >
              <WhatsAppIcon className="size-4" />
              Comprar por WhatsApp
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
