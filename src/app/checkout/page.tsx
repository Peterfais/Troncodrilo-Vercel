"use client";

import { useState, type FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const shipping = total >= 50 ? 0 : 4.95;
  const grandTotal = total + shipping;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const form = new FormData(e.currentTarget);

    const orderData = {
      billing: {
        first_name: form.get("first_name") as string,
        last_name: form.get("last_name") as string,
        email: form.get("email") as string,
        phone: form.get("phone") as string,
        address_1: form.get("address_1") as string,
        address_2: form.get("address_2") as string,
        city: form.get("city") as string,
        state: form.get("state") as string,
        postcode: form.get("postcode") as string,
        country: form.get("country") as string || "ES",
      },
      line_items: items.map((item) => ({
        product_id: item.product.id,
        variation_id: item.variation?.id,
        quantity: item.quantity,
      })),
      customer_note: form.get("notes") as string,
    };

    try {
      const response = await fetch("/api/woocommerce/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Error al crear el pedido");
      }

      const order = await response.json();
      setOrderId(order.id);
      setOrderComplete(true);
      clearCart();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Error al procesar el pedido. Por favor, inténtalo de nuevo."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  // Pedido completado
  if (orderComplete) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="card-cartoon p-8 sm:p-12">
          <div className="text-7xl mb-6">🎉</div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-cartoon-dark mb-4">
            ¡Pedido realizado!
          </h1>
          {orderId && (
            <p className="text-gray-500 text-lg mb-2">
              Número de pedido: <span className="font-bold text-cartoon-dark">#{orderId}</span>
            </p>
          )}
          <p className="text-gray-500 mb-8">
            Recibirás un email de confirmación con los detalles de tu pedido.
          </p>
          <Link href="/tienda" className="btn-cartoon-primary">
            Seguir comprando
          </Link>
        </div>
      </div>
    );
  }

  // Carrito vacío
  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="text-7xl mb-6">🛒</div>
        <h1 className="font-display text-3xl font-extrabold text-cartoon-dark mb-4">
          Tu carrito está vacío
        </h1>
        <Link href="/tienda" className="btn-cartoon-primary">
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-cartoon-dark mb-8">
        Checkout
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulario */}
          <div className="lg:col-span-2 space-y-6">
            {/* Datos personales */}
            <div className="card-cartoon p-6">
              <h2 className="text-lg font-extrabold text-cartoon-dark mb-4">
                Datos personales
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-cartoon-dark mb-1">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    name="first_name"
                    required
                    className="input-cartoon"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-cartoon-dark mb-1">
                    Apellidos *
                  </label>
                  <input
                    type="text"
                    name="last_name"
                    required
                    className="input-cartoon"
                    placeholder="Tus apellidos"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-cartoon-dark mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="input-cartoon"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-cartoon-dark mb-1">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className="input-cartoon"
                    placeholder="+34 600 000 000"
                  />
                </div>
              </div>
            </div>

            {/* Dirección de envío */}
            <div className="card-cartoon p-6">
              <h2 className="text-lg font-extrabold text-cartoon-dark mb-4">
                Dirección de envío
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-cartoon-dark mb-1">
                    Dirección *
                  </label>
                  <input
                    type="text"
                    name="address_1"
                    required
                    className="input-cartoon"
                    placeholder="Calle, número, piso..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-cartoon-dark mb-1">
                    Dirección (línea 2)
                  </label>
                  <input
                    type="text"
                    name="address_2"
                    className="input-cartoon"
                    placeholder="Apartamento, portal, etc. (opcional)"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-cartoon-dark mb-1">
                      Ciudad *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      className="input-cartoon"
                      placeholder="Madrid"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-cartoon-dark mb-1">
                      Provincia *
                    </label>
                    <input
                      type="text"
                      name="state"
                      required
                      className="input-cartoon"
                      placeholder="Madrid"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-cartoon-dark mb-1">
                      Código postal *
                    </label>
                    <input
                      type="text"
                      name="postcode"
                      required
                      className="input-cartoon"
                      placeholder="28001"
                    />
                  </div>
                </div>
                <input type="hidden" name="country" value="ES" />
              </div>
            </div>

            {/* Notas */}
            <div className="card-cartoon p-6">
              <h2 className="text-lg font-extrabold text-cartoon-dark mb-4">
                Notas del pedido
              </h2>
              <textarea
                name="notes"
                rows={3}
                className="input-cartoon resize-none"
                placeholder="¿Alguna indicación especial? (opcional)"
              />
            </div>
          </div>

          {/* Resumen del pedido */}
          <div className="lg:col-span-1">
            <div className="card-cartoon p-6 sticky top-24">
              <h2 className="text-lg font-extrabold text-cartoon-dark mb-4">
                Tu pedido
              </h2>

              <ul className="space-y-3 mb-4">
                {items.map((item) => {
                  const price = item.variation
                    ? item.variation.price
                    : item.product.price;

                  return (
                    <li
                      key={
                        item.variation
                          ? `${item.product.id}-${item.variation.id}`
                          : item.product.id
                      }
                      className="flex justify-between text-sm"
                    >
                      <span className="text-gray-600">
                        {item.product.name} x{item.quantity}
                      </span>
                      <span className="font-bold">
                        {formatPrice(parseFloat(price) * item.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t-2 border-gray-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Envío</span>
                  <span className="font-bold text-cartoon-green">
                    {shipping === 0 ? "Gratis" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="pt-3 border-t-2 border-gray-100 flex justify-between">
                  <span className="font-extrabold text-cartoon-dark text-xl">
                    Total
                  </span>
                  <span className="font-extrabold text-cartoon-dark text-xl">
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-50 border-2 border-cartoon-red rounded-xl text-cartoon-red text-sm font-bold">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn-cartoon-primary w-full mt-6 ${
                  isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isSubmitting ? "Procesando..." : "Confirmar Pedido"}
              </button>

              <p className="text-xs text-gray-400 mt-3 text-center">
                Al confirmar, aceptas nuestras condiciones de venta.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
