"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { itemCount, toggleCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-cartoon-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl sm:text-3xl font-extrabold text-cartoon-dark tracking-tight group-hover:text-cartoon-green transition-colors">
              TRONCODRILO
            </span>
          </Link>

          {/* Navegación desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-bold uppercase tracking-wider text-cartoon-dark hover:text-cartoon-pink transition-colors"
            >
              Inicio
            </Link>
            <Link
              href="/tienda"
              className="text-sm font-bold uppercase tracking-wider text-cartoon-dark hover:text-cartoon-pink transition-colors"
            >
              Tienda
            </Link>
            <Link
              href="/sobre-nosotros"
              className="text-sm font-bold uppercase tracking-wider text-cartoon-dark hover:text-cartoon-pink transition-colors"
            >
              Nosotros
            </Link>
          </nav>

          {/* Carrito + Menú móvil */}
          <div className="flex items-center gap-4">
            {/* Botón carrito */}
            <button
              onClick={toggleCart}
              className="relative p-2 text-cartoon-dark hover:text-cartoon-pink transition-colors"
              aria-label="Abrir carrito"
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
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
                />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-cartoon-pink text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-cartoon-dark">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Botón menú móvil */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-cartoon-dark"
              aria-label="Menú"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t-2 border-gray-100 pt-4">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold uppercase tracking-wider text-cartoon-dark hover:text-cartoon-pink transition-colors"
              >
                Inicio
              </Link>
              <Link
                href="/tienda"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold uppercase tracking-wider text-cartoon-dark hover:text-cartoon-pink transition-colors"
              >
                Tienda
              </Link>
              <Link
                href="/sobre-nosotros"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold uppercase tracking-wider text-cartoon-dark hover:text-cartoon-pink transition-colors"
              >
                Nosotros
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
