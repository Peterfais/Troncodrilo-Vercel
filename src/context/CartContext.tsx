"use client";

// ====================================
// Contexto del Carrito de Compras
// ====================================
// Usamos React Context para que el estado del carrito esté disponible
// en toda la aplicación. El carrito se persiste en localStorage
// para que no se pierda al recargar la página.

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from "react";
import type { CartItem, WooProduct, WooVariation } from "@/types/woocommerce";

// Estado del carrito
interface CartState {
  items: CartItem[];
  isOpen: boolean; // Para abrir/cerrar el drawer del carrito
}

// Acciones posibles del carrito
type CartAction =
  | {
      type: "ADD_ITEM";
      payload: {
        product: WooProduct;
        quantity: number;
        variation?: WooVariation;
        selectedAttributes?: Record<string, string>;
      };
    }
  | { type: "REMOVE_ITEM"; payload: { productId: number; variationId?: number } }
  | {
      type: "UPDATE_QUANTITY";
      payload: { productId: number; variationId?: number; quantity: number };
    }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_CART" }
  | { type: "OPEN_CART" }
  | { type: "CLOSE_CART" }
  | { type: "LOAD_CART"; payload: CartItem[] };

// Lo que expone el contexto a los componentes
interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  addItem: (
    product: WooProduct,
    quantity?: number,
    variation?: WooVariation,
    selectedAttributes?: Record<string, string>
  ) => void;
  removeItem: (productId: number, variationId?: number) => void;
  updateQuantity: (
    productId: number,
    quantity: number,
    variationId?: number
  ) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Genera una clave única para cada item (producto + variación)
function getItemKey(productId: number, variationId?: number): string {
  return variationId ? `${productId}-${variationId}` : `${productId}`;
}

// Reducer: función pura que calcula el nuevo estado según la acción
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, quantity, variation, selectedAttributes } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.variation?.id === variation?.id
      );

      if (existingIndex >= 0) {
        // Si ya existe, sumar la cantidad
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + quantity,
        };
        return { ...state, items: newItems, isOpen: true };
      }

      // Si no existe, añadir nuevo item
      return {
        ...state,
        items: [
          ...state.items,
          { product, quantity, variation, selectedAttributes },
        ],
        isOpen: true,
      };
    }

    case "REMOVE_ITEM": {
      return {
        ...state,
        items: state.items.filter(
          (item) =>
            getItemKey(item.product.id, item.variation?.id) !==
            getItemKey(action.payload.productId, action.payload.variationId)
        ),
      };
    }

    case "UPDATE_QUANTITY": {
      const { productId, variationId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (item) =>
              getItemKey(item.product.id, item.variation?.id) !==
              getItemKey(productId, variationId)
          ),
        };
      }

      return {
        ...state,
        items: state.items.map((item) =>
          getItemKey(item.product.id, item.variation?.id) ===
          getItemKey(productId, variationId)
            ? { ...item, quantity }
            : item
        ),
      };
    }

    case "CLEAR_CART":
      return { ...state, items: [] };

    case "TOGGLE_CART":
      return { ...state, isOpen: !state.isOpen };

    case "OPEN_CART":
      return { ...state, isOpen: true };

    case "CLOSE_CART":
      return { ...state, isOpen: false };

    case "LOAD_CART":
      return { ...state, items: action.payload };

    default:
      return state;
  }
}

const CART_STORAGE_KEY = "troncodrilo-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    isOpen: false,
  });

  // Cargar carrito de localStorage al montar
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const items = JSON.parse(saved) as CartItem[];
        dispatch({ type: "LOAD_CART", payload: items });
      }
    } catch {
      // Si hay error al parsear, ignorar
    }
  }, []);

  // Guardar carrito en localStorage cuando cambie
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  // Calcular totales
  const total = state.items.reduce((sum, item) => {
    const price = item.variation
      ? parseFloat(item.variation.price)
      : parseFloat(item.product.price);
    return sum + price * item.quantity;
  }, 0);

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const value: CartContextType = {
    items: state.items,
    isOpen: state.isOpen,
    addItem: (product, quantity = 1, variation, selectedAttributes) =>
      dispatch({
        type: "ADD_ITEM",
        payload: { product, quantity, variation, selectedAttributes },
      }),
    removeItem: (productId, variationId) =>
      dispatch({ type: "REMOVE_ITEM", payload: { productId, variationId } }),
    updateQuantity: (productId, quantity, variationId) =>
      dispatch({
        type: "UPDATE_QUANTITY",
        payload: { productId, variationId, quantity },
      }),
    clearCart: () => dispatch({ type: "CLEAR_CART" }),
    toggleCart: () => dispatch({ type: "TOGGLE_CART" }),
    openCart: () => dispatch({ type: "OPEN_CART" }),
    closeCart: () => dispatch({ type: "CLOSE_CART" }),
    total,
    itemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Hook personalizado para usar el carrito en cualquier componente
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return context;
}
