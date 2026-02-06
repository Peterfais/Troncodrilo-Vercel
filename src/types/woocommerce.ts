// ====================================
// Tipos de WooCommerce para TypeScript
// ====================================
// Estos tipos representan los datos que vienen de la API REST de WooCommerce.
// Los usamos para tener autocompletado y detección de errores en todo el proyecto.

export interface WooProduct {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  date_created: string;
  description: string;
  short_description: string;
  sku: string;
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  stock_status: "instock" | "outofstock" | "onbackorder";
  stock_quantity: number | null;
  categories: WooCategory[];
  tags: WooTag[];
  images: WooImage[];
  attributes: WooAttribute[];
  variations: number[];
  related_ids: number[];
  meta_data: WooMetaData[];
}

export interface WooCategory {
  id: number;
  name: string;
  slug: string;
  parent: number;
  description: string;
  image: WooImage | null;
  count: number;
}

export interface WooTag {
  id: number;
  name: string;
  slug: string;
}

export interface WooImage {
  id: number;
  src: string;
  name: string;
  alt: string;
}

export interface WooAttribute {
  id: number;
  name: string;
  position: number;
  visible: boolean;
  variation: boolean;
  options: string[];
}

export interface WooVariation {
  id: number;
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  stock_status: "instock" | "outofstock" | "onbackorder";
  stock_quantity: number | null;
  image: WooImage;
  attributes: { id: number; name: string; option: string }[];
}

export interface WooMetaData {
  id: number;
  key: string;
  value: string;
}

// Tipos para el carrito (gestionado en el frontend)
export interface CartItem {
  product: WooProduct;
  quantity: number;
  variation?: WooVariation;
  selectedAttributes?: Record<string, string>;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// Tipos para crear un pedido en WooCommerce
export interface WooOrderLineItem {
  product_id: number;
  variation_id?: number;
  quantity: number;
}

export interface WooOrderAddress {
  first_name: string;
  last_name: string;
  address_1: string;
  address_2?: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email?: string;
  phone?: string;
}

export interface WooCreateOrder {
  payment_method: string;
  payment_method_title: string;
  set_paid?: boolean;
  billing: WooOrderAddress;
  shipping: WooOrderAddress;
  line_items: WooOrderLineItem[];
  customer_note?: string;
}

export interface WooOrder {
  id: number;
  status: string;
  total: string;
  line_items: {
    id: number;
    name: string;
    product_id: number;
    quantity: number;
    total: string;
    image: WooImage;
  }[];
  billing: WooOrderAddress;
  shipping: WooOrderAddress;
  date_created: string;
  payment_url: string;
}
