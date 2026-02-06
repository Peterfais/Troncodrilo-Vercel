"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { WooProduct } from "@/types/woocommerce";
import { formatPrice, stripHtml, truncateText, placeholderImage } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: WooProduct;
}

const SIZES = ["S", "M", "L", "XL"];

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const mainImage = product.images[0];
  const hoverImage = product.images[1] || null;
  const isOutOfStock = product.stock_status === "outofstock";
  const [showSizeSelector, setShowSizeSelector] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  // Comprobar si el producto tiene atributo de talla
  const hasSizes = product.attributes.some(
    (attr) => attr.name.toLowerCase() === "talla" || attr.name.toLowerCase() === "size"
  );
  const sizeOptions =
    product.attributes.find(
      (attr) => attr.name.toLowerCase() === "talla" || attr.name.toLowerCase() === "size"
    )?.options || SIZES;

  function handleAddClick() {
    if (hasSizes) {
      setShowSizeSelector(true);
      setSelectedSize(null);
    } else {
      addItem(product);
      flashAdded();
    }
  }

  function handleSizeConfirm() {
    if (!selectedSize) return;
    addItem(product, 1, undefined, { Talla: selectedSize });
    setShowSizeSelector(false);
    setSelectedSize(null);
    flashAdded();
  }

  function flashAdded() {
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <div className="group bg-white border-3 border-cartoon-dark rounded-cartoon overflow-hidden shadow-cartoon hover:shadow-cartoon-lg hover:scale-[1.03] transition-all duration-300 relative">
      {/* Imagen con cambio en hover */}
      <Link href={`/producto/${product.slug}`} className="block relative aspect-square overflow-hidden bg-gray-50">
        {/* Imagen principal */}
        <Image
          src={mainImage?.src || placeholderImage(400, 400)}
          alt={mainImage?.alt || product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={`object-cover transition-opacity duration-500 ${
            hoverImage ? "group-hover:opacity-0" : "group-hover:scale-110 transition-transform"
          }`}
        />

        {/* Segunda imagen (modelo) - solo aparece en hover */}
        {hoverImage && (
          <Image
            src={hoverImage.src}
            alt={hoverImage.alt || `${product.name} - modelo`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {product.on_sale && (
            <span className="bg-cartoon-red text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-cartoon-dark shadow-cartoon-hover">
              OFERTA
            </span>
          )}
          {isOutOfStock && (
            <span className="bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-cartoon-dark">
              AGOTADO
            </span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <Link href={`/producto/${product.slug}`}>
          <h3 className="font-bold text-cartoon-dark text-lg leading-tight hover:text-cartoon-green transition-colors">
            {product.name}
          </h3>
        </Link>

        {product.short_description && (
          <p className="text-gray-500 text-sm mt-1">
            {truncateText(stripHtml(product.short_description), 60)}
          </p>
        )}

        {/* Precio */}
        <div className="mt-3 flex items-center gap-2">
          {product.on_sale && product.regular_price ? (
            <>
              <span className="text-gray-400 line-through text-sm">
                {formatPrice(product.regular_price)}
              </span>
              <span className="text-cartoon-red font-extrabold text-lg">
                {formatPrice(product.sale_price || product.price)}
              </span>
            </>
          ) : (
            <span className="text-cartoon-dark font-extrabold text-lg">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Botón añadir */}
        <button
          onClick={handleAddClick}
          disabled={isOutOfStock || justAdded}
          className={`mt-3 w-full py-2.5 px-4 rounded-xl font-bold text-sm uppercase tracking-wider border-2 border-cartoon-dark transition-all duration-200 ${
            isOutOfStock
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : justAdded
              ? "bg-cartoon-green text-white"
              : "bg-cartoon-green text-white shadow-cartoon-hover hover:bg-cartoon-brown hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
          }`}
        >
          {isOutOfStock ? "Agotado" : justAdded ? "Añadido ✓" : "Añadir al carrito"}
        </button>
      </div>

      {/* Popup selector de talla */}
      {showSizeSelector && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setShowSizeSelector(false)}
          />
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white border-3 border-cartoon-dark rounded-cartoon shadow-cartoon-lg p-6 w-full max-w-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-extrabold text-cartoon-dark">
                  Elige tu talla
                </h3>
                <button
                  onClick={() => setShowSizeSelector(false)}
                  className="text-gray-400 hover:text-cartoon-dark transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <p className="text-sm text-gray-500 mb-1 font-bold">{product.name}</p>
              <p className="text-lg font-extrabold text-cartoon-dark mb-4">
                {formatPrice(product.on_sale ? (product.sale_price || product.price) : product.price)}
              </p>

              <div className="grid grid-cols-4 gap-2 mb-5">
                {sizeOptions.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-xl border-2 font-bold text-sm transition-all ${
                      selectedSize === size
                        ? "border-cartoon-dark bg-cartoon-dark text-white scale-105"
                        : "border-gray-300 text-cartoon-dark hover:border-cartoon-dark"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <button
                onClick={handleSizeConfirm}
                disabled={!selectedSize}
                className={`w-full py-3 rounded-xl font-bold text-sm uppercase tracking-wider border-2 border-cartoon-dark transition-all ${
                  selectedSize
                    ? "bg-cartoon-green text-white shadow-cartoon-hover hover:bg-cartoon-brown hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px]"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                {selectedSize ? `Añadir talla ${selectedSize}` : "Selecciona una talla"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
