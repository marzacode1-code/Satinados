"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartItem = {
  slug: string;
  name: string;
  price: number; // COP
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  remove: (slug: string) => void;
  setQuantity: (slug: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "skh-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Cargar desde localStorage al montar
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignora almacenamiento no disponible */
    }
    setHydrated(true);
  }, []);

  // Guardar en localStorage al cambiar
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignora */
    }
  }, [items, hydrated]);

  // Al cargar, re-sincroniza con el servidor: el precio del DÍA manda.
  // Si un descuento terminó, se ve el precio lleno; si un producto quedó
  // inactivo o agotado, se quita del carrito. Corre una vez tras hidratar.
  useEffect(() => {
    if (!hydrated) return;
    const slugs = items.map((i) => i.slug);
    if (slugs.length === 0) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/precios", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slugs }),
        });
        const data = await res.json();
        if (cancelled || !Array.isArray(data.items)) return;
        const map = new Map<string, { price: number | null; name: string; available: boolean }>(
          data.items.map((it: { slug: string; price: number | null; name: string; available: boolean }) => [it.slug, it]),
        );
        setItems((prev) =>
          prev.flatMap((i) => {
            const cur = map.get(i.slug);
            if (!cur) return [i]; // sin info: se deja igual
            if (!cur.available || cur.price == null) return []; // inactivo/agotado → fuera
            return [{ ...i, name: cur.name ?? i.name, price: cur.price }];
          }),
        );
      } catch {
        /* si falla, se queda con lo guardado */
      }
    })();
    return () => {
      cancelled = true;
    };
    // Solo al terminar de hidratar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  const add: CartContextValue["add"] = (item, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.slug === item.slug);
      if (found) {
        return prev.map((i) =>
          i.slug === item.slug ? { ...i, quantity: i.quantity + qty } : i,
        );
      }
      return [...prev, { ...item, quantity: qty }];
    });
  };

  const remove: CartContextValue["remove"] = (slug) =>
    setItems((prev) => prev.filter((i) => i.slug !== slug));

  const setQuantity: CartContextValue["setQuantity"] = (slug, qty) =>
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.slug !== slug)
        : prev.map((i) => (i.slug === slug ? { ...i, quantity: qty } : i)),
    );

  const clear = () => setItems([]);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((n, i) => n + i.quantity, 0);
    const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
    return { items, count, total, add, remove, setQuantity, clear };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
