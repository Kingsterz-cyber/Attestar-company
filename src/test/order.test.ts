import { productWhatsAppUrl } from "../lib/whatsapp";
import { describe, expect, it } from "vitest";
import {
  addProduct,
  linePrice,
  orderMessage,
  orderTotals,
  quantityValue,
  restoreOrder,
} from "../lib/order";
import { products, referenceExchangeRate, type Product } from "../lib/catalog";
const filter: Product = {
  ...products[0]!,
  pricing: { unit: "filter", unitPrice: 12000, status: "confirmed" },
};
describe("Order enquiry rules", () => {
  it("keeps selected quantity in direct WhatsApp enquiries", () => {
    const text = new URL(productWhatsAppUrl(products[0]!, 10)).searchParams.get("text") ?? "";
    expect(text).toContain("Quantity: 10 filter");
    expect(text).toContain("Quotation required.");
  });
  it("starts at one and never accepts quantities below one or fractional quantities", () => {
    expect(quantityValue(0)).toBe(1);
    expect(quantityValue(-3)).toBe(1);
    expect(quantityValue(2.5)).toBe(1);
    expect(quantityValue(3)).toBe(3);
  });
  it("adds multiple products and merges repeated products by increasing quantity", () => {
    let l = addProduct([], "part-00", 3);
    l = addProduct(l, "part-26", 2);
    l = addProduct(l, "part-00", 5);
    expect(l).toEqual([
      { productId: "part-00", quantity: 8 },
      { productId: "part-26", quantity: 2 },
    ]);
  });
  it("calculates ten filters at 12000 each as 120000", () => {
    expect(linePrice(filter, 10)?.subtotal).toBe(120000);
  });
  it("calculates litres and metres using the configured selling unit without extra multiplication", () => {
    expect(
      linePrice({ ...filter, pricing: { unit: "litre", unitPrice: 8000, status: "confirmed" } }, 10)
        ?.subtotal,
    ).toBe(80000);
    expect(
      linePrice({ ...filter, pricing: { unit: "metre", unitPrice: 6000, status: "confirmed" } }, 4)
        ?.subtotal,
    ).toBe(24000);
  });
  it("applies the eligible confirmed bulk and wholesale thresholds", () => {
    const p = {
      ...filter,
      pricing: {
        ...filter.pricing!,
        tiers: [
          { minimum: 10, unitPrice: 11000, kind: "bulk" as const },
          { minimum: 50, unitPrice: 10000, kind: "wholesale" as const },
        ],
      },
    };
    expect(linePrice(p, 9)?.subtotal).toBe(108000);
    expect(linePrice(p, 10)?.subtotal).toBe(110000);
    expect(linePrice(p, 50)?.subtotal).toBe(500000);
  });
  it("does not invent totals for unpriced products or public demonstration prices", () => {
    expect(linePrice(products[2]!, 10)).toBeUndefined();
    expect(
      linePrice({ ...filter, pricing: { ...filter.pricing!, status: "demo" } }, 10),
    ).toBeUndefined();
  });
  it("excludes reference and demonstration prices from confirmed order totals", () => {
    const totals = orderTotals(
      [
        { productId: "part-00", quantity: 3 },
        { productId: "part-26", quantity: 2 },
      ],
      true,
    );
    expect(totals.confirmed).toBe(0);
    expect(totals.quotationCount).toBe(2);
    expect(totals.demonstration).toBeGreaterThan(0);
  });
  it("converts sourced USD prices at the recorded rate and keeps them unconfirmed", () => {
    expect(referenceExchangeRate.usdToRWF).toBe(1479.66);
    expect(products[0]?.pricing?.unitPrice).toBe(Math.round(14.9 * 1479.66));
    expect(products[0]?.pricing?.status).toBe("reference");
  });
  it("restores a valid draft and discards unknown products and malformed storage", () => {
    expect(
      restoreOrder(
        JSON.stringify({
          lines: [
            { productId: "part-00", quantity: 3 },
            { productId: "unknown", quantity: 2 },
          ],
          custom: [],
        }),
      ).lines,
    ).toEqual([{ productId: "part-00", quantity: 3 }]);
    expect(restoreOrder("broken")).toEqual({ lines: [], custom: [] });
  });
  it("combines product and custom requirements without claiming a purchase or reference-price offer", () => {
    const m = orderMessage(
      [{ productId: "part-00", quantity: 3 }],
      [
        {
          id: "test",
          description: "Water pump",
          brand: "",
          model: "",
          part: "",
          quantity: 2,
          notes: "",
        },
      ],
      "Test Customer",
      "+250788000000",
      "Bulk enquiry",
    );
    expect(m).toContain("P555095");
    expect(m).toContain("Water pump");
    expect(m).toContain("Quantity: 3 filter");
    expect(m).toContain("Unit price: Quotation required");
    expect(m).toContain("not a confirmed purchase");
  });
});
