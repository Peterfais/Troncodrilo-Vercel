// ====================================
// Datos de ejemplo (Mock Data)
// ====================================
// Estos datos se usan cuando WooCommerce no está configurado.
// Así puedes ver la web funcionando y desarrollar el diseño
// sin necesidad de tener WooCommerce activo desde el principio.
//
// Cuando conectes WooCommerce, estos datos se reemplazan automáticamente.

import type { WooProduct, WooCategory } from "@/types/woocommerce";

export const MOCK_CATEGORIES: WooCategory[] = [
  {
    id: 1,
    name: "Camisetas",
    slug: "camisetas",
    parent: 0,
    description: "Todas nuestras camisetas con diseños cartoon",
    image: null,
    count: 12,
  },
  {
    id: 2,
    name: "Edición Limitada",
    slug: "edicion-limitada",
    parent: 0,
    description: "Diseños exclusivos en tiradas limitadas",
    image: null,
    count: 4,
  },
  {
    id: 3,
    name: "Merchandising",
    slug: "merchandising",
    parent: 0,
    description: "Pines, tazas, felpudos y más con arte Troncodrilo",
    image: null,
    count: 4,
  },
];

function createMockProduct(overrides: Partial<WooProduct> & { id: number; name: string; slug: string }): WooProduct {
  return {
    permalink: "",
    date_created: "2024-01-01T00:00:00",
    description: "<p>Camiseta de algodón 100% orgánico con diseño cartoon exclusivo de Troncodrilo. Estampado de alta calidad que no se desvanece con los lavados. Disponible en varias tallas.</p>",
    short_description: "<p>Camiseta con diseño cartoon exclusivo</p>",
    sku: `TRONCO-${overrides.id}`,
    price: "29.95",
    regular_price: "29.95",
    sale_price: "",
    on_sale: false,
    stock_status: "instock",
    stock_quantity: 50,
    categories: [MOCK_CATEGORIES[0]],
    tags: [],
    images: [
      {
        id: overrides.id,
        src: `https://placehold.co/600x600/FFE66D/2D3436?text=${encodeURIComponent(overrides.name)}`,
        name: overrides.name,
        alt: overrides.name,
      },
    ],
    attributes: [
      {
        id: 1,
        name: "Talla",
        position: 0,
        visible: true,
        variation: true,
        options: ["S", "M", "L", "XL"],
      },
    ],
    variations: [],
    related_ids: [],
    meta_data: [],
    ...overrides,
  };
}

