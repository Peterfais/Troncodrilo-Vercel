// ====================================
// Cliente API de WooCommerce
// ====================================
// Este archivo se conecta a la API REST de WooCommerce.
// WooCommerce expone una API REST que podemos consumir desde Next.js
// para obtener productos, crear pedidos, etc.
//
// IMPORTANTE: Las credenciales de WooCommerce NUNCA deben estar en el frontend.
// Por eso usamos Route Handlers de Next.js (carpeta api/) como intermediario.

import type {
  WooProduct,
  WooCategory,
  WooCreateOrder,
  WooOrder,
  WooVariation,
} from "@/types/woocommerce";

// Variables de entorno del servidor (solo accesibles en el backend de Next.js)
const WOOCOMMERCE_URL = process.env.WOOCOMMERCE_URL || "";
const CONSUMER_KEY = process.env.WOOCOMMERCE_CONSUMER_KEY || "";
const CONSUMER_SECRET = process.env.WOOCOMMERCE_CONSUMER_SECRET || "";

const BASE_URL = `${WOOCOMMERCE_URL}/wp-json/wc/v3`;

// Función base para hacer peticiones a la API de WooCommerce
async function wooFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  // WooCommerce usa autenticación Basic con consumer_key y consumer_secret
  const credentials = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString("base64");

  const url = `${BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
    // Revalidar cada 60 segundos para tener datos frescos
    next: { revalidate: 60, ...((options as { next?: object }).next || {}) },
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `WooCommerce API error: ${response.status} ${response.statusText} - ${errorBody}`
    );
  }

  return response.json();
}

// ====================================
// Funciones de Productos
// ====================================

export async function getProducts(params?: {
  per_page?: number;
  page?: number;
  category?: number;
  search?: string;
  orderby?: string;
  order?: "asc" | "desc";
  on_sale?: boolean;
  featured?: boolean;
}): Promise<WooProduct[]> {
  const searchParams = new URLSearchParams();

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.set(key, String(value));
      }
    });
  }

  // Por defecto pedir 12 productos
  if (!searchParams.has("per_page")) {
    searchParams.set("per_page", "12");
  }

  const query = searchParams.toString();
  return wooFetch<WooProduct[]>(`/products${query ? `?${query}` : ""}`);
}

export async function getProduct(idOrSlug: string | number): Promise<WooProduct> {
  // Si es un número, buscar por ID directamente
  if (typeof idOrSlug === "number" || /^\d+$/.test(String(idOrSlug))) {
    return wooFetch<WooProduct>(`/products/${idOrSlug}`);
  }

  // Si es un slug, buscar por slug
  const products = await wooFetch<WooProduct[]>(
    `/products?slug=${encodeURIComponent(String(idOrSlug))}`
  );

  if (products.length === 0) {
    throw new Error(`Producto no encontrado: ${idOrSlug}`);
  }

  return products[0];
}

export async function getProductVariations(
  productId: number
): Promise<WooVariation[]> {
  return wooFetch<WooVariation[]>(`/products/${productId}/variations`);
}

export async function getFeaturedProducts(): Promise<WooProduct[]> {
  return getProducts({ featured: true, per_page: 8 });
}

export async function getOnSaleProducts(): Promise<WooProduct[]> {
  return getProducts({ on_sale: true, per_page: 8 });
}

// ====================================
// Funciones de Categorías
// ====================================

export async function getCategories(): Promise<WooCategory[]> {
  return wooFetch<WooCategory[]>("/products/categories?per_page=100&hide_empty=true");
}

export async function getCategory(idOrSlug: string | number): Promise<WooCategory> {
  if (typeof idOrSlug === "number" || /^\d+$/.test(String(idOrSlug))) {
    return wooFetch<WooCategory>(`/products/categories/${idOrSlug}`);
  }

  const categories = await wooFetch<WooCategory[]>(
    `/products/categories?slug=${encodeURIComponent(String(idOrSlug))}`
  );

  if (categories.length === 0) {
    throw new Error(`Categoría no encontrada: ${idOrSlug}`);
  }

  return categories[0];
}

// ====================================
// Funciones de Pedidos
// ====================================

export async function createOrder(orderData: WooCreateOrder): Promise<WooOrder> {
  return wooFetch<WooOrder>("/orders", {
    method: "POST",
    body: JSON.stringify(orderData),
    next: { revalidate: 0 }, // No cachear pedidos
  });
}

export async function getOrder(orderId: number): Promise<WooOrder> {
  return wooFetch<WooOrder>(`/orders/${orderId}`, {
    next: { revalidate: 0 },
  });
}
