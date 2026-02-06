import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre Nosotros",
  description: "Conoce la historia detrás de Troncodrilo. Arte cartoon, camisetas con personalidad.",
};

export default function SobreNosotrosPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="font-display text-5xl sm:text-6xl font-extrabold text-cartoon-dark mb-4">
          Sobre Troncodrilo
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          La marca de camisetas donde el arte cartoon cobra vida.
        </p>
      </div>

      {/* Historia */}
      <div className="space-y-12">
        <section className="card-cartoon p-8 sm:p-12">
          <h2 className="font-display text-3xl font-extrabold text-cartoon-dark mb-4">
            Nuestra Historia
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            Troncodrilo nace de la pasión por el arte cartoon y las ganas
            de llevar ese estilo a la ropa de calle. Cada diseño es una
            pieza única que combina humor, color y personalidad.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Creemos que vestirse es una forma de expresión, y nuestras
            camisetas son el lienzo perfecto para contar tu historia con
            estilo y mucho rollo.
          </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="card-cartoon p-8 text-center bg-cartoon-yellow/10">
            <div className="text-5xl mb-3">🎨</div>
            <h3 className="text-xl font-extrabold text-cartoon-dark mb-2">
              Diseño propio
            </h3>
            <p className="text-gray-500">
              Todos nuestros diseños son originales y creados por nuestro
              equipo de ilustradores.
            </p>
          </div>
          <div className="card-cartoon p-8 text-center bg-cartoon-blue/10">
            <div className="text-5xl mb-3">🌍</div>
            <h3 className="text-xl font-extrabold text-cartoon-dark mb-2">
              Producción ética
            </h3>
            <p className="text-gray-500">
              Algodón orgánico, tintas ecológicas y un proceso de
              producción responsable.
            </p>
          </div>
          <div className="card-cartoon p-8 text-center bg-cartoon-pink/10">
            <div className="text-5xl mb-3">💪</div>
            <h3 className="text-xl font-extrabold text-cartoon-dark mb-2">
              Calidad premium
            </h3>
            <p className="text-gray-500">
              Estampados de alta calidad que no se desvanecen. Camisetas
              hechas para durar.
            </p>
          </div>
          <div className="card-cartoon p-8 text-center bg-cartoon-green/10">
            <div className="text-5xl mb-3">❤️</div>
            <h3 className="text-xl font-extrabold text-cartoon-dark mb-2">
              Comunidad
            </h3>
            <p className="text-gray-500">
              Más que clientes, construimos una comunidad de amantes del
              arte y el diseño.
            </p>
          </div>
        </section>

        <div className="text-center pt-8">
          <Link href="/tienda" className="btn-cartoon-primary text-lg">
            Descubre la colección
          </Link>
        </div>
      </div>
    </div>
  );
}
