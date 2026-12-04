import Link from "next/link";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/icons";
import { getWhatsAppUrl, whatsappBaseMessage } from "@/lib/whatsapp";

export function WhatsAppCtaSection() {
  const whatsappUrl = getWhatsAppUrl(whatsappBaseMessage);

  return (
    <section
      aria-labelledby="whatsapp-title"
      className="grain overflow-hidden bg-crimson text-bone"
    >
      <div className="grain-overlay" />
      <div className="shell relative z-10 flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-bone/60">
            Compra asistida
          </p>
          <h2
            id="whatsapp-title"
            className="mt-3 font-display text-4xl leading-[0.98] tracking-[-0.02em] sm:text-5xl lg:text-6xl"
          >
            Tu pedido se cierra conversando.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-bone/75 md:text-base">
            Agrega tus prendas, envía el resumen por WhatsApp y confirma tallas,
            colores y el recojo en tienda. Sin formularios eternos.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:flex-col md:items-stretch">
          <Link href="/cart" className="btn bg-bone text-ink hover:bg-white">
            Ver mi carrito
            <ArrowRightIcon className="size-4" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn border border-bone/40 text-bone hover:border-bone hover:bg-bone/10"
          >
            <WhatsAppIcon className="size-4" />
            Hablar por WhatsApp
          </a>
          <p className="mt-1 text-center text-[0.7rem] text-bone/75 md:text-right">
            La compra no se confirma hasta responder el mensaje.
          </p>
        </div>
      </div>
    </section>
  );
}
