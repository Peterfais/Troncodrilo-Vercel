"use client";

import { useState } from "react";
import Image from "next/image";
import type { WooProduct } from "@/types/woocommerce";
import { formatPrice, stripHtml, placeholderImage } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

interface ProductDetailProps {
  product: WooProduct;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedAttributes, setSelectedAttributes] = useState<
    Record<string, string>
  >({});
  const [addedToCart, setAddedToCart] = useState(false);

  const isOutOfStock = product.stock_status === "outofstock";
  const currentImage = product.images[selectedImage] || product.images[0];

  const handleAddToCart = () => {
    addItem(product, quantity, undefined, selectedAttributes);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {/* Galería de imágenes */}
      <div>
        {/* Imagen principal */}
        <div className="relative aspect-square rounded-cartoon overflow-hidden border-3 border-cartoon-dark shadow-cartoon bg-gray-50">
          <Image
            src={currentImage?.src || placeholderImage(600, 600)}
            alt={currentImage?.alt || product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />

          {product.on_sale && (
            <div className="absolute top-4 left-4">
              <span className="bg-cartoon-red text-white text-sm font-bold px-4 py-2 rounded-full border-2 border-cartoon-dark shadow-cartoon-hover">
                OFERTA
              </span>
            </div>
          )}
        </div>

        {/* Miniaturas */}
        {product.images.length > 1 && (
          <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
            {product.images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => setSelectedImage(index)}
                className={`relative w-20 h-20 rounded-xl overflow-hidden border-3 flex-shrink-0 transition-all ${
                  selectedImage === index
                    ? "border-cartoon-pink shadow-cartoon-hover"
                    : "border-gray-200 hover:border-cartoon-dark"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt || `${product.name} - ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Información del producto */}
      <div>
        {/* Categorías */}
        {product.categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {product.categories.map((cat) => (
              <span
                key={cat.id}
                className="badge-cartoon bg-cartoon-blue/10 text-cartoon-blue border-cartoon-blue"
              >
                {cat.name}
              </span>
            ))}
          </div>
        )}

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-cartoon-dark">
          {product.name}
        </h1>

        {/* Precio */}
        <div className="mt-4 flex items-center gap-3">
          {product.on_sale && product.regular_price ? (
            <>
              <span className="text-gray-400 line-through text-xl">
                {formatPrice(product.regular_price)}
              </span>
              <span className="text-cartoon-red font-extrabold text-3xl">
                {formatPrice(product.sale_price || product.price)}
              </span>
              <span className="badge-cartoon bg-cartoon-red text-white border-cartoon-dark">
                -{Math.round(
                  ((parseFloat(product.regular_price) -
                    parseFloat(product.sale_price || product.price)) /
                    parseFloat(product.regular_price)) *
                    100
                )}%
              </span>
            </>
          ) : (
            <span className="text-cartoon-dark font-extrabold text-3xl">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        {/* Descripción corta */}
        {product.short_description && (
          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            {stripHtml(product.short_description)}
          </p>
        )}

        {/* Stock */}
        <div className="mt-4">
          {isOutOfStock ? (
            <span className="text-cartoon-red font-bold text-sm">
              Temporalmente agotado
            </span>
          ) : (
            <span className="text-cartoon-green font-bold text-sm flex items-center gap-1">
              <span className="w-2 h-2 bg-cartoon-green rounded-full inline-block" />
              En stock
            </span>
          )}
        </div>

        {/* Atributos (Talla, Color, etc.) */}
        {product.attributes.length > 0 && (
          <div className="mt-6 space-y-4">
            {product.attributes
              .filter((attr) => attr.visible)
              .map((attr) => (
                <div key={attr.id}>
                  <label className="block text-sm font-bold text-cartoon-dark mb-2 uppercase tracking-wider">
                    {attr.name}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {attr.options.map((option) => (
                      <button
                        key={option}
                        onClick={() =>
                          setSelectedAttributes((prev) => ({
                            ...prev,
                            [attr.name]: option,
                          }))
                        }
                        className={`px-4 py-2 rounded-xl border-2 font-bold text-sm transition-all ${
                          selectedAttributes[attr.name] === option
                            ? "border-cartoon-dark bg-cartoon-dark text-white"
                            : "border-gray-300 text-cartoon-dark hover:border-cartoon-dark"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* Cantidad + Añadir al carrito */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          {/* Selector de cantidad */}
          <div className="flex items-center border-3 border-cartoon-dark rounded-xl overflow-hidden">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-4 py-3 font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              -
            </button>
            <span className="px-6 py-3 font-extrabold text-lg border-x-3 border-cartoon-dark min-w-[60px] text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-4 py-3 font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              +
            </button>
          </div>

          {/* Botón añadir */}
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`flex-1 py-3 px-8 rounded-xl font-extrabold text-lg uppercase tracking-wider border-3 border-cartoon-dark transition-all duration-200 ${
              isOutOfStock
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : addedToCart
                ? "bg-cartoon-green text-white shadow-cartoon-hover"
                : "bg-cartoon-yellow text-cartoon-dark shadow-cartoon hover:shadow-cartoon-hover hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]"
            }`}
          >
            {isOutOfStock
              ? "Agotado"
              : addedToCart
              ? "Añadido ✓"
              : "Añadir al carrito"}
          </button>
        </div>

        {/* Descripción completa */}
        {product.description && (
          <div className="mt-8 pt-8 border-t-2 border-gray-100">
            <h2 className="font-bold text-lg text-cartoon-dark mb-3">
              Descripción
            </h2>
            <div
              className="prose prose-gray max-w-none text-gray-600"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </div>
        )}

        {/* SKU */}
        {product.sku && (
          <p className="mt-4 text-xs text-gray-400">
            SKU: {product.sku}
          </p>
        )}
      </div>
    </div>
  );
}
