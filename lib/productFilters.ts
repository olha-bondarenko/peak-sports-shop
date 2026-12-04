// Everything about filters in the URL: which params exist, how to read them safely,
// and how to write them back. Plain functions (no React, no Next.js), so they run on
// the server AND in client components, and are easy to unit test.

export const SORT_OPTIONS = ["relevance", "price-asc", "price-desc", "rating", "name"] as const;
export type SortOption = (typeof SORT_OPTIONS)[number];

export const SORT_LABELS: Record<SortOption, string> = {
  relevance: "Recommended",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  rating: "Best rated",
  name: "Name A–Z",
};

/** 12 = 4 full rows in the 3-column grid. */
export const PAGE_SIZE = 12;

export type ProductFilters = {
  q: string;
  category: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  sort: SortOption;
  page: number;
};

export const DEFAULT_FILTERS: ProductFilters = {
  q: "",
  category: null,
  minPrice: null,
  maxPrice: null,
  sort: "relevance",
  page: 1,
};

export type RawSearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function parsePrice(value: string | undefined): number | null {
  if (value === undefined || value.trim() === "") return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

function isSortOption(value: string | undefined): value is SortOption {
  return SORT_OPTIONS.includes(value as SortOption);
}

export function parseProductFilters(raw: RawSearchParams): ProductFilters {
  const q = (first(raw.q) ?? "").trim().slice(0, 100);
  const category = first(raw.category)?.trim() || null;
  let minPrice = parsePrice(first(raw.minPrice));
  let maxPrice = parsePrice(first(raw.maxPrice));
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }
  const sortParam = first(raw.sort);
  const sort = isSortOption(sortParam) ? sortParam : DEFAULT_FILTERS.sort;
  const pageNumber = Number.parseInt(first(raw.page) ?? "1", 10);
  const page = Number.isFinite(pageNumber) && pageNumber >= 1 ? pageNumber : 1;

  return { q, category, minPrice, maxPrice, sort, page };
}

export function toSearchParams(filters: Partial<ProductFilters>): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.minPrice != null) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice != null) params.set("maxPrice", String(filters.maxPrice));
  if (filters.sort && filters.sort !== DEFAULT_FILTERS.sort) params.set("sort", filters.sort);
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));
  return params;
}

export function hrefWith(filters: ProductFilters, changes: Partial<ProductFilters>, pathname = "/"): string {
  const qs = toSearchParams({ ...filters, ...changes }).toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

export function hasActiveFilters(filters: ProductFilters): boolean {
  return (
    filters.q !== "" ||
    filters.category !== null ||
    filters.minPrice !== null ||
    filters.maxPrice !== null ||
    filters.sort !== DEFAULT_FILTERS.sort
  );
}

export function formatCategory(slug: string): string {
  const words = slug.replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
