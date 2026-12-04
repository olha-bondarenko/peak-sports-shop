import Link from "next/link";
import { getSportsProducts } from "@/lib/api";
import { filterProducts } from "@/lib/filterProducts";
import { hasActiveFilters, parseProductFilters } from "@/lib/productFilters";
import type { RawSearchParams } from "@/lib/productFilters";
import { ProductGrid } from "./ProductGrid";
import { Pagination } from "./Pagination";

type ProductResultsProps = {
  searchParams: Promise<RawSearchParams>;
};

export async function ProductResults({ searchParams }: ProductResultsProps) {
  const filters = parseProductFilters(await searchParams);
  const result = filterProducts(await getSportsProducts(), filters);
  const from = (result.page - 1) * result.pageSize + 1;
  const to = from + result.items.length - 1;

  return (
    <section aria-label="Products">
      <p role="status" className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
        {result.total === 0
          ? "No products found"
          : `Showing ${from}–${to} of ${result.total} ${result.total === 1 ? "product" : "products"}`}
      </p>

      {result.total === 0 ? (
        <div className="rounded-lg border border-dashed border-zinc-300 py-16 text-center dark:border-zinc-700">
          <p className="mb-3 text-lg font-medium">No products match your filters.</p>
          {hasActiveFilters(filters) && (
            <Link href="/" className="font-medium text-blue-700 underline dark:text-blue-400">
              Clear all filters
            </Link>
          )}
        </div>
      ) : (
        <>
          <ProductGrid products={result.items} />
          <Pagination filters={filters} page={result.page} totalPages={result.totalPages} />
        </>
      )}
    </section>
  );
}
