"use client";

import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { useCart } from "@/context/CartContext";
import { formatPrice, placeholderImage } from "@/lib/utils";

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, clearCart, total, itemCount } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="text-7xl mb-6">🛒</div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-cartoon-dark mb-4">
          Tu carrito está vacío
        </h1>
        <p className="text-gray-500 text-lg mb-8">
          Parece que aún no has encontrado tu camiseta ideal.
        </p>
        <Link href="/tienda" className="btn-cartoon-primary text-lg">
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-cartoon-dark mb-8">
        Tu Carrito ({itemCount} {itemCount === 1 ? "artículo" : "artículos"})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista de items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const key = item.variation
              ? `${item.product.id}-${item.variation.id}`
              : `${item.product.id}`;
            const image = item.variation?.image || item.product.images[0];
            const price = item.variation
              ? item.variation.price
              : item.product.price;

            return (
              <div
                key={key}
                className="card-cartoon flex gap-4 sm:gap-6 p-4"
              >
                {/* Imagen */}
                <Link
                  href={`/producto/${item.product.slug}`}
                  className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden border-2 border-cartoon-dark flex-shrink-0"
                >
                  <Image
                    src={image?.src || placeholderImage(128, 128)}
                    alt={image?.alt || item.product.name}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link href={`/producto/${item.product.slug}`}>
                    <h3 className="font-bold text-cartoon-dark text-lg hover:text-cartoon-pink transition-colors">
                      {item.product.name}
                    </h3>
                  </Link>

                  {item.selectedAttributes && (
                    <div className="flex gap-2 mt-1">
                      {Object.entries(item.selectedAttributes).map(
                        ([name, value]) => (
                          <span
                            key={name}
                            className="text-xs bg-gray-100 px-2 py-1 rounded-full border border-gray-200 font-bold"
                          >
                            {name}: {value}
                          </span>
                        )
                      )}
                    </div>
                  )}

                  <p className="font-extrabold text-cartoon-dark text-xl mt-2">
                    {formatPrice(price)}
                  </p>

                  <div className="flex items-center gap-4 mt-3">
                    {/* Cantidad */}
                    <div className="flex items-center border-2 border-cartoon-dark rounded-lg overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity - 1,
                            item.variation?.id
                          )
                        }
                        className="px-3 py-1 font-bold hover:bg-gray-100 transition-colors"
                      >
                        -
                      </button>
                      <span className="px-4 py-1 font-bold border-x-2 border-cartoon-dark">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity + 1,
                            item.variation?.id
                          )
                        }
                        className="px-3 py-1 font-bold hover:bg-gray-100 transition-colors"
                      >
                        +
                      </button>
                    </div>

                    {/* Subtotal */}
                    <span className="text-gray-500 text-sm">
                      Subtotal:{" "}
                      <span className="font-bold text-cartoon-dark">
                        {formatPrice(parseFloat(price) * item.quantity)}
                      </span>
                    </span>

                    {/* Eliminar */}
                    <button
                      onClick={() =>
                        removeItem(item.product.id, item.variation?.id)
                      }
                      className="ml-auto text-gray-400 hover:text-cartoon-red transition-colors"
                      aria-label="Eliminar"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          <button
            onClick={clearCart}
            className="text-sm text-gray-400 hover:text-cartoon-red transition-colors font-bold"
          >
            Vaciar carrito
          </button>
        </div>

        {/* Resumen */}
        <div className="lg:col-span-1">
          <div className="card-cartoon p-6 sticky top-24">
            <h2 className="text-xl font-extrabold text-cartoon-dark mb-4">
              Resumen
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-bold">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Envío</span>
                <span className="font-bold text-cartoon-green">
                  {total >= 50 ? "Gratis" : formatPrice(4.95)}
                </span>
              </div>
              {total < 50 && (
                <p className="text-xs text-gray-400 bg-gray-50 p-2 rounded-lg">
                  Envío gratis a partir de 50,00 €. Te faltan{" "}
                  <span className="font-bold text-cartoon-dark">
                    {formatPrice(50 - total)}
                  </span>
                </p>
              )}
              <div className="pt-3 border-t-2 border-gray-100 flex justify-between">
                <span className="font-extrabold text-cartoon-dark text-lg">
                  Total
                </span>
                <span className="font-extrabold text-cartoon-dark text-lg">
                  {formatPrice(total >= 50 ? total : total + 4.95)}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="btn-cartoon-primary w-full text-center mt-6 block"
            >
              Finalizar Compra
            </Link>

            <Link
              href="/tienda"
              className="block text-center mt-3 text-sm text-gray-500 hover:text-cartoon-dark transition-colors font-bold"
            >
              Seguir comprando
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
