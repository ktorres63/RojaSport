"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import {
  ArrowRightIcon,
  MinusIcon,
  PlusIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { formatPrice } from "@/lib/format";
import { buildCartMessage, getWhatsAppUrl } from "@/lib/whatsapp";

function CartSkeleton() {
  return (
    <div className="shell py-10 md:py-14" aria-hidden>
      <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
        <div className="space-y-5">
          {[0, 1, 2].map((item) => (
            <div key={item} className="flex gap-4 border-b border-ink/10 pb-5">
              <div className="h-28 w-20 shrink-0 animate-pulse bg-ink/10 sm:w-24" />
              <div className="flex-1 space-y-3 py-1">
                <div className="h-4 w-2/3 animate-pulse bg-ink/10" />
                <div className="h-3 w-1/3 animate-pulse bg-ink/10" />
                <div className="h-9 w-32 animate-pulse bg-ink/10" />
              </div>
            </div>
          ))}
        </div>
        <div className="h-72 animate-pulse border border-ink/10 bg-ink/5" />
      </div>
      <p className="sr-only">Cargando tu carrito</p>
    </div>
  );
}

export function CartView() {
  const {
    items,
    isReady,
    count,
    subtotal,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [confirmClear, setConfirmClear] = useState(false);

  if (!isReady) {
    return <CartSkeleton />;
  }

  if (items.length === 0) {
    return (
      <div className="shell py-16 md:py-24">
        <div className="mx-auto max-w-xl border border-ink/15 bg-[#eeebe6] px-6 py-14 text-center sm:px-10">
          <p className="font-display text-2xl text-ink/20" aria-hidden>
            0
          </p>
          <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
            Todavía no hay nada aquí.
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-ink/70">
            Explora el catálogo, elige talla y color, y arma tu equipo. La
            compra se cierra por WhatsApp.
          </p>
          <Link href="/catalog" className="btn btn-primary mt-7">
            Ver catálogo
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </div>
    );
  }

  const whatsappUrl = getWhatsAppUrl(
    buildCartMessage(
      items.map((item) => ({
        name: item.name,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
        price: item.price,
      })),
      subtotal,
    ),
  );

  return (
    <div className="shell py-10 md:py-14">
      <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:items-start lg:gap-14">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4">
            <p className="text-sm text-ink/65">
              <span className="font-semibold text-ink">{count}</span>{" "}
              {count === 1 ? "artículo" : "artículos"} en tu carrito
            </p>

            {confirmClear ? (
              <div className="flex items-center gap-3 text-sm">
                <span className="text-ink/60">¿Vaciar el carrito?</span>
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setConfirmClear(false);
                  }}
                  className="font-semibold text-crimson underline underline-offset-4"
                >
                  Sí, vaciar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="text-ink/65 underline underline-offset-4"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="text-sm text-ink/65 underline underline-offset-4 transition-colors hover:text-ink"
              >
                Vaciar carrito
              </button>
            )}
          </div>

          <ul className="divide-y divide-ink/10">
            {items.map((item) => (
              <li key={item.key} className="flex gap-4 py-6 sm:gap-5">
                <Link
                  href={`/catalog/${item.slug}`}
                  className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden bg-[#e9e5e0] focus-visible:outline-offset-2 sm:w-24"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <Link
                        href={`/catalog/${item.slug}`}
                        className="font-semibold leading-snug transition-colors hover:text-crimson"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs text-ink/65">
                        Talla {item.size} · {item.color}
                      </p>
                      <p className="mt-1 text-xs text-ink/60">
                        {formatPrice(item.price)} c/u
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold tabular-nums">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-4 pt-5">
                    <div className="flex items-center border border-ink/20">
                      <button
                        type="button"
                        aria-label={`Reducir cantidad de ${item.name}`}
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(item.key, item.quantity - 1)
                        }
                        className="grid size-9 place-items-center text-ink/70 transition-colors hover:bg-ink hover:text-bone disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-ink/25"
                      >
                        <MinusIcon className="size-3.5" />
                      </button>
                      <span
                        className="w-9 text-center text-sm font-semibold tabular-nums"
                        aria-live="polite"
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Aumentar cantidad de ${item.name}`}
                        disabled={item.quantity >= 99}
                        onClick={() =>
                          updateQuantity(item.key, item.quantity + 1)
                        }
                        className="grid size-9 place-items-center text-ink/70 transition-colors hover:bg-ink hover:text-bone disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-ink/25"
                      >
                        <PlusIcon className="size-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      className="text-xs text-ink/60 underline underline-offset-4 transition-colors hover:text-crimson"
                    >
                      Quitar
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href="/catalog"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
          >
            Seguir comprando
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>

        <aside aria-labelledby="resumen-title" className="lg:sticky lg:top-28">
          <div className="border border-ink/15 bg-[#eeebe6] p-6 sm:p-7">
            <h2
              id="resumen-title"
              className="font-display text-2xl tracking-tight"
            >
              Resumen
            </h2>

            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink/70">Subtotal</dt>
                <dd className="font-semibold tabular-nums">
                  {formatPrice(subtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink/70">Recojo</dt>
                <dd className="text-xs text-ink/65">En tienda, Arequipa</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-ink/15 pt-4">
                <dt className="font-semibold">Total de prendas</dt>
                <dd className="text-lg font-semibold tabular-nums">
                  {formatPrice(subtotal)}
                </dd>
              </div>
            </dl>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-6 w-full"
            >
              <WhatsAppIcon className="size-4" />
              Enviar pedido por WhatsApp
            </a>

            <p className="mt-3 text-center text-[0.7rem] leading-relaxed text-ink/65">
              Se abrirá WhatsApp con tu pedido. La compra se confirma en la
              conversación; no se realiza ningún pago en línea.
            </p>

            <div className="mt-6 border-t border-ink/15 pt-4 text-xs leading-relaxed text-ink/65">
              <p>
                ¿Necesitas ayuda con tallas o colores?{" "}
                <a
                  href={getWhatsAppUrl(
                    "Hola ROJASPORT, necesito ayuda con mi pedido.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline underline-offset-4"
                >
                  Escríbenos
                </a>
                .
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
