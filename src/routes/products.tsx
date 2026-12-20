import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { Search, SlidersHorizontal, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { products, categories, filterProducts } from "../lib/catalog";
import { CustomPartsCard } from "../components/order-experience";
import { ProductCard } from "../components/product-card";
import { PageIntro } from "../components/page-intro";
import { pageHead } from "../lib/site";
export const Route = createFileRoute("/products")({
  validateSearch: z.object({
    q: z.string().optional(),
    category: z.string().optional(),
    brand: z.string().optional(),
    sort: z.string().optional(),
  }),
  head: () =>
    pageHead(
      "Generator Spare Parts & Accessories Rwanda",
      "Browse generator filters, engine oils, starter batteries, fuel hoses and electrical components. Ask Attestar in Rwanda to confirm part fitment, price and availability.",
      "/products",
      { breadcrumb: "Generator parts" },
    ),
  component: Products,
});
function Products() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const q = (search.q ?? "").slice(0, 200);
  const category = search.category ?? "";
  const brand = search.brand ?? "";
  const results = filterProducts(q, category, brand);
  if (search.sort === "name") results.sort((a, b) => a.name.localeCompare(b.name));
  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))];
  return (
    <>
      <PageIntro
        eyebrow="GENERATOR COMPONENTS"
        title={
          <>
            Generator Spare Parts
            <br />
            <span>& Accessories in Rwanda.</span>
          </>
        }
        description="Explore our generator components and spare parts. Search the supplied catalogue to find your next connection."
      />
      <div className="container catalogue">
        <div className="catalogue-toolbar">
          <div className="catalogue-search">
            <Search size={20} />
            <input
              aria-label="Search catalogue"
              value={q}
              maxLength={200}
              placeholder="Search products, brands or part numbers…"
              onChange={(e) =>
                void navigate({
                  search: (prev) => ({ ...prev, q: e.target.value || undefined }),
                  replace: true,
                })
              }
            />
            {q && (
              <button
                aria-label="Clear search"
                onClick={() => void navigate({ search: (prev) => ({ ...prev, q: undefined }) })}
              >
                <X size={18} />
              </button>
            )}
          </div>
          <button
            className="button light-outline mobile-filter-button"
            onClick={() => setFiltersOpen(!filtersOpen)}
            aria-expanded={filtersOpen}
          >
            <SlidersHorizontal size={18} /> Filters
          </button>
          <label className="sort-label">
            Sort by
            <select
              aria-label="Sort products"
              value={search.sort ?? "original"}
              onChange={(e) =>
                void navigate({ search: (prev) => ({ ...prev, sort: e.target.value }) })
              }
            >
              <option value="original">Catalogue order</option>
              <option value="name">Name: A–Z</option>
            </select>
          </label>
        </div>
        <div className="catalogue-layout">
          <aside className={`filter-sidebar ${filtersOpen ? "is-open" : ""}`}>
            <div className="filter-heading">
              <h2>
                <SlidersHorizontal size={17} /> Filters
              </h2>
              <Link to="/products">Reset all</Link>
            </div>
            <fieldset>
              <legend>Product category</legend>
              <label>
                <input
                  type="radio"
                  name="category"
                  checked={!category}
                  onChange={() =>
                    void navigate({ search: (prev) => ({ ...prev, category: undefined }) })
                  }
                />
                All components <span>{products.length}</span>
              </label>
              {categories.map((c) => (
                <label key={c.id}>
                  <input
                    type="radio"
                    name="category"
                    checked={category === c.id}
                    onChange={() =>
                      void navigate({ search: (prev) => ({ ...prev, category: c.id }) })
                    }
                  />
                  {c.name}
                  <span>{products.filter((p) => p.category === c.id).length}</span>
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>Brand</legend>
              <select
                aria-label="Filter by brand"
                value={brand}
                onChange={(e) =>
                  void navigate({
                    search: (prev) => ({ ...prev, brand: e.target.value || undefined }),
                  })
                }
              >
                <option value="">All brands</option>
                {brands.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </fieldset>
            <div className="filter-help">
              <h3>Not sure which part?</h3>
              <p>Send us your part number or system details.</p>
              <Link
                to="/contact"
                search={{ subject: "Help identifying a component" }}
                className="text-link"
              >
                Ask our team <ArrowUpRight size={16} />
              </Link>
            </div>
          </aside>
          <div className="catalogue-results">
            <div className="results-summary">
              <p>
                <strong>{results.length}</strong> components found{q && <> for “{q}”</>}
              </p>
              <span>SUPPLIED PRODUCT CATALOGUE</span>
            </div>
            {results.length ? (
              <div className="product-grid catalogue-grid">
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
                <CustomPartsCard />
              </div>
            ) : (
              <div className="empty-state">
                <CustomPartsCard />
                <Search size={32} />
                <h2>No matching components.</h2>
                <p>
                  Try another name or part number, or reset your filters.{" "}
                  {category === "cooling" && "Cooling system products have not yet been supplied."}
                </p>
                <Link to="/products" className="button primary">
                  Reset filters
                </Link>
              </div>
            )}
            <p className="catalog-note">
              Images are from your supplied archive. Names for unlabelled items are provisional.
              {import.meta.env.DEV
                ? " Demo prices are development examples, not confirmed offers. "
                : " Request current prices and availability for unpriced items. "}
              External reference prices are converted estimates, not Attestar offers; shipping,
              taxes and import costs are excluded. Confirm final prices and fitment.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
