import { products, type Product } from "./catalog";

/** Part numbers are compared without spaces, dashes or dots, and case-insensitively. */
export function normalizePartNumber(value: string) {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export type FilterReference = {
  id: string;
  partNumber: string;
  partBrand: string;
  compatiblePartNumber: string;
  compatibleBrand: string;
  filterType: string;
  notes: string;
  verifiedSource: string;
};

export type FilterLookupResult = {
  query: string;
  references: FilterReference[];
  catalogueMatches: Pick<Product, "id" | "name" | "part" | "brand">[];
  error?: string;
};

/** Exact part-number matches from the supplied catalogue's filter category only. */
export function catalogueFilterMatches(query: string) {
  const key = normalizePartNumber(query);
  if (!key) return [];
  return products
    .filter((p) => p.category === "filters" || p.category === "lubrication" || p.category === "fuel")
    .filter((p) => p.part && normalizePartNumber(p.part) === key)
    .map(({ id, name, part, brand }) => ({ id, name, part, brand }));
}
