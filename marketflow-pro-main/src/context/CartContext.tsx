import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Product } from "@/data/products";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CART_STORAGE_KEY = "marketflow_cart";

const CartContext = createContext<CartContextType | undefined>(undefined);

// Local Storage helper functions
const loadCartFromLocalStorage = (): CartItem[] => {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error loading cart from localStorage:", error);
    return [];
  }
};

const saveCartToLocalStorage = (items: CartItem[]) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Error saving cart to localStorage:", error);
  }
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = loadCartFromLocalStorage();
    setItems(storedCart);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    saveCartToLocalStorage(items);
  }, [items]);

  // Optional: Sync with Firestore when user is logged in
  const loadCartFromFirestore = useCallback(async () => {
    if (!user) return;

    try {
      const cartDoc = await getDoc(doc(db, "carts", user.uid));
      if (cartDoc.exists()) {
        const cartData = cartDoc.data();
        const firestoreItems = cartData.items || [];
        setItems(firestoreItems);
        saveCartToLocalStorage(firestoreItems); // Sync to localStorage
      }
    } catch (error) {
      console.error("Error loading cart from Firestore:", error);
    }
  }, [user]);

  const saveCartToFirestore = useCallback(async () => {
    if (!user) return;

    try {
      await setDoc(doc(db, "carts", user.uid), {
        items,
        updatedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Error saving cart to Firestore:", error);
    }
  }, [user, items]);

  // Load from Firestore when user logs in (optional)
  useEffect(() => {
    if (user) {
      loadCartFromFirestore();
    }
  }, [user, loadCartFromFirestore]);

  // Save to Firestore when cart changes and user is logged in (optional)
  useEffect(() => {
    if (user) {
      saveCartToFirestore();
    }
  }, [items, user, saveCartToFirestore]);

  const addToCart = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        toast.success(`Updated ${product.name} quantity`);
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      toast.success(`Added ${product.name} to cart`);
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
    toast.info("Item removed from cart");
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
