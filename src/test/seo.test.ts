import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { products } from "../lib/catalog";
import { canonicalPath, jsonLd, pageHead } from "../lib/site";

describe("SEO page identity", () => {
  it("canonicalizes catalogue filters to the public page without query or hash variants", () => {
    expect(canonicalPath("/products/?category=filters#parts")).toBe("/products");
    const head = pageHead("Generator parts Rwanda", "Catalogue information", "/products?q=oil");
    expect(head.links).toEqual([{ rel: "canonical", href: "https://attestar-company.onrender.com/products" }]);
    expect(head.meta).toContainEqual({ property: "og:url", content: "https://attestar-company.onrender.com/products" });
  });

  it("keeps the owner’s exact homepage SEO title", () => {
    const title = "Attestar Company Limited | Generator Parts & Training Rwanda";
    expect(pageHead(title, "Generator parts and training", "/", { fullTitle: true }).meta)
      .toContainEqual({ title });
  });

  it("does not block valid public pages and excludes missing product content from indexing", () => {
    expect(pageHead("Products", "Catalogue", "/products").meta.some((tag) => tag.name === "robots")).toBe(false);
    expect(pageHead("Missing", "Not found", "/products", { noindex: true }).meta)
      .toContainEqual({ name: "robots", content: "noindex, follow" });
  });

  it("keeps structured data safe inside an HTML script", () => {
    const data = { name: "</script><script>bad</script>" };
    const encoded = jsonLd(data).children;
    expect(encoded).not.toContain("</script>");
    expect(JSON.parse(encoded)).toEqual(data);
  });

  it("lists every actual product exactly once in the existing sitemap without fabricated modification dates", () => {
    const xml = readFileSync("public/sitemap.xml", "utf8");
    for (const p of products) {
      expect(xml.split(`<loc>https://attestar-company.onrender.com/products/${p.id}</loc>`)).toHaveLength(2);
    }
    expect(xml).not.toContain("<lastmod>");
  });
});