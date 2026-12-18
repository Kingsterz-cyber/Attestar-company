import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { ArrowUpRight, BadgeCheck, MessageCircle, Search } from "lucide-react";
import { useState } from "react";
import { PageIntro } from "../components/page-intro";
import { lookupFilter } from "../lib/filter-lookup.functions";
import { pageHead } from "../lib/site";
import { whatsappUrl } from "../lib/whatsapp";

const lookupQuery = (q: string) =>
  queryOptions({
    queryKey: ["filter-lookup", q],
    queryFn: () => lookupFilter({ data: { q } }),
  });

export const Route = createFileRoute("/filter-lookup")({
  validateSearch: z.object({ q: z.string().optional() }),
  loaderDeps: ({ search }) => ({ q: (search.q ?? "").trim().slice(0, 80) }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(lookupQuery(deps.q)),
  head: () =>
    pageHead(
      "Generator Filter Cross-Reference Lookup Rwanda",
      "Look up generator oil, fuel and air filter part numbers. Find exact catalogue matches and sourced cross-references when available, or ask Attestar for assistance in Rwanda.",
      "/filter-lookup",
      { breadcrumb: "Filter cross-reference" },
    ),
  component: FilterLookup,
  errorComponent: LookupError,
  notFoundComponent: () => (
    <section className="section container">
      <p>This lookup could not be found.</p>
    </section>
  ),
});

function LookupError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <section className="section container">
      <h2>The filter lookup didn’t load.</h2>
      <button
        type="button"
        className="button primary"
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        Try again
      </button>
    </section>
  );
}

function FilterLookup() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const q = (search.q ?? "").trim().slice(0, 80);
  const [value, setValue] = useState(q);
  const { data } = useSuspenseQuery(lookupQuery(q));
  const hasResults = data.references.length > 0 || data.catalogueMatches.length > 0;

  return (
    <>
      <PageIntro
        eyebrow="FILTER CROSS-REFERENCE"
        title={
          <>
            Find the Right Filter
            <br />
            <span>for Your Generator.</span>
          </>
        }
        description="Search using a known filter part number. We only show alternatives our team has verified."
      />
      <section className="section ax-lookup">
        <div className="container ax-lookup-inner">
          <form
            className="ax-filter-form"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              const next = value.trim();
              navigate({ to: ".", search: next ? { q: next } : {} });
            }}
          >
            <label className="ax-filter-input">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Filter part number</span>
              <input
                value={value}
                maxLength={80}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Enter a filter part number, e.g. P555095"
                autoComplete="off"
              />
            </label>
            <button type="submit" className="ax-btn ax-btn-teal">
              Search Filters
            </button>
          </form>

          {q && (
            <div className="ax-lookup-results" aria-live="polite">
              <p className="ax-lookup-summary">
                Results for <strong className="numeric">{q}</strong>
              </p>

              {data.error && <p className="form-error">{data.error}</p>}

              {data.references.length > 0 && (
                <div className="ax-ref-list">
                  {data.references.map((ref) => (
                    <article className="ax-ref-card" key={ref.id}>
                      <div>
                        <span className="ax-label">Searched part</span>
                        <strong className="numeric">{ref.partNumber}</strong>
                        {ref.partBrand && <small>{ref.partBrand}</small>}
                      </div>
                      <div>
                        <span className="ax-label">Verified alternative</span>
                        <strong className="numeric">{ref.compatiblePartNumber}</strong>
                        {ref.compatibleBrand && <small>{ref.compatibleBrand}</small>}
                      </div>
                      <div className="ax-ref-meta">
                        {ref.filterType && <span>{ref.filterType}</span>}
                        <span>
                          <BadgeCheck size={14} aria-hidden="true" /> Verified: {ref.verifiedSource}
                        </span>
                        {ref.notes && <p>{ref.notes}</p>}
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {data.catalogueMatches.length > 0 && (
                <div className="ax-catalogue-match">
                  <span className="ax-label">In our catalogue</span>
                  {data.catalogueMatches.map((p) => (
                    <Link key={p.id} to="/products/$id" params={{ id: p.id }} className="text-link">
                      {p.brand ? `${p.brand} ` : ""}
                      {p.name} · {p.part} <ArrowUpRight size={15} />
                    </Link>
                  ))}
                </div>
              )}

              {!hasResults && !data.error && (
                <div className="ax-no-match">
                  <h2>No verified match yet.</h2>
                  <p>
                    We don’t have a verified alternative for this part number. Send it to our team
                    and we’ll check compatibility with you before you buy.
                  </p>
                </div>
              )}

              <div className="ax-lookup-help">
                <a
                  className="ax-btn ax-btn-teal"
                  href={whatsappUrl(
                    `Hello Attestar, please help me find a compatible filter for part number ${q}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} /> Ask on WhatsApp
                </a>
                <Link
                  to="/contact"
                  search={{ subject: `Filter cross-reference request: ${q}` }}
                  className="ax-btn ax-btn-ghost-dark"
                >
                  Request assistance <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          )}

          <p className="ax-lookup-note">
            Always confirm fitment with your engine or generator model. Results are requests for
            assistance, not confirmed orders.
          </p>
        </div>
      </section>
    </>
  );
}
