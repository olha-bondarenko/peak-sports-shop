import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

// One full row on large screens, where the grid has 3 columns.
const PRIORITY_IMAGE_COUNT = 3;

type ProductGridProps = {
  products: Product[];
};

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            isPriority={index < PRIORITY_IMAGE_COUNT}
          />
        </li>
      ))}
    </ul>
  );
}
