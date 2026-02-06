import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getRelatedProducts } from "@/lib/products";
import { stripHtml } from "@/lib/utils";
import ProductDetail from "./ProductDetail";
import ProductGrid from "@/components/product/ProductGrid";

// Generar metadatos dinámicos para SEO
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await getProduct(params.slug);

  if (!product) {
    return { title: "Producto no encontrado" };
  }

  return {
    title: product.name,
    description: stripHtml(product.short_description || product.description).slice(0, 160),
    openGraph: {
      title: product.name,
      description: stripHtml(product.short_description).slice(0, 160),
      images: product.images[0] ? [{ url: product.images[0].src }] : [],
    },
  };
}

export default async function ProductoPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProduct(params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm">
        <ol className="flex items-center gap-2 text-gray-500">
          <li>
            <a href="/" className="hover:text-cartoon-dark transition-colors">
              Inicio
            </a>
          </li>
          <li>/</li>
          <li>
            <a href="/tienda" className="hover:text-cartoon-dark transition-colors">
              Tienda
            </a>
          </li>
          <li>/</li>
          <li className="text-cartoon-dark font-bold">{product.name}</li>
        </ol>
      </nav>

      {/* Detalle del producto (componente cliente por interactividad) */}
      <ProductDetail product={product} />

      {/* Productos relacionados */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 sm:mt-24 pt-12 border-t-3 border-gray-100">
          <ProductGrid
            products={relatedProducts}
            title="Te puede gustar"
            subtitle="Más diseños con rollo"
          />
        </section>
      )}
    </div>
  );
}
