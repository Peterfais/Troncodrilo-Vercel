/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.woocommerce.com",
      },
      {
        // Tu dominio de WordPress/WooCommerce - actualiza esto con tu dominio real
        protocol: "https",
        hostname: "**.wordpress.com",
      },
    ],
    // Permitir cualquier dominio en desarrollo (cambiar en producción)
    unoptimized: process.env.NODE_ENV === "development",
  },
};

export default nextConfig;
