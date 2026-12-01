import { cacheLife } from "next/cache";
import type { Product } from "./types";

const API_URL = 'https://dummyjson.com/products/category/sports-accessories';

type ProductsResponse = {
  products: Product[];
};

export const getSportsProducts = async (): Promise<Product[]> => {
  'use cache';
  cacheLife('hours');

  // limit=0 returns every product in the category; the API returns only 30 by default.
  const response = await fetch(`${API_URL}?limit=0`);
  if (!response.ok) {
    throw new Error(`Failed to fetch products: HTTP ${response.status}`);
  }

  const data: ProductsResponse = await response.json();
  return data.products;
};