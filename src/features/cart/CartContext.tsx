import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, Meal } from '../../types';

export const CART_STORAGE_KEY = 'tdb_cart_v1';

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalAmountInr: number;
  cartCentreId: string | null;
  addItem: (meal: Meal) => void;
  incrementItem: (mealId: string) => void;
  decrementItem: (mealId: string) => void;
  removeItem: (mealId: string) => void;
  clearCart: () => void;
  getItemQuantity: (mealId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function isValidCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.mealId === 'string' &&
    typeof candidate.centreId === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.priceInr === 'number' &&
    Number.isFinite(candidate.priceInr) &&
    candidate.priceInr >= 0 &&
    typeof candidate.quantity === 'number' &&
    Number.isInteger(candidate.quantity) &&
    candidate.quantity > 0
  );
}

function readCartFromStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartItem);
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => readCartFromStorage());

  useEffect(() => {
    try {
      if (items.length === 0) {
        window.localStorage.removeItem(CART_STORAGE_KEY);
      } else {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      }
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [items]);

  const addItem = useCallback((meal: Meal) => {
    if (!meal.active) return;
    setItems((prev) => {
      const existing = prev.find((item) => item.mealId === meal.id);
      if (existing) {
        return prev.map((item) =>
          item.mealId === meal.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          mealId: meal.id,
          centreId: meal.centreId,
          name: meal.name,
          priceInr: meal.priceInr,
          quantity: 1,
        },
      ];
    });
  }, []);

  const incrementItem = useCallback((mealId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.mealId === mealId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }, []);

  const decrementItem = useCallback((mealId: string) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.mealId === mealId ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((mealId: string) => {
    setItems((prev) => prev.filter((item) => item.mealId !== mealId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getItemQuantity = useCallback(
    (mealId: string) => items.find((item) => item.mealId === mealId)?.quantity ?? 0,
    [items],
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const totalAmountInr = useMemo(
    () => items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0),
    [items],
  );

  const cartCentreId = items[0]?.centreId ?? null;

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      totalAmountInr,
      cartCentreId,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      getItemQuantity,
    }),
    [
      items,
      totalItems,
      totalAmountInr,
      cartCentreId,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      getItemQuantity,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider.');
  }
  return ctx;
}
