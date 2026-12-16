import type { Product } from "./catalog";

export const whatsappNumber = "250788527301";
export const whatsappDisplay = "+250 788 527 301";

export function formatRWF(amount: number) {
  return `${new Intl.NumberFormat("en-US").format(amount)} RWF`;
}

export function getProductDisplayPrice(product: Product) {
  if (product.priceStatus === "demo" && !import.meta.env.DEV) return undefined;
  return product.priceRWF;
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const generalWhatsAppUrl = whatsappUrl(
  "Hello Attestar! I would like to discuss a generator component, service or training requirement.",
);

export function productWhatsAppUrl(product: Product) {
  const part = product.part ? ` (Part: ${product.part})` : "";
  const displayPrice = getProductDisplayPrice(product);
  const price =
    displayPrice === undefined
      ? ""
      : ` listed at ${product.priceStatus === "demo" ? "demo price" : "indicative price"} ${formatRWF(displayPrice)}${product.priceStatus === "demo" ? " (development placeholder, not a confirmed selling price)" : ""}`;
  const message = `Hello Attestar, I would like to order ${product.name}${part}${price}. Please confirm availability and compatibility.`;

  return whatsappUrl(message);
}
