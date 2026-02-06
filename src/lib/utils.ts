// ====================================
// Funciones de utilidad
// ====================================

// Formatea un precio como moneda (EUR por defecto)
export function formatPrice(price: string | number, currency = "EUR"): string {
  const numPrice = typeof price === "string" ? parseFloat(price) : price;
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency,
  }).format(numPrice);
}

// Combina clases de CSS condicionalmente (mini alternativa a clsx)
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

// Limpia HTML de las descripciones de WooCommerce
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}

// Trunca texto a un número máximo de caracteres
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + "...";
}

// Genera un placeholder de imagen con las dimensiones dadas
export function placeholderImage(width: number, height: number): string {
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-size='14'%3ESin imagen%3C/text%3E%3C/svg%3E`;
}
