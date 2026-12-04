"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import type { CategoryOption } from "@/lib/filterProducts";
import {
  formatCategory,
  hasActiveFilters,
  parseProductFilters,
  SORT_LABELS,
  SORT_OPTIONS,
} from "@/lib/productFilters";
import type { SortOption } from "@/lib/productFilters";
import { useUpdateSearchParams } from "@/hooks/useUpdateSearchParams";

const fieldClass =
  "h-10 rounded-md border border-zinc-300 bg-white px-3 dark:border-zinc-700 dark:bg-zinc-900";

export function FilterBar({ categories }: { categories: CategoryOption[] }) {
  const searchParams = useSearchParams();
  // The same parser as the server, so client and server always agree on what the URL means.
  const filters = parseProductFilters(Object.fromEntries(searchParams.entries()));
  const { update } = useUpdateSearchParams();

  function applyPrice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    update({
      minPrice: String(data.get("minPrice") ?? "").trim() || null,
      maxPrice: String(data.get("maxPrice") ?? "").trim() || null,
    });
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="flex flex-col gap-1">
        <label htmlFor="filter-category" className="text-sm font-medium">Category</label>
        <select
          id="filter-category"
          value={filters.category ?? ""}
          onChange={(e) => update({ category: e.target.value || null })}
          className={fieldClass}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {formatCategory(c.slug)} ({c.count})
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="filter-sort" className="text-sm font-medium">Sort by</label>
        <select
          id="filter-sort"
          value={filters.sort}
          onChange={(e) => {
            const sort = e.target.value as SortOption;
            update({ sort: sort === "relevance" ? null : sort });
          }}
          className={fieldClass}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option} value={option}>{SORT_LABELS[option]}</option>
          ))}
        </select>
      </div>

      <form
        key={`${filters.minPrice ?? ""}-${filters.maxPrice ?? ""}`}
        onSubmit={applyPrice}
        aria-label="Price range"
        className="flex items-end gap-2"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="filter-min" className="text-sm font-medium">Min $</label>
          <input id="filter-min" name="minPrice" type="number" min={0} step="1" inputMode="numeric"
            defaultValue={filters.minPrice ?? ""} className={`${fieldClass} w-24`} />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="filter-max" className="text-sm font-medium">Max $</label>
          <input id="filter-max" name="maxPrice" type="number" min={0} step="1" inputMode="numeric"
            defaultValue={filters.maxPrice ?? ""} className={`${fieldClass} w-24`} />
        </div>
        <button type="submit"
          className="h-10 rounded-md border border-zinc-300 px-4 font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800">
          Apply
        </button>
      </form>

      {hasActiveFilters(filters) && (
        <Link href="/" className="h-10 content-center px-2 font-medium text-blue-700 underline dark:text-blue-400">
          Clear filters
        </Link>
      )}
    </div>
  );
}
