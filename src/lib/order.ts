import { products, type Product } from "./catalog";
export type OrderLine = { productId: string; quantity: number };
export type CustomPart = {
  id: string;
  brand: string;
  model: string;
  part: string;
  description: string;
  quantity: number;
  notes: string;
};
export function quantityValue(value: number) {
  return Number.isSafeInteger(value) && value > 0 ? Math.min(value, 1_000_000) : 1;
}
export function addProduct(lines: OrderLine[], productId: string, quantity: number): OrderLine[] {
  if (!products.some((p) => p.id === productId)) return lines;
  const existing = lines.find((l) => l.productId === productId);
  return existing
    ? lines.map((l) =>
        l.productId === productId
          ? { ...l, quantity: quantityValue(l.quantity + quantityValue(quantity)) }
          : l,
      )
    : [...lines, { productId, quantity: quantityValue(quantity) }];
}
export function linePrice(product: Product, quantity: number, preview = false) {
  const pricing = product.pricing;
  if (!pricing || (pricing.status !== "confirmed" && pricing.status !== "reference" && !preview))
    return undefined;
  const tiers = pricing.tiers
    ?.filter((t) => t.minimum <= quantity)
    .sort((a, b) => b.minimum - a.minimum);
  const unitPrice = tiers?.[0]?.unitPrice ?? pricing.unitPrice;
  return { unitPrice, subtotal: unitPrice * quantity, status: pricing.status, unit: pricing.unit };
}
export function orderTotals(lines: OrderLine[], preview = false) {
  let confirmed = 0,
    demonstration = 0,
    quotationCount = 0;
  for (const line of lines) {
    const p = products.find((p) => p.id === line.productId);
    if (!p) continue;
    const price = linePrice(p, line.quantity, preview);
    if (price?.status === "confirmed") confirmed += price.subtotal;
    else {
      quotationCount++;
      if (price) demonstration += price.subtotal;
    }
  }
  return { confirmed, demonstration, quotationCount };
}
export function restoreOrder(raw: string | null): { lines: OrderLine[]; custom: CustomPart[] } {
  try {
    const data = JSON.parse(raw ?? "{}");
    let lines: OrderLine[] = [];
    if (Array.isArray(data.lines))
      for (const l of data.lines) {
        if (typeof l?.productId === "string" && typeof l.quantity === "number")
          lines = addProduct(lines, l.productId, l.quantity);
      }
    const custom: CustomPart[] = Array.isArray(data.custom)
      ? data.custom
          .filter(
            (c: CustomPart) =>
              c &&
              ["id", "brand", "model", "part", "description", "notes"].every(
                (k) => typeof c[k as keyof CustomPart] === "string",
              ) &&
              typeof c.quantity === "number",
          )
          .map((c: CustomPart) => ({ ...c, quantity: quantityValue(c.quantity) }))
      : [];
    return { lines, custom };
  } catch {
    return { lines: [], custom: [] };
  }
}
export function orderMessage(
  lines: OrderLine[],
  custom: CustomPart[],
  name: string,
  phone: string,
  notes: string,
) {
  const totals = orderTotals(lines);
  return `ATTESTAR COMPANY LIMITED — PRODUCT ORDER ENQUIRY\nCustomer name: ${name}\nPhone number: ${phone}\n\nSelected products:\n${lines
    .map((l, i) => {
      const p = products.find((p) => p.id === l.productId)!;
      const candidate = linePrice(p, l.quantity);
      const price = candidate?.status === "confirmed" ? candidate : undefined;
      return `${i + 1}. ${p.name}\nPart number: ${p.part || p.id}\nQuantity: ${l.quantity} ${p.pricing?.unit ?? "unit(s), selling unit to confirm"}\nUnit price: ${price ? rwf(price.unitPrice) : "Quotation required"}\nSubtotal: ${price ? rwf(price.subtotal) : "Quotation required"}`;
    })
    .join(
      "\n\n",
    )}\n\nCustom parts requested:\n${custom.map((c) => `Part description: ${c.description}\nGenerator brand/model: ${c.brand || "Unknown"} / ${c.model || "Unknown"}\nPart number: ${c.part || "Unknown"}\nRequired quantity: ${c.quantity}\nNotes: ${c.notes}`).join("\n\n") || "None"}\n\nConfirmed-price subtotal: ${rwf(totals.confirmed)} (not a final order total)\nQuotation-required items: ${totals.quotationCount + custom.length}\nAdditional notes: ${notes}\nPlease confirm product availability, final pricing and collection or delivery arrangements. This is an enquiry, not a confirmed purchase.`;
}
export function rwf(amount: number) {
  return `RWF ${new Intl.NumberFormat("en-US").format(amount)}`;
}
