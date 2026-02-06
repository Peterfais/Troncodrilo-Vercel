// ====================================
// API Route: /api/woocommerce/orders
// ====================================
// Crea un pedido en WooCommerce.
// El frontend envía los datos del formulario de checkout aquí,
// y este endpoint se encarga de comunicarse con WooCommerce.

import { NextRequest, NextResponse } from "next/server";
import { createOrder } from "@/lib/woocommerce";
import { isWooCommerceConfigured } from "@/lib/mock-data";
import type { WooCreateOrder } from "@/types/woocommerce";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validación básica
    if (!body.billing?.first_name || !body.billing?.email) {
      return NextResponse.json(
        { error: "Nombre y email son obligatorios" },
        { status: 400 }
      );
    }

    if (!body.line_items?.length) {
      return NextResponse.json(
        { error: "El carrito está vacío" },
        { status: 400 }
      );
    }

    // Si WooCommerce no está configurado, simular un pedido exitoso
    if (!isWooCommerceConfigured()) {
      const mockOrder = {
        id: Math.floor(Math.random() * 10000),
        status: "processing",
        total: "0.00",
        message:
          "Pedido de prueba (WooCommerce no configurado). Configura las variables de entorno para pedidos reales.",
      };

      return NextResponse.json(mockOrder, { status: 201 });
    }

    const orderData: WooCreateOrder = {
      payment_method: "cod", // Cash on delivery por defecto
      payment_method_title: "Pago contra reembolso",
      set_paid: false,
      billing: body.billing,
      shipping: body.billing, // Usar misma dirección por defecto
      line_items: body.line_items,
      customer_note: body.customer_note || "",
    };

    const order = await createOrder(orderData);

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Error al crear el pedido",
      },
      { status: 500 }
    );
  }
}
