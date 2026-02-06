// ====================================
// API Route: /api/woocommerce/products
// ====================================
// Este endpoint actúa como proxy entre el frontend y WooCommerce.
// Así las credenciales de WooCommerce nunca se exponen al navegador.

import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/products";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const products = await getProducts({
      per_page: parseInt(searchParams.get("per_page") || "12"),
      page: parseInt(searchParams.get("page") || "1"),
      search: searchParams.get("search") || undefined,
      category: searchParams.get("category")
        ? parseInt(searchParams.get("category")!)
        : undefined,
      on_sale: searchParams.get("on_sale") === "true" || undefined,
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Error al obtener los productos" },
      { status: 500 }
    );
  }
}
