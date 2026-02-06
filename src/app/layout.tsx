import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { CartProvider } from "@/context/CartContext";

// Fuentes del sistema como fallback
// Cuando despliegues en Vercel, puedes cambiar esto por Google Fonts:
//   import { Inter, Fredoka } from "next/font/google";
// En producción con acceso a internet, Google Fonts se descargan automáticamente.

export const metadata: Metadata = {
  title: {
    default: "Troncodrilo | Camisetas con arte cartoon",
    template: "%s | Troncodrilo",
  },
  description:
    "Tienda online de camisetas con diseño cartoon y arte pop. Ropa con personalidad para quienes quieren destacar.",
  keywords: [
    "camisetas",
    "cartoon",
    "arte",
    "ropa",
    "diseño",
    "tienda online",
    "troncodrilo",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="font-body min-h-screen flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
