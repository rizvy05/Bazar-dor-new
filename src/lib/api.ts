import type { Category, Product } from "./types";

const API_BASE = "https://api.abcz.workers.dev/api/bazardor";

export const PRODUCTS_API = `${API_BASE}/products`;
export const CATEGORIES_API = `${API_BASE}/categories`;

function unwrapList<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (
    payload &&
    typeof payload === "object" &&
    Array.isArray((payload as { data?: unknown }).data)
  ) {
    return (payload as { data: T[] }).data;
  }
  return [];
}

async function fetchList<T>(url: string): Promise<T[]> {
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    return unwrapList<T>(await res.json());
  } catch (error) {
    console.error(`Failed to fetch ${url}:`, error);
    return [];
  }
}

export function getProducts(): Promise<Product[]> {
  return fetchList<Product>(PRODUCTS_API);
}

export function getCategories(): Promise<Category[]> {
  return fetchList<Category>(CATEGORIES_API);
}
