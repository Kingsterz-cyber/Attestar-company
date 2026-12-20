import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { categoryName, type Product } from "../lib/catalog";
import { productWhatsAppUrl } from "../lib/whatsapp";
import { ProductPrice, ProductOrderControls } from "./order-experience";

export function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className="product-card">
      <Link
        to="/products/$id"
        params={{ id: p.id }}
        className="product-image"
        aria-label={`View ${p.name}`}
      >
        <img
          src={p.image}
          alt={`${p.name}${p.part ? `, part ${p.part}` : ""}`}
          width={400}
          height={320}
          loading="lazy"
        />
        <span className="product-badge">{categoryName(p.category)}</span>
        <span className="image-arrow">
          <ArrowUpRight size={17} />
        </span>
      </Link>
      <div className="product-info">
        <div className="product-title-row">
          <h3>
            <Link to="/products/$id" params={{ id: p.id }}>
              {p.name}
            </Link>
          </h3>
          {p.part && <span className="part-pill numeric">{p.part}</span>}
        </div>
        <p>
          {p.brand ? `${p.brand} · ` : ""}
          {p.summary ?? "Ask us to confirm fitment with your engine details."}
        </p>
        <div className="product-purchase">
          <ProductPrice product={p} />
          <a
            href={productWhatsAppUrl(p)}
            target="_blank"
            rel="noreferrer"
            className="button primary product-order"
            aria-label={`Order ${p.name} on WhatsApp`}
          >
            <MessageCircle size={14} aria-hidden="true" />
            <span>WhatsApp</span>
            <span className="product-order-icon" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </a>
        </div>
        <ProductOrderControls product={p} />
      </div>
    </article>
  );
}
