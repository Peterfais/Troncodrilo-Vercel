import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="text-8xl mb-6">🐊</div>
      <h1 className="font-display text-6xl sm:text-7xl font-extrabold text-cartoon-dark mb-4">
        404
      </h1>
      <p className="text-xl text-gray-500 mb-8">
        ¡Ups! Esta página se la ha comido el cocodrilo.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/" className="btn-cartoon-primary">
          Volver al inicio
        </Link>
        <Link href="/tienda" className="btn-cartoon-secondary">
          Ir a la tienda
        </Link>
      </div>
    </div>
  );
}
