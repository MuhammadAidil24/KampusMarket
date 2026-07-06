import type { Product } from "@/types/product";

const BASE_URL = "https://dummyjson.com";

type ProductsResponse = {
  products: Product[];
  total: number;
};

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products?limit=30`);

  if (!response.ok) {
    throw new Error(`Gagal mengambil produk (status ${response.status})`);
  }

  const data: ProductsResponse = await response.json();
  return data.products;
}

export async function fetchProductById(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error(`Produk tidak ditemukan (status ${response.status})`);
  }

  return response.json();
}
