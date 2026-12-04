import Image from "next/image";
import type { ProductSummary } from "@/lib/types";

type ProductCardProps = {
  product: ProductSummary;
  isPriority?: boolean;
};

export function ProductCard({ product, isPriority = false }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="relative aspect-square bg-zinc-100 dark:bg-zinc-800">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 310px, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-4"
          loading={isPriority ? "eager" : "lazy"}
          fetchPriority={isPriority ? "high" : "auto"}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-lg font-semibold">{product.title}</h2>
        <p className="mt-2 mb-4 text-sm text-zinc-600 dark:text-zinc-400">
          {product.description}
        </p>
        <p className="mt-auto font-medium">${product.price.toFixed(2)}</p>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Rating: {product.rating} · Stock: {product.stock}
        </p>
      </div>
    </article>
  );
}
