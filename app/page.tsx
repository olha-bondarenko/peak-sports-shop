import { Suspense } from "react";
import { FiltersTransitionProvider, PendingResults } from "@/components/FiltersTransition";
import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";
import { ProductResults } from "@/components/ProductResults";
import { Toolbar, ToolbarSkeleton } from "@/components/Toolbar";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-5xl px-6 py-12">
        <h1 className="mb-8 text-3xl font-bold">Products</h1>

        <FiltersTransitionProvider>
          <Suspense fallback={<ToolbarSkeleton />}>
            <Toolbar />
          </Suspense>

          <Suspense fallback={<ProductGridSkeleton count={12} />}>
            <PendingResults>
              <ProductResults searchParams={searchParams} />
            </PendingResults>
          </Suspense>
        </FiltersTransitionProvider>
      </main>
    </div>
  );
}
