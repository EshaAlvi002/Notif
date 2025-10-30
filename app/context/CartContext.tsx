//app/context/CartContext.tsx

"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "../shop/data";

type CartItem = Product & { quantity: number };

type CartContextType = {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  console.log("CartProvider rendered"); // ADD THIS
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    console.log("addToCart called with:", product); // ADD THIS
    setCart(prev => {
      const existing = prev.find(i => i.slug === product.slug);
      if (existing) {
        const updated = prev.map(i =>
          i.slug === product.slug ? { ...i, quantity: i.quantity + 1 } : i
        );
        console.log("Updated cart:", updated); // ADD THIS
        return updated;
      }
      const newCart = [...prev, { ...product, quantity: 1 }];
      console.log("New cart:", newCart); // ADD THIS
      return newCart;
    });
  };

  const removeFromCart = (slug: string) =>
    setCart(prev => prev.filter(i => i.slug !== slug));

  const clearCart = () => setCart([]);

  console.log("Current cart state:", cart); // ADD THIS

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
};