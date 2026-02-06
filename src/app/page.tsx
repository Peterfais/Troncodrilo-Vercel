import Link from "next/link";
import { getProducts, getFeaturedProducts } from "@/lib/products";
import ProductGrid from "@/components/product/ProductGrid";

export default async function HomePage() {
  // Obtener productos en paralelo para rendimiento
  const [featuredProducts, latestProducts] = await Promise.all([
    getFeaturedProducts(),
    getProducts({ per_page: 8 }),
  ]);

  return (
    <>
      {/* ====================================
          HERO SECTION
          Sección principal con estilo cartoon vibrante
          ==================================== */}
      <section className="relative overflow-hidden bg-cartoon-green">
        {/* Formas decorativas de fondo */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-cartoon-brown rounded-full opacity-30 animate-blob" />
          <div className="absolute top-40 -right-20 w-96 h-96 bg-cartoon-green-light rounded-full opacity-20 animate-blob" style={{ animationDelay: "2s" }} />
          <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-cartoon-brown-light rounded-full opacity-25 animate-blob" style={{ animationDelay: "4s" }} />
          {/* Patrón de puntos */}
          <div className="absolute inset-0 section-pattern opacity-10" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center">
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold text-white leading-tight drop-shadow-[3px_3px_0px_rgba(0,0,0,0.3)]">
              TRONCODRILO
            </h1>
            <p className="mt-4 text-xl sm:text-2xl font-bold text-white/80 max-w-2xl mx-auto">
              Arte cartoon hecho ropa. Camisetas con personalidad, diseño
              y mucho rollo.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/tienda"
                className="btn-cartoon-primary text-lg"
              >
                Ver Colección
              </Link>
              <Link
                href="/sobre-nosotros"
                className="btn-cartoon-secondary text-lg"
              >
                Nuestra Historia
              </Link>
            </div>
          </div>
        </div>

        {/* Onda decorativa inferior */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ====================================
          PRODUCTOS DESTACADOS
          ==================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <ProductGrid
          products={featuredProducts}
          title="Destacados"
          subtitle="Los diseños que están arrasando"
        />

        <div className="text-center mt-12">
          <Link href="/tienda" className="btn-cartoon-primary">
            Ver todos los productos
          </Link>
        </div>
      </section>

      {/* ====================================
          SECCIÓN DE VALORES / POR QUÉ ELEGIRNOS
          ==================================== */}
      <section className="bg-gray-50 section-pattern py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-cartoon-dark text-center mb-12">
            Por qué Troncodrilo
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Valor 1 */}
            <div className="card-cartoon p-8 text-center hover:translate-y-[-4px] transition-transform">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-xl font-extrabold text-cartoon-dark mb-2">
                Arte Original
              </h3>
              <p className="text-gray-500">
                Cada diseño es una pieza de arte cartoon creada por nuestro
                equipo. No encontrarás estos diseños en ningún otro sitio.
              </p>
            </div>

            {/* Valor 2 */}
            <div className="card-cartoon p-8 text-center hover:translate-y-[-4px] transition-transform">
              <div className="text-5xl mb-4">🌿</div>
              <h3 className="text-xl font-extrabold text-cartoon-dark mb-2">
                Algodón Orgánico
              </h3>
              <p className="text-gray-500">
                Camisetas de algodón 100% orgánico. Cómodas, duraderas y
                respetuosas con el planeta.
              </p>
            </div>

            {/* Valor 3 */}
            <div className="card-cartoon p-8 text-center hover:translate-y-[-4px] transition-transform">
              <div className="text-5xl mb-4">📦</div>
              <h3 className="text-xl font-extrabold text-cartoon-dark mb-2">
                Envío Rápido
              </h3>
              <p className="text-gray-500">
                Envíos en 24-48h a toda la península. Empaquetado con cariño
                y un toque cartoon.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================
          ÚLTIMOS PRODUCTOS
          ==================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <ProductGrid
          products={latestProducts}
          title="Novedades"
          subtitle="Recién salidos del estudio"
        />
      </section>

      {/* ====================================
          CTA FINAL
          ==================================== */}
      <section className="bg-cartoon-dark text-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-cartoon-green-light mb-4">
            Únete a la manada
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Sé el primero en enterarte de nuevos diseños, ofertas exclusivas
            y ediciones limitadas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="input-cartoon flex-1 text-center sm:text-left"
            />
            <button className="btn-cartoon bg-cartoon-green text-white hover:bg-cartoon-green-light whitespace-nowrap">
              Suscribirme
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
