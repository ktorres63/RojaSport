import { WhatsAppIcon } from "@/components/icons";
import { getWhatsAppUrl, whatsappBaseMessage } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  const whatsappUrl = getWhatsAppUrl(whatsappBaseMessage);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_32px_rgba(23,21,21,0.35)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#1da851] hover:shadow-[0_16px_36px_rgba(23,21,21,0.4)] sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
