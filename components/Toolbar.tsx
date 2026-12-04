import { getSportsProducts } from "@/lib/api";
import { getCategories } from "@/lib/filterProducts";
import { FilterBar } from "./FilterBar";
import { SearchBox } from "./SearchBox";

export async function Toolbar() {
  const categories = getCategories(await getSportsProducts());
  return (
    <div className="mb-6 flex flex-wrap items-end gap-4">
      <SearchBox />
      <FilterBar categories={categories} />
    </div>
  );
}

export function ToolbarSkeleton() {
  return (
    <div aria-hidden="true" className="mb-6 flex flex-wrap items-end gap-4 motion-safe:animate-pulse">
      {["w-72", "w-48", "w-44", "w-64"].map((width) => (
        <div key={width} className="flex flex-col gap-1">
          <div className="h-5 w-16 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className={`h-10 rounded-md bg-zinc-200 dark:bg-zinc-800 ${width}`} />
        </div>
      ))}
    </div>
  );
}
