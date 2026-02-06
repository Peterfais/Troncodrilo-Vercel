import type { Metadata } from "next";
import { getProducts, getCategories } from "@/lib/products";
import ProductGrid from "@/components/product/ProductGrid";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tienda",
  description: "Explora toda nuestra colección de camisetas con diseño cartoon.",
};

// Este componente recibe los searchParams de la URL para filtrar productos
export default async function TiendaPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const search = typeof searchParams.search === "string" ? searchParams.search : undefined;
  const categoryId = typeof searchParams.category === "string" ? parseInt(searchParams.category) : undefined;
  const onSale = searchParams.on_sale === "true";

  const [products, categories] = await Promise.all([
    getProducts({
      search,
      category: categoryId,
      on_sale: onSale || undefined,
      per_page: 24,
    }),
    getCategories(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Cabecera */}
      <div className="text-center mb-8">
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-cartoon-dark">
          Tienda
        </h1>
        <p className="text-gray-500 mt-2 text-lg">
          Encuentra tu camiseta cartoon favorita
        </p>
      </div>

      {/* Filtros */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-3 justify-center">
          {/* Todas */}
          <Link
            href="/tienda"
            className={`badge-cartoon transition-colors ${
              !categoryId && !onSale
                ? "bg-cartoon-dark text-white"
                : "bg-white text-cartoon-dark hover:bg-gray-100"
            }`}
          >
            Todas
          </Link>

          {/* Categorías */}
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/tienda?category=${cat.id}`}
              className={`badge-cartoon transition-colors ${
                categoryId === cat.id
                  ? "bg-cartoon-blue text-white"
                  : "bg-white text-cartoon-dark hover:bg-gray-100"
              }`}
            >
              {cat.name}
            </Link>
          ))}

          {/* Ofertas */}
          <Link
            href="/tienda?on_sale=true"
            className={`badge-cartoon transition-colors ${
              onSale
                ? "bg-cartoon-red text-white"
                : "bg-white text-cartoon-dark hover:bg-gray-100"
            }`}
          >
            Ofertas
          </Link>
        </div>

        {/* Buscador */}
        <form className="mt-6 max-w-md mx-auto" action="/tienda" method="GET">
          <div className="relative">
            <input
              type="text"
              name="search"
              defaultValue={search}
              placeholder="Buscar camisetas..."
              className="input-cartoon pr-12"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cartoon-dark transition-colors"
              aria-label="Buscar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </form>
      </div>

      {/* Resultados de búsqueda */}
      {search && (
        <div className="mb-6 text-center">
          <p className="text-gray-500">
            Resultados para: <span className="font-bold text-cartoon-dark">&quot;{search}&quot;</span>
          </p>
        </div>
      )}

      {/* Grid de productos */}
      <ProductGrid products={products} />
    </div>
  );
}
