"use client";

import { useState, useEffect, useRef, createContext, useContext } from "react";

export interface CartItem {
  _id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: any, quantity: number, size?: string, color?: string) => void;
  removeFromCart: (itemId: string, size?: string, color?: string) => void;
  updateQuantity: (itemId: string, quantity: number, size?: string, color?: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<any>(null);
  const initialized = useRef(false);

  // Check auth and sync cart on mount
  useEffect(() => {
    async function initCart() {
      try {
        // Load local cart first for instant display
        const localCartStr = localStorage.getItem("nur-cart");
        const localCart: CartItem[] = localCartStr ? JSON.parse(localCartStr) : [];

        const authRes = await fetch("/api/auth/me");
        const authData = await authRes.json();

        if (authData.user) {
          setUser(authData.user);

          const cartRes = await fetch("/api/cart");
          const cartData = await cartRes.json();

          let dbCartItems: CartItem[] = [];
          if (cartData.cart && Array.isArray(cartData.cart)) {
            dbCartItems = cartData.cart
              .filter((item: any) => item.product)
              .map((item: any) => ({
                _id: item.product._id,
                name: item.product.name,
                slug: item.product.slug,
                price: item.product.price,
                image: item.product.images?.[0] || "/placeholder.png",
                quantity: item.quantity,
                size: item.size,
                color: item.color,
              }));
          }

          if (localCart.length > 0) {
            const mergedCart = [...dbCartItems];
            localCart.forEach((localItem: CartItem) => {
              const existingIndex = mergedCart.findIndex(
                (i) => i._id === localItem._id && i.size === localItem.size && i.color === localItem.color
              );
              if (existingIndex > -1) {
                mergedCart[existingIndex].quantity += localItem.quantity;
              } else {
                mergedCart.push(localItem);
              }
            });
            setCart(mergedCart);
            localStorage.removeItem("nur-cart");
          } else {
            setCart(dbCartItems);
          }
        } else {
          // Guest user — use local storage cart
          setCart(localCart);
        }
      } catch (e) {
        console.error("Cart init failed:", e);
        // Fallback: try loading from localStorage
        try {
          const fallback = localStorage.getItem("nur-cart");
          if (fallback) setCart(JSON.parse(fallback));
        } catch {}
      } finally {
        initialized.current = true;
      }
    }
    initCart();
  }, []);

  // Sync cart to localStorage or DB — only after initialization
  useEffect(() => {
    if (!initialized.current) return;

    if (!user) {
      localStorage.setItem("nur-cart", JSON.stringify(cart));
    } else {
      const timeoutId = setTimeout(() => {
        fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cart }),
        }).catch(err => console.error("DB cart sync failed:", err));
      }, 500);
      return () => clearTimeout(timeoutId);
    }
  }, [cart, user]);

  const addToCart = (product: any, quantity: number, size?: string, color?: string) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item._id === product._id && item.size === size && item.color === color
      );

      if (existing) {
        return prev.map((item) =>
          item._id === product._id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...prev,
        {
          _id: product._id,
          name: product.name,
          slug: product.slug,
          price: product.price,
          image: product.images?.[0] || "/placeholder.png",
          quantity,
          size,
          color,
        },
      ];
    });
  };

  const removeFromCart = (itemId: string, size?: string, color?: string) => {
    setCart((prev) => prev.filter(
      (item) => !(item._id === itemId && item.size === size && item.color === color)
    ));
  };

  const updateQuantity = (itemId: string, quantity: number, size?: string, color?: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item._id === itemId && item.size === size && item.color === color
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
