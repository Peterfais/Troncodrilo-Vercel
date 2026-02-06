"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice, placeholderImage } from "@/lib/utils";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    total,
    itemCount,
  } = useCart();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 transform transition-transform duration-300 ease-in-out border-l-4 border-cartoon-dark ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Cabecera */}
          <div className="flex items-center justify-between p-4 border-b-3 border-cartoon-dark bg-cartoon-yellow">
            <h2 className="text-xl font-extrabold text-cartoon-dark">
              Tu Carrito ({itemCount})
            </h2>
            <button
              onClick={closeCart}
              className="p-2 text-cartoon-dark hover:text-cartoon-red transition-colors"
              aria-label="Cerrar carrito"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🛒</div>
                <p className="text-gray-400 font-bold">
                  Tu carrito está vacío
                </p>
                <Link
                  href="/tienda"
                  onClick={closeCart}
                  className="inline-block mt-4 bg-cartoon-blue text-white font-bold py-2 px-6 rounded-xl border-2 border-cartoon-dark shadow-cartoon-hover hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                >
                  Ir a la tienda
                </Link>
              </div>
            ) : (
              <ul className="space-y-4">
                {items.map((item) => {
                  const key = item.variation
                    ? `${item.product.id}-${item.variation.id}`
                    : `${item.product.id}`;
                  const image =
                    item.variation?.image || item.product.images[0];
                  const price = item.variation
                    ? item.variation.price
                    : item.product.price;

                  return (
                    <li
                      key={key}
                      className="flex gap-4 p-3 bg-gray-50 rounded-xl border-2 border-gray-200"
                    >
                      {/* Imagen */}
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden border-2 border-cartoon-dark flex-shrink-0">
                        <Image
                          src={image?.src || placeholderImage(80, 80)}
                          alt={image?.alt || item.product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm text-cartoon-dark truncate">
                          {item.product.name}
                        </h3>

                        {/* Atributos seleccionados (talla, color, etc.) */}
                        {item.selectedAttributes && (
                          <div className="flex gap-2 mt-1">
                            {Object.entries(item.selectedAttributes).map(
                              ([name, value]) => (
                                <span
                                  key={name}
                                  className="text-xs bg-white px-2 py-0.5 rounded-full border border-gray-300"
                                >
                                  {name}: {value}
                                </span>
                              )
                            )}
                          </div>
                        )}

                        <p className="font-extrabold text-cartoon-dark mt-1">
                          {formatPrice(price)}
                        </p>

                        {/* Controles de cantidad */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1,
                                item.variation?.id
                              )
                            }
                            className="w-7 h-7 flex items-center justify-center bg-white border-2 border-cartoon-dark rounded-lg font-bold text-sm hover:bg-cartoon-red hover:text-white transition-colors"
                          >
                            -
                          </button>
                          <span className="font-bold text-sm w-6 text-center">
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
                            className="w-7 h-7 flex items-center justify-center bg-white border-2 border-cartoon-dark rounded-lg font-bold text-sm hover:bg-cartoon-green hover:text-white transition-colors"
                          >
                            +
                          </button>

                          <button
                            onClick={() =>
                              removeItem(item.product.id, item.variation?.id)
                            }
                            className="ml-auto text-gray-400 hover:text-cartoon-red transition-colors"
                            aria-label="Eliminar"
                          >
                            <svg
                              className="w-4 h-4"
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
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Footer con total y botón checkout */}
          {items.length > 0 && (
            <div className="p-4 border-t-3 border-cartoon-dark bg-gray-50">
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-cartoon-dark">Total</span>
                <span className="text-2xl font-extrabold text-cartoon-dark">
                  {formatPrice(total)}
                </span>
              </div>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="block w-full text-center py-3 px-4 bg-cartoon-green text-cartoon-dark font-extrabold text-lg rounded-xl border-3 border-cartoon-dark shadow-cartoon hover:shadow-cartoon-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase tracking-wider"
              >
                Finalizar Compra
              </Link>
              <Link
                href="/carrito"
                onClick={closeCart}
                className="block w-full text-center mt-2 py-2 text-sm font-bold text-gray-500 hover:text-cartoon-dark transition-colors"
              >
                Ver carrito completo
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
