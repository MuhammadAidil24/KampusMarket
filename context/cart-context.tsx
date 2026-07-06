import type { Product } from "@/types/product";
import React, {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

type CartContextType = {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  isInCart: (productId: number) => boolean;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);

  function addItem(product: Product) {
    setItems((prev) => {
      // Cegah produk yang sama masuk 2x
      if (prev.some((item) => item.id === product.id)) return prev;
      return [...prev, product];
    });
  }

  function removeItem(productId: number) {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  }

  function isInCart(productId: number) {
    return items.some((item) => item.id === productId);
  }

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, isInCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart harus dipakai di dalam CartProvider");
  }
  return context;
}
