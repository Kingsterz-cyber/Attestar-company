import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, ArrowLeft, Info, MessageCircle } from "lucide-react";
import { products, categoryName } from "../lib/catalog";
import { ProductCard } from "../components/product-card";
import { breadcrumbData, jsonLd, pageHead, publicUrl } from "../lib/site";
import { formatRWF, getProductDisplayPrice, productWhatsAppUrl } from "../lib/whatsapp";

export const Route = createFileRoute("/products_/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return pageHead(
      "Component not found", "This generator component could not be found. Browse the Attestar parts catalogue.",
      "/products", { noindex: true },
    );
    const p = loaderData;
    const path = `/products/${p.id}`;
    const identifier = p.part || p.id;
    const description = `${p.name}${p.part ? ` (${p.part})` : ` (catalogue reference ${p.id})`} — ${p.summary || categoryName(p.category)}. Ask Attestar in Rwanda to confirm specifications, fitment, price and availability.`;
    const head = pageHead(`${p.name} ${identifier} Rwanda`, description, path, { type: "product", image: `/images/seo-${p.id}.jpg` });
    return {
      ...head,
      scripts: [
        jsonLd(breadcrumbData(path, `${p.name} ${identifier}`, true)),
        jsonLd({
          "@context": "https://schema.org", "@type": "Product",
          name: p.name, description,
          image: publicUrl(p.image), url: publicUrl(path),
          category: categoryName(p.category),
          ...(p.part ? { sku: p.part } : {}),
          ...(p.brand ? { brand: { "@type": "Brand", name: p.brand } } : {}),
          // Indicative/demo prices and unconfirmed availability are not offers.
        }),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container empty-state">
      <h1>Component not found.</h1>
      <Link to="/products" className="text-link">
        Return to the catalogue
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="container empty-state">
      <h1>This component could not load.</h1>
      <Link to="/products">Return to the catalogue</Link>
    </div>
  ),
  component: ProductDetail,
});

function ProductDetail() {
  const p = Route.useLoaderData();
  const displayPrice = getProductDisplayPrice(p);
  const related = products.filter((r) => r.category === p.category && r.id !== p.id).slice(0, 4);
  return (
    <div className="container detail-page">
      <Link to="/products" className="back-link">
        <ArrowLeft size={16} /> Back to catalogue
      </Link>
      <div className="detail-grid">
        <div className="detail-image">
          <img src={p.image} alt={`${p.name}${p.part ? `, part ${p.part}` : ""}`} width={650} height={550} fetchPriority="high" />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{categoryName(p.category)}</span>
          <h1>{p.name}</h1>
          <p>
            A component from the supplied product catalogue. Share your equipment details with our
            team to confirm the right specification for your application.
          </p>
          <div className="detail-price">
            {displayPrice !== undefined ? (
              <strong className="numeric">{formatRWF(displayPrice)}</strong>
            ) : (
              <strong>Price on request</strong>
            )}
            <span>
              {p.priceRWF === undefined
                ? "Confirm availability and pricing"
                : p.priceStatus === "demo"
                  ? "Demo price · not confirmed"
                  : "Indicative price"}
            </span>
          </div>
          <dl>
            <div>
              <dt>Category</dt>
              <dd>{categoryName(p.category)}</dd>
            </div>
            <div>
              <dt>Brand</dt>
              <dd>{p.brand || "To be confirmed"}</dd>
            </div>
            <div>
              <dt>Part number</dt>
              <dd>{p.part || "To be confirmed"}</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>Confirm on WhatsApp</dd>
            </div>
          </dl>
          <div className="detail-notice">
            <Info size={20} />
            <p>
              {p.provisional
                ? "Descriptive name is provisional; the source image was unlabelled. "
                : "Product name and identifiers are based on the supplied filename. "}
              Final price, availability, specifications and compatibility require confirmation.
            </p>
          </div>
          <div className="detail-order-actions">
            <a
              href={productWhatsAppUrl(p)}
              target="_blank"
              rel="noreferrer"
              className="button primary"
            >
              <MessageCircle size={18} /> Order on WhatsApp
            </a>
            <Link
              to="/contact"
              search={{ subject: `Quote: ${p.name}${p.part ? ` (${p.part})` : ""}` }}
              className="button light-outline"
            >
              Request a Formal Quote <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
      <section className="detail-related">
        <span className="eyebrow">CONTINUE EXPLORING</span>
        <h2>Related components.</h2>
        <div className="product-grid featured-grid">
          {related.map((r) => (
            <ProductCard key={r.id} product={r} />
          ))}
        </div>
        {!related.length && <p>Browse the full catalogue for more component categories.</p>}
      </section>
    </div>
  );
}
