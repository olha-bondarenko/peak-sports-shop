import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";

export default function Loading() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-5xl px-6 py-12">
        <h1 className="mb-8 text-3xl font-bold">Products</h1>
        <ProductGridSkeleton />
      </main>
    </div>
  );
}
