import { formatPrice } from "@/lib/format";

const FALLBACK_NUMBER = "593999999999";
const STORE_NAME = "ROJASPORT";

function getWhatsAppNumber(): string {
  const configured = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  return configured || FALLBACK_NUMBER;
}

export function getWhatsAppDisplay(): string {
  const digits = getWhatsAppNumber();

  if (digits.startsWith("593") && digits.length === 12) {
    return `+593 ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 12)}`;
  }

  if (digits.startsWith("51") && digits.length === 11) {
    return `+51 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 11)}`;
  }

  return `+${digits}`;
}

export function getWhatsAppUrl(message: string): string {
  const number = getWhatsAppNumber();
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildProductMessage(productName: string): string {
  return [
    `Hola ${STORE_NAME}, tengo una consulta sobre la prenda "${productName}".`,
    "¿Me ayudan con tallas, colores y disponibilidad?",
  ].join("\n");
}

export interface WhatsAppCartLine {
  name: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
}

export function buildCartMessage(
  lines: WhatsAppCartLine[],
  subtotal: number,
): string {
  const itemLines = lines.map((line, index) => {
    const lineTotal = line.price * line.quantity;
    return [
      `${index + 1}. ${line.name}`,
      `   Talla ${line.size} / Color ${line.color}`,
      `   ${line.quantity} × ${formatPrice(line.price)} = ${formatPrice(lineTotal)}`,
    ].join("\n");
  });

  return [
    `Hola ${STORE_NAME}, quiero confirmar este pedido:`,
    "",
    ...itemLines,
    "",
    `Subtotal: ${formatPrice(subtotal)}`,
    "",
    "¿Me confirman disponibilidad y coordinan el recojo en tienda?",
  ].join("\n");
}

export const whatsappBaseMessage = `Hola ${STORE_NAME}, quiero información sobre sus prendas.`;
