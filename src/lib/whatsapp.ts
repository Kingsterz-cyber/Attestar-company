import type { Product } from "./catalog";
import { linePrice, quantityValue, rwf } from "./order";

export const whatsappNumber = "250788527301";
export const whatsappDisplay = "+250 788 527 301";

export function formatRWF(amount: number) {
  return `${new Intl.NumberFormat("en-US").format(amount)} RWF`;
}

export function getProductDisplayPrice(product: Product) {
  return linePrice(product, 1, import.meta.env.DEV)?.unitPrice;
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const generalWhatsAppUrl = whatsappUrl(
  "Hello Attestar! I would like to discuss a generator component, service or training requirement.",
);

export function productWhatsAppUrl(product: Product, quantity = 1) {
  const q = quantityValue(quantity);
  const price = linePrice(product, q);
  const confirmed = price?.status === "confirmed";
  return whatsappUrl(
    `Hello Attestar, I would like to enquire about ${product.name}${product.part ? ` (Part: ${product.part})` : ""}. Quantity: ${q} ${product.pricing?.unit ?? "unit(s), selling unit to confirm"}. ${confirmed ? `Unit price: ${rwf(price.unitPrice)}. Subtotal: ${rwf(price.subtotal)}.` : "Quotation required."} Please confirm availability and compatibility. This is an enquiry, not a confirmed purchase.`,
  );
}
