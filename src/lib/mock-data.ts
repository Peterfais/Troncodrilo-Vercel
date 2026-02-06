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
    name: "Colección Animales",
    slug: "coleccion-animales",
    parent: 0,
    description: "Personajes animales con mucho rollo",
    image: null,
    count: 6,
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
    images: [{ id: 1, src: "https://placehold.co/600x600/4ECDC4/2D3436?text=Croco+Vibes", name: "Croco Vibes", alt: "Camiseta Croco Vibes" }],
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
    images: [{ id: 2, src: "https://placehold.co/600x600/FF6B9D/FFFFFF?text=Dino+Party", name: "Dino Party", alt: "Camiseta Dino Party" }],
  }),
  createMockProduct({
    id: 3,
    name: "Cat Cartoon",
    slug: "cat-cartoon",
    price: "27.95",
    regular_price: "27.95",
    short_description: "<p>Gato con actitud. El diseño favorito de todos.</p>",
    images: [{ id: 3, src: "https://placehold.co/600x600/A855F7/FFFFFF?text=Cat+Cartoon", name: "Cat Cartoon", alt: "Camiseta Cat Cartoon" }],
  }),
  createMockProduct({
    id: 4,
    name: "Urban Fox",
    slug: "urban-fox",
    price: "29.95",
    regular_price: "29.95",
    short_description: "<p>Zorro urbano con estilo streetwear.</p>",
    images: [{ id: 4, src: "https://placehold.co/600x600/FF8C42/FFFFFF?text=Urban+Fox", name: "Urban Fox", alt: "Camiseta Urban Fox" }],
  }),
  createMockProduct({
    id: 5,
    name: "Astro Bunny",
    slug: "astro-bunny",
    price: "32.95",
    regular_price: "32.95",
    short_description: "<p>Conejo astronauta. Para los soñadores.</p>",
    categories: [MOCK_CATEGORIES[1]],
    images: [{ id: 5, src: "https://placehold.co/600x600/51E898/2D3436?text=Astro+Bunny", name: "Astro Bunny", alt: "Camiseta Astro Bunny" }],
  }),
  createMockProduct({
    id: 6,
    name: "Pixel Panda",
    slug: "pixel-panda",
    price: "27.95",
    regular_price: "27.95",
    short_description: "<p>Panda pixelado. Retro meets cartoon.</p>",
    images: [{ id: 6, src: "https://placehold.co/600x600/FFE66D/2D3436?text=Pixel+Panda", name: "Pixel Panda", alt: "Camiseta Pixel Panda" }],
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
    images: [{ id: 7, src: "https://placehold.co/600x600/FF6B6B/FFFFFF?text=Skate+Wolf", name: "Skate Wolf", alt: "Camiseta Skate Wolf" }],
  }),
  createMockProduct({
    id: 8,
    name: "Tropical Toucan",
    slug: "tropical-toucan",
    price: "29.95",
    regular_price: "29.95",
    short_description: "<p>Tucán tropical. Color y buena vibra.</p>",
    categories: [MOCK_CATEGORIES[2]],
    images: [{ id: 8, src: "https://placehold.co/600x600/4ECDC4/2D3436?text=Tropical+Toucan", name: "Tropical Toucan", alt: "Camiseta Tropical Toucan" }],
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