export const MOCK_PRODUCTS: WooProduct[] = [
  createMockProduct({
    id: 1,
    name: "Croco Vibes",
    slug: "croco-vibes",
    price: "29.95",
    regular_price: "29.95",
    short_description: "<p>El clásico cocodrilo con gafas de sol. Puro estilo.</p>",
    images: [
      { id: 1, src: "https://placehold.co/600x600/2D8B4E/FFFFFF?text=Croco+Vibes", name: "Croco Vibes", alt: "Camiseta Croco Vibes" },
      { id: 101, src: "https://placehold.co/600x600/6D4C2A/FFFFFF?text=Croco+Vibes%0AModelo", name: "Croco Vibes Modelo", alt: "Camiseta Croco Vibes - Modelo" },
    ],
  }),
  createMockProduct({
    id: 2,
    name: "Dino Party",
    slug: "dino-party",
    price: "24.95",
    regular_price: "29.95",
    sale_price: "24.95",
    on_sale: true,
    short_description: "<p>Dinosaurio de fiesta. Para los que no paran.</p>",
    images: [
      { id: 2, src: "https://placehold.co/600x600/6D4C2A/FFFFFF?text=Dino+Party", name: "Dino Party", alt: "Camiseta Dino Party" },
      { id: 102, src: "https://placehold.co/600x600/2D8B4E/FFFFFF?text=Dino+Party%0AModelo", name: "Dino Party Modelo", alt: "Camiseta Dino Party - Modelo" },
    ],
  }),
  createMockProduct({
    id: 3,
    name: "Cat Cartoon",
    slug: "cat-cartoon",
    price: "27.95",
    regular_price: "27.95",
    short_description: "<p>Gato con actitud. El diseño favorito de todos.</p>",
    images: [
      { id: 3, src: "https://placehold.co/600x600/2D8B4E/FFFFFF?text=Cat+Cartoon", name: "Cat Cartoon", alt: "Camiseta Cat Cartoon" },
      { id: 103, src: "https://placehold.co/600x600/8B6914/FFFFFF?text=Cat+Cartoon%0AModelo", name: "Cat Cartoon Modelo", alt: "Camiseta Cat Cartoon - Modelo" },
    ],
  }),
  createMockProduct({
    id: 4,
    name: "Urban Fox",
    slug: "urban-fox",
    price: "29.95",
    regular_price: "29.95",
    short_description: "<p>Zorro urbano con estilo streetwear.</p>",
    images: [
      { id: 4, src: "https://placehold.co/600x600/8B6914/FFFFFF?text=Urban+Fox", name: "Urban Fox", alt: "Camiseta Urban Fox" },
      { id: 104, src: "https://placehold.co/600x600/2D8B4E/FFFFFF?text=Urban+Fox%0AModelo", name: "Urban Fox Modelo", alt: "Camiseta Urban Fox - Modelo" },
    ],
  }),
  createMockProduct({
    id: 5,
    name: "Astro Bunny",
    slug: "astro-bunny",
    price: "32.95",
    regular_price: "32.95",
    short_description: "<p>Conejo astronauta. Para los soñadores.</p>",
    categories: [MOCK_CATEGORIES[1]],
    images: [
      { id: 5, src: "https://placehold.co/600x600/4CAF50/FFFFFF?text=Astro+Bunny", name: "Astro Bunny", alt: "Camiseta Astro Bunny" },
      { id: 105, src: "https://placehold.co/600x600/6D4C2A/FFFFFF?text=Astro+Bunny%0AModelo", name: "Astro Bunny Modelo", alt: "Camiseta Astro Bunny - Modelo" },
    ],
  }),
  createMockProduct({
    id: 6,
    name: "Pixel Panda",
    slug: "pixel-panda",
    price: "27.95",
    regular_price: "27.95",
    short_description: "<p>Panda pixelado. Retro meets cartoon.</p>",
    images: [
      { id: 6, src: "https://placehold.co/600x600/6D4C2A/FFFFFF?text=Pixel+Panda", name: "Pixel Panda", alt: "Camiseta Pixel Panda" },
      { id: 106, src: "https://placehold.co/600x600/4CAF50/FFFFFF?text=Pixel+Panda%0AModelo", name: "Pixel Panda Modelo", alt: "Camiseta Pixel Panda - Modelo" },
    ],
  }),
  createMockProduct({
    id: 7,
    name: "Skate Wolf",
    slug: "skate-wolf",
    price: "24.95",
    regular_price: "29.95",
    sale_price: "24.95",
    on_sale: true,
    short_description: "<p>Lobo skater. Libertad sobre ruedas.</p>",
    images: [
      { id: 7, src: "https://placehold.co/600x600/2D8B4E/FFFFFF?text=Skate+Wolf", name: "Skate Wolf", alt: "Camiseta Skate Wolf" },
      { id: 107, src: "https://placehold.co/600x600/8B6914/FFFFFF?text=Skate+Wolf%0AModelo", name: "Skate Wolf Modelo", alt: "Camiseta Skate Wolf - Modelo" },
    ],
  }),
  createMockProduct({
    id: 8,
    name: "Pin Croco",
    slug: "pin-croco",
    price: "6.95",
    regular_price: "6.95",
    short_description: "<p>Pin esmaltado del cocodrilo Troncodrilo. Para mochilas, chaquetas o lo que quieras.</p>",
    categories: [MOCK_CATEGORIES[2]],
    attributes: [],
    images: [
      { id: 8, src: "https://placehold.co/600x600/2D8B4E/FFFFFF?text=Pin+Croco", name: "Pin Croco", alt: "Pin Croco Troncodrilo" },
      { id: 108, src: "https://placehold.co/600x600/6D4C2A/FFFFFF?text=Pin+Croco%0ADetalle", name: "Pin Croco Detalle", alt: "Pin Croco Troncodrilo - Detalle" },
    ],
  }),
  createMockProduct({
    id: 9,
    name: "Taza Troncodrilo",
    slug: "taza-troncodrilo",
    price: "12.95",
    regular_price: "12.95",
    short_description: "<p>Taza de cerámica con diseño cartoon. Para empezar el día con arte.</p>",
    categories: [MOCK_CATEGORIES[2]],
    attributes: [],
    images: [
      { id: 9, src: "https://placehold.co/600x600/8B6914/FFFFFF?text=Taza+Troncodrilo", name: "Taza Troncodrilo", alt: "Taza Troncodrilo" },
      { id: 109, src: "https://placehold.co/600x600/2D8B4E/FFFFFF?text=Taza%0ADetalle", name: "Taza Troncodrilo Detalle", alt: "Taza Troncodrilo - Detalle" },
    ],
  }),
  createMockProduct({
    id: 10,
    name: "Felpudo Croco",
    slug: "felpudo-croco",
    price: "19.95",
    regular_price: "19.95",
    short_description: "<p>Felpudo con el cocodrilo dando la bienvenida. Arte desde la puerta de casa.</p>",
    categories: [MOCK_CATEGORIES[2]],
    attributes: [],
    images: [
      { id: 10, src: "https://placehold.co/600x600/6D4C2A/FFFFFF?text=Felpudo+Croco", name: "Felpudo Croco", alt: "Felpudo Croco Troncodrilo" },
      { id: 110, src: "https://placehold.co/600x600/4CAF50/FFFFFF?text=Felpudo%0ADetalle", name: "Felpudo Croco Detalle", alt: "Felpudo Croco Troncodrilo - Detalle" },
    ],
  }),
];

// Función que decide si usar datos reales o mock
export function isWooCommerceConfigured(): boolean {
  return !!(
    process.env.WOOCOMMERCE_URL &&
    process.env.WOOCOMMERCE_CONSUMER_KEY &&
    process.env.WOOCOMMERCE_CONSUMER_SECRET
  );
}
