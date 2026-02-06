import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-cartoon-dark text-white border-t-4 border-cartoon-green">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Marca */}
          <div>
            <h3 className="text-2xl font-extrabold text-cartoon-green-light mb-4">
              TRONCODRILO
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Arte cartoon hecho ropa. Camisetas con personalidad, diseño
              y mucho rollo.
            </p>
          </div>

          {/* Enlaces */}
          <div>
            <h4 className="font-bold text-cartoon-brown-light mb-4 uppercase text-sm tracking-wider">
              Tienda
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/tienda"
                  className="text-gray-300 hover:text-cartoon-green-light transition-colors text-sm"
                >
                  Todas las camisetas
                </Link>
              </li>
              <li>
                <Link
                  href="/tienda?featured=true"
                  className="text-gray-300 hover:text-cartoon-green-light transition-colors text-sm"
                >
                  Destacados
                </Link>
              </li>
              <li>
                <Link
                  href="/tienda?on_sale=true"
                  className="text-gray-300 hover:text-cartoon-green-light transition-colors text-sm"
                >
                  Ofertas
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-bold text-cartoon-brown-light mb-4 uppercase text-sm tracking-wider">
              Info
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/sobre-nosotros"
                  className="text-gray-300 hover:text-cartoon-green-light transition-colors text-sm"
                >
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-gray-300 hover:text-cartoon-green-light transition-colors text-sm"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Troncodrilo. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
