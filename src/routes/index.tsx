import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { categories, filterProducts, products } from "../lib/catalog";
import { pageHead } from "../lib/site";
import { ProductCard } from "../components/product-card";
import { ContactExperience } from "../components/contact-experience";
import {
  FilterTeaser,
  HomeHero,
  TechnicalExpertise,
  TrainingPromotion,
  TrustBar,
  WhyChoose,
} from "../components/home/home-sections";
import { SocialProof } from "../components/social-proof";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Generator Parts, Services & Training",
      "Generator parts, electromechanical services and practical technical training for dependable power solutions.",
    ),
  component: Home,
});

const hubCategories = categories;
const featuredProductIds = ["part-00", "part-02", "part-04", "part-05", "part-06", "part-07"];
const featuredProducts = featuredProductIds.flatMap((id) => {
  const product = products.find((item) => item.id === id);
  return product ? [product] : [];
});

function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const matchingProducts = useMemo(
    () => filterProducts(query, activeCategory),
    [query, activeCategory],
  );
  const isCuratedPreview = !query.trim() && !activeCategory;
  const visibleProducts = (isCuratedPreview ? featuredProducts : matchingProducts).slice(0, 6);

  return (
    <>
      <HomeHero />
      <TrustBar />

      <section id="parts" className="section parts-hub-section" aria-labelledby="parts-title">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FIND GENERATOR PARTS</span>
              <h2 id="parts-title">
                Find the Parts
                <br />
                <em>You Need.</em>
              </h2>
            </div>
            <p>
              Search the supplied catalogue by product, brand or part number, then confirm your
              requirement directly on WhatsApp.
            </p>
          </div>

          <div className="parts-hub-controls">
            <label className="hub-search">
              <Search size={20} />
              <span className="sr-only">Search the product catalogue</span>
              <input
                value={query}
                maxLength={200}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products, brands or part numbers…"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear product search"
                >
                  Clear
                </button>
              )}
            </label>
            <div className="hub-category-pills" aria-label="Filter products by category">
              <button
                type="button"
                className={!activeCategory ? "selected" : ""}
                onClick={() => setActiveCategory("")}
              >
                All parts <span>{products.length}</span>
              </button>
              {hubCategories.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className={activeCategory === category.id ? "selected" : ""}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="hub-results-line">
            <p>
              <strong>{matchingProducts.length}</strong> matching components
            </p>
            <Link
              to="/products"
              search={{
                ...(query.trim() ? { q: query.trim() } : {}),
                ...(activeCategory ? { category: activeCategory } : {}),
              }}
              className="text-link"
            >
              Open full catalogue <ArrowUpRight size={16} />
            </Link>
          </div>

          {visibleProducts.length ? (
            <div className="product-grid parts-hub-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state hub-empty">
              <Search size={30} />
              <h3>No matching components.</h3>
              <p>Try another name or part number, or send the requirement to our team.</p>
              <Link
                to="/contact"
                search={{ subject: "Help identifying a component" }}
                className="button primary"
              >
                Ask about a part <ArrowUpRight size={16} />
              </Link>
            </div>
          )}
          <div className="parts-hub-view-all">
            <Link
              to="/products"
              search={{
                ...(query.trim() ? { q: query.trim() } : {}),
                ...(activeCategory ? { category: activeCategory } : {}),
              }}
              className="button view-all-components"
            >
              View All Components <ArrowRight size={16} />
            </Link>
          </div>
          <div className="parts-hub-footer">
            <p>
              Showing {visibleProducts.length} of {matchingProducts.length} matching components.
              {import.meta.env.DEV
                ? " Demo prices are development examples, not confirmed offers. "
                : " Request current prices and availability for unpriced items. "}
              Donaldson P555095 is shown at an indicative price; confirm availability and fitment
              before ordering.
            </p>
          </div>
        </div>
      </section>

      <FilterTeaser />

      <TechnicalExpertise />

      <TrainingPromotion />

      <WhyChoose />

      <SocialProof />

      <ContactExperience />
    </>
  );
}
