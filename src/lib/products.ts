// ====================================
// Capa de datos de productos
// ====================================
// Esta capa abstrae la fuente de datos. Si WooCommerce está configurado,
// usa la API real. Si no, usa datos mock para desarrollo.

import type { WooProduct, WooCategory } from "@/types/woocommerce";
import { isWooCommerceConfigured, MOCK_PRODUCTS, MOCK_CATEGORIES } from "./mock-data";
import * as woo from "./woocommerce";

export async function getProducts(params?: {
  per_page?: number;
  page?: number;
  category?: number;
  search?: string;
  on_sale?: boolean;
  featured?: boolean;
}): Promise<WooProduct[]> {
  if (!isWooCommerceConfigured()) {
    let products = [...MOCK_PRODUCTS];

    if (params?.search) {
      const search = params.search.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.short_description.toLowerCase().includes(search)
      );
    }

    if (params?.on_sale) {
      products = products.filter((p) => p.on_sale);
    }

    if (params?.category) {
      products = products.filter((p) =>
        p.categories.some((c) => c.id === params.category)
      );
    }

    const perPage = params?.per_page || 12;
    const page = params?.page || 1;
    return products.slice((page - 1) * perPage, page * perPage);
  }

  return woo.getProducts(params);
}

export async function getProduct(slug: string): Promise<WooProduct | null> {
  if (!isWooCommerceConfigured()) {
    return MOCK_PRODUCTS.find((p) => p.slug === slug) || null;
  }

  try {
    return await woo.getProduct(slug);
  } catch {
    return null;
  }
}

export async function getCategories(): Promise<WooCategory[]> {
  if (!isWooCommerceConfigured()) {
    return MOCK_CATEGORIES;
  }

  return woo.getCategories();
}

export async function getFeaturedProducts(): Promise<WooProduct[]> {
  if (!isWooCommerceConfigured()) {
    return MOCK_PRODUCTS.slice(0, 4);
  }

  return woo.getFeaturedProducts();
}

export async function getRelatedProducts(
  productId: number
): Promise<WooProduct[]> {
  if (!isWooCommerceConfigured()) {
    return MOCK_PRODUCTS.filter((p) => p.id !== productId).slice(0, 4);
  }

  // Obtener el producto para saber sus related_ids
  const product = await woo.getProduct(productId);
  if (!product.related_ids?.length) return [];

  return woo.getProducts({
    per_page: 4,
  });
}
