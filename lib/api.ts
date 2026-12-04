import { cacheLife } from "next/cache";
import type { ProductSummary } from "./types";

const API_URL = "https://dummyjson.com/products";

const FIELDS = ["title", "description", "brand", "category", "price", "rating", "stock", "thumbnail"];

export const SPORTS_CATEGORIES = [
  "sports-accessories",
  "mens-shoes",
  "womens-shoes",
  "mens-shirts",
  "tops",
  "mens-watches",
  "womens-watches",
  "sunglasses",
];

type ProductsResponse = {
  products: ProductSummary[];
};

export const getSportsProducts = async (): Promise<ProductSummary[]> => {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${API_URL}?limit=0&select=${FIELDS.join(",")}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch products: HTTP ${response.status}`);
  }

  const data: ProductsResponse = await response.json();
  return data.products.filter((product) => SPORTS_CATEGORIES.includes(product.category));
};
