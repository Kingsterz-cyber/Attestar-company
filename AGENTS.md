<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Website architecture
- Keep the supplied product metadata and asset imports in src/lib/catalog.ts; search and category counts use this single source so catalogue paths agree.
- Keep site navigation and footer in the root layout; content pages remain separate file routes for direct links and discoverability.
- Product detail routes use products_.$id.tsx to avoid nesting under the catalogue UI.
- Keep colors and layout styles in src/styles.css using semantic oklch tokens; the final Attestar theme blocks override earlier layers, so palette changes go there.
- Redesigned homepage sections live in src/components/home/home-sections.tsx with `ax-` prefixed classes, so they never collide with the older preserved section styles.
- Contact submissions use a validated server function and a private Cloud table; no public submission read path exists.
- Keep the support-topic controls and enquiry UI in src/components/contact-experience.tsx, shared by the homepage and contact route so both submission paths remain consistent.
- Filter cross-references come only from the Cloud table filter_cross_references (verified rows with a source) plus exact catalogue part matches; the lookup never generates or guesses alternatives.
- Transcribe only clearly readable product labels into catalogue metadata and retain the supplied filename as evidence; an image identifying a part does not verify interchangeability.
- Review approval and copy live in src/lib/customer-reviews.ts; samples remain visibly labelled and never add ratings or review schema.

- Theme preference uses the existing root dark class and an early head script; keep order drafts separate from theme preference.

## SEO architecture
- Extend pageHead in src/lib/site.ts for leaf metadata and query-free absolute canonical URLs using the owner-confirmed production origin; root head holds only sitewide defaults and Organization/WebSite data to avoid duplicate page identity.
- Product structured data uses catalogue identifiers and descriptions, never indicative/demo offers or unverified availability and reviews; missing product content is noindex.
- Keep sitemap and robots references aligned with the owner-confirmed production origin and all catalogue product paths; omit lastmod without authoritative page-specific timestamps.

## Order enquiries
- Mount the shared OrderProvider in the root; temporary visitor drafts hydrate from browser storage, while submitted enquiries use the existing private Cloud submission function.
- Pricing lives only in catalogue metadata; order calculations use src/lib/order.ts and exclude demonstration/reference prices from confirmed totals. External references retain source, currency, conversion and date; never infer local offers or stock.
