"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";

const STORAGE_KEY = "rojasport-cart-v1";
const MAX_QUANTITY = 99;

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export type NewCartItem = Omit<CartItem, "key" | "quantity">;

interface CartState {
  items: CartItem[];
  ready: boolean;
}

type CartAction =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; item: CartItem }
  | { type: "remove"; key: string }
  | { type: "quantity"; key: string; quantity: number }
  | { type: "clear" };

interface CartContextValue {
  items: CartItem[];
  isReady: boolean;
  count: number;
  subtotal: number;
  addItem: (item: NewCartItem, quantity?: number) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));
}

function buildKey(item: Pick<CartItem, "productId" | "size" | "color">): string {
  return [item.productId, item.size, item.color].join("::");
}

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;

  const item = value as Record<string, unknown>;

  return (
    typeof item.key === "string" &&
    typeof item.productId === "string" &&
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    typeof item.image === "string" &&
    typeof item.size === "string" &&
    typeof item.color === "string" &&
    typeof item.quantity === "number" &&
    Number.isFinite(item.quantity)
  );
}

function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(isCartItem).map((item) => ({
      ...item,
      key: buildKey(item),
      quantity: clampQuantity(item.quantity),
    }));
  } catch {
    return [];
  }
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "hydrate":
      return { items: action.items, ready: true };

    case "add": {
      const existing = state.items.find(
        (item) => item.key === action.item.key,
      );

      if (!existing) {
        return { ...state, items: [...state.items, action.item] };
      }

      return {
        ...state,
        items: state.items.map((item) =>
          item.key === action.item.key
            ? {
                ...item,
                quantity: clampQuantity(item.quantity + action.item.quantity),
              }
            : item,
        ),
      };
    }

    case "remove":
      return {
        ...state,
        items: state.items.filter((item) => item.key !== action.key),
      };

    case "quantity":
      return {
        ...state,
        items: state.items.map((item) =>
          item.key === action.key
            ? { ...item, quantity: clampQuantity(action.quantity) }
            : item,
        ),
      };

    case "clear":
      return { ...state, items: [] };

    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    ready: false,
  });

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    dispatch({ type: "hydrate", items: parseStoredCart(stored) });
  }, []);

  useEffect(() => {
    if (!state.ready) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Storage can be unavailable in private mode; the cart still works in memory.
    }
  }, [state.items, state.ready]);

  const addItem = useCallback(
    (item: NewCartItem, quantity = 1) => {
      dispatch({
        type: "add",
        item: {
          ...item,
          key: buildKey(item),
          quantity: clampQuantity(quantity),
        },
      });
    },
    [],
  );

  const removeItem = useCallback((key: string) => {
    dispatch({ type: "remove", key });
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    dispatch({ type: "quantity", key, quantity });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "clear" });
  }, []);

  const { count, subtotal } = useMemo(() => {
    return state.items.reduce(
      (totals, item) => ({
        count: totals.count + item.quantity,
        subtotal: totals.subtotal + item.price * item.quantity,
      }),
      { count: 0, subtotal: 0 },
    );
  }, [state.items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      isReady: state.ready,
      count,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [
      state.items,
      state.ready,
      count,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }

  return context;
}
