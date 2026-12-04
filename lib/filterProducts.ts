import type { ProductFilters } from "./productFilters";
import { PAGE_SIZE } from "./productFilters";
import type { ProductSummary } from "./types";

export type FilterResult = {
  items: ProductSummary[];
  total: number;
  page: number;
  totalPages: number;
  pageSize: number;
};

function matchesSearch(product: ProductSummary, words: string[]): boolean {
  if (words.length === 0) return true;
  const haystack = `${product.title} ${product.brand ?? ""} ${product.category}`.toLowerCase();
  return words.every((word) => haystack.includes(word));
}

function comparator(sort: ProductFilters["sort"]): ((a: ProductSummary, b: ProductSummary) => number) | null {
  switch (sort) {
    case "price-asc":
      return (a, b) => a.price - b.price;
    case "price-desc":
      return (a, b) => b.price - a.price;
    case "rating":
      return (a, b) => b.rating - a.rating;
    case "name":
      return (a, b) => a.title.localeCompare(b.title, "en");
    case "relevance":
      return null; 
  }
}

export function filterProducts(
  products: ProductSummary[],
  filters: ProductFilters,
  pageSize: number = PAGE_SIZE,
): FilterResult {
  const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean);

  const matching = products.filter(
    (p) =>
      matchesSearch(p, words) &&
      (filters.category === null || p.category === filters.category) &&
      (filters.minPrice === null || p.price >= filters.minPrice) &&
      (filters.maxPrice === null || p.price <= filters.maxPrice),
  );

  const compare = comparator(filters.sort);
  const sorted = compare ? matching.sort(compare) : matching;

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, filters.page), totalPages);
  const start = (page - 1) * pageSize;

  return { items: sorted.slice(start, start + pageSize), total, page, totalPages, pageSize };
}

export type CategoryOption = {
  slug: string;
  count: number;
};

export function getCategories(products: ProductSummary[]): CategoryOption[] {
  const counts = new Map<string, number>();
  for (const p of products) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  return [...counts.entries()]
    .map(([slug, count]) => ({ slug, count }))
    .sort((a, b) => a.slug.localeCompare(b.slug, "en"));
}

export function paginationRange(page: number, totalPages: number): Array<number | "gap"> {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  const result: Array<number | "gap"> = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push("gap");
    result.push(p);
  });
  return result;
}
