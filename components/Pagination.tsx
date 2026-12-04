import Link from "next/link";
import { paginationRange } from "@/lib/filterProducts";
import { hrefWith } from "@/lib/productFilters";
import type { ProductFilters } from "@/lib/productFilters";

type PaginationProps = {
  filters: ProductFilters;
  page: number;
  totalPages: number;
};

const itemClass = "inline-flex h-10 min-w-10 items-center justify-center rounded-md px-3";

export function Pagination({ filters, page, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;
  const href = (p: number) => hrefWith(filters, { page: p });

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-3">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className={`${itemClass} hover:bg-zinc-100 dark:hover:bg-zinc-800`}>
          ← Previous
        </Link>
      ) : (
        <span aria-disabled="true" className={`${itemClass} text-zinc-400`}>← Previous</span>
      )}

      <ol className="flex gap-1">
        {paginationRange(page, totalPages).map((p, i) =>
          p === "gap" ? (
            <li key={`gap-${i}`} aria-hidden="true" className={itemClass}>…</li>
          ) : (
            <li key={p}>
              <Link
                href={href(p)}
                aria-current={p === page ? "page" : undefined}
                aria-label={`Page ${p}`}
                className={`${itemClass} ${
                  p === page
                    ? "bg-zinc-900 font-semibold text-white dark:bg-white dark:text-zinc-900"
                    : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {p}
              </Link>
            </li>
          ),
        )}
      </ol>

      {page < totalPages ? (
        <Link href={href(page + 1)} rel="next" className={`${itemClass} hover:bg-zinc-100 dark:hover:bg-zinc-800`}>
          Next →
        </Link>
      ) : (
        <span aria-disabled="true" className={`${itemClass} text-zinc-400`}>Next →</span>
      )}
    </nav>
  );
}
