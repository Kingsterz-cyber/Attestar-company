import { describe, it, expect } from "vitest";
import { products, filterProducts, homepageProducts, categories } from "../lib/catalog";
import { contactSchema } from "../lib/contact-schema";
import { formatRWF, productWhatsAppUrl, whatsappNumber } from "../lib/whatsapp";
describe("Supplied product search", () => {
  it("curates six distinct existing products without removing catalogue products", () => {
    const featured = homepageProducts();
    expect(featured).toHaveLength(6);
    expect(new Set(featured.map((product) => product.id)).size).toBe(6);
    expect(new Set(featured.map((product) => product.category)).size).toBe(6);
    expect(featured.every((product) => products.includes(product))).toBe(true);
    expect(products).toHaveLength(31);
    expect(products.some((product) => product.id === "part-01")).toBe(true);
    expect(products.some((product) => product.id === "part-03")).toBe(true);
  });
  it("caps filtered homepage results at six and preserves exact search matches", () => {
    expect(homepageProducts("", "filters")).toEqual(filterProducts("", "filters").slice(0, 6));
    expect(homepageProducts("P555095").map((product) => product.part)).toEqual(["P555095"]);
    expect(homepageProducts("NOT-A-REAL-PART")).toEqual([]);
  });
  it("finds the supplied Donaldson part number", () => {
    expect(filterProducts("P555095").map((p) => p.part)).toEqual(["P555095"]);
  });
  it("searches product names and categories together", () => {
    expect(filterProducts("engine piston").map((p) => p.part)).toEqual(["1G486-21777"]);
  });
  it("combines category and brand filters", () => {
    const results = filterProducts("", "electrical", "Hager");
    expect(results).toHaveLength(1);
    expect(results[0]?.part).toBe("CDA240J");
  });
  it("returns no unrelated results for an unknown part", () => {
    expect(filterProducts("NOT-A-REAL-PART")).toEqual([]);
  });
  it("has all supplied products and no invented cooling inventory", () => {
    expect(products).toHaveLength(31);
    expect(categories).toHaveLength(8);
    expect(filterProducts("", "cooling")).toEqual([]);
  });
});
describe("Indicative WhatsApp ordering", () => {
  it("uses the confirmed Attestar WhatsApp recipient", () => {
    expect(whatsappNumber).toBe("250788527301");
  });
  it("keeps the supplied price and labels example prices as demos", () => {
    expect(products[0]?.priceRWF).toBe(45000);
    expect(products[0]?.priceStatus).toBe("indicative");
    expect(formatRWF(products[0]?.priceRWF ?? 0)).toBe("45,000 RWF");
    expect(products.find((product) => product.id === "part-01")).toMatchObject({
      priceRWF: 48000,
      priceStatus: "demo",
    });
    expect(products.find((product) => product.id === "part-07")).toMatchObject({
      priceRWF: 85000,
      priceStatus: "demo",
    });
    expect(products.find((product) => product.id === "part-09")).toMatchObject({
      priceRWF: 35000,
      priceStatus: "demo",
    });
    expect(products.filter((product) => product.priceRWF !== undefined)).toHaveLength(4);
  });
  it("includes product details without treating an external price as a confirmed offer", () => {
    const product = products[0];
    expect(product).toBeDefined();
    if (!product) return;
    const url = new URL(productWhatsAppUrl(product));
    expect(url.origin + url.pathname).toBe("https://wa.me/250788527301");
    const message = url.searchParams.get("text") ?? "";
    expect(message).toContain("I would like to enquire about Donaldson Fuel Filter");
    expect(message).toContain("(Part: P555095)");
    expect(message).toContain("Quotation required.");
    expect(message).not.toContain("45,000 RWF");
    expect(message).toContain("Please confirm availability and compatibility.");
  });
  it("excludes demonstration prices from the WhatsApp enquiry", () => {
    const product = products.find((item) => item.id === "part-01");
    expect(product).toBeDefined();
    if (!product) return;
    const message = new URL(productWhatsAppUrl(product)).searchParams.get("text") ?? "";
    expect(message).not.toContain("48,000 RWF");
    expect(message).toContain("Quotation required.");
  });
  it("does not add an invented price to unpriced product orders", () => {
    const product = products.find((item) => item.id === "part-02");
    expect(product).toBeDefined();
    if (!product) return;
    const message = new URL(productWhatsAppUrl(product)).searchParams.get("text") ?? "";
    expect(message).not.toContain("indicative price");
    expect(message).toContain("Please confirm availability and compatibility.");
  });
});

describe("Enquiry validation", () => {
  const valid = {
    name: "Test Customer",
    email: "customer@example.com",
    phone: "",
    subject: "Generator component enquiry",
    message: "Please help identify a filter.",
    trap: "",
  };
  it("accepts a valid enquiry with an optional phone number", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("requires a full name", () => {
    expect(contactSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
  });
  it("requires a valid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("requires a subject", () => {
    expect(contactSchema.safeParse({ ...valid, subject: "" }).success).toBe(false);
  });
  it("requires a message", () => {
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
  });
  it("rejects an invalid optional phone number", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "not-phone" }).success).toBe(false);
  });
  it("rejects messages beyond 3000 characters", () => {
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(3001) }).success).toBe(false);
  });
});
