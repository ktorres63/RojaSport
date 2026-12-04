import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "Carrito",
  description:
    "Revisa las prendas de tu pedido ROJASPORT, ajusta cantidades y envíalo por WhatsApp para confirmar tallas, colores y recojo en tienda.",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-bone">
        <div className="shell py-12 md:py-16">
          <p className="label">Carrito</p>
          <div className="mt-5 grid gap-5 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-12">
            <h1 className="font-display text-4xl leading-[0.95] tracking-[-0.025em] sm:text-5xl lg:text-6xl">
              Tu equipo,
              <br />
              en un solo lugar.
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60 md:pb-1">
              Revisa tallas y cantidades. Cuando esté listo, envía el pedido por
              WhatsApp y lo confirmamos contigo.
            </p>
          </div>
        </div>
      </section>

      <CartView />
    </>
  );
}
