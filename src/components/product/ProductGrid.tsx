import type { WooProduct } from "@/types/woocommerce";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: WooProduct[];
  title?: string;
  subtitle?: string;
}

export default function ProductGrid({
  products,
  title,
  subtitle,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🐊</div>
        <p className="text-xl font-bold text-gray-400">
          No hay productos para mostrar
        </p>
        <p className="text-gray-400 mt-2">
          Vuelve pronto, estamos preparando cosas nuevas.
        </p>
      </div>
    );
  }

  return (
    <section>
      {(title || subtitle) && (
        <div className="text-center mb-8">
          {title && (
            <h2 className="text-3xl sm:text-4xl font-extrabold text-cartoon-dark">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-gray-500 mt-2 text-lg">{subtitle}</p>
          )}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
