import { createContext, useContext, useState, useEffect } from "react";
import type { Product } from "../types/product";
import { CartService } from "../services/cart.service";
import { useAuth } from "./AuthContext";

type CartItem = {
  id: number;
  productId: number;
  quantity: number;
  product: Product;
};

type CartContextType = {
  cart: CartItem[];
  loading: boolean;
  addToCart: (productId: number, quantity?: number) => Promise<void>;
  updateCartItem: (productId: number, quantity: number) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
};

const CartContext = createContext<CartContextType | null>(null);

const CART_STORAGE_KEY = 'ecommerce_cart';

export const CartProvider = ({ children }: any) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  // Load cart from localStorage
  const loadLocalCart = () => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  // Save cart to localStorage
  const saveLocalCart = (cartItems: CartItem[]) => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  };

  // Merge local cart with server cart when user logs in
  const mergeWithServerCart = async (localCart: CartItem[]) => {
    if (localCart.length === 0) return;
    
    try {
      for (const item of localCart) {
        await CartService.addToCart(item.productId, item.quantity);
      }
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch (error) {
      console.error('Failed to merge cart:', error);
    }
  };

  const refreshCart = async () => {
    if (user) {
      // User is logged in - use server cart
      try {
        setLoading(true);
        const response = await CartService.getCart();
        setCart(response.data.items || []);
      } catch (error: any) {
        if (error.response?.status !== 401) {
          console.error('Failed to fetch cart:', error);
        }
        setCart([]);
      } finally {
        setLoading(false);
      }
    } else {
      // User not logged in - use localStorage
      const localCart = loadLocalCart();
      setCart(localCart);
    }
  };

  const addToCart = async (productId: number, quantity = 1) => {
    if (user) {
      // User logged in - use server
      try {
        setLoading(true);
        await CartService.addToCart(productId, quantity);
        await refreshCart();
      } catch (error) {
        console.error('Failed to add to cart:', error);
        throw error;
      } finally {
        setLoading(false);
      }
    } else {
      // User not logged in - use localStorage
      try {
        // Get product details using the correct API endpoint
        const response = await fetch(`http://localhost:3000/api/catalog/products/id/${productId}`);
        if (!response.ok) throw new Error('Product not found');
        const productData = await response.json();
        
        const existingItemIndex = cart.findIndex(item => item.productId === productId);
        let newCart;
        
        if (existingItemIndex >= 0) {
          newCart = [...cart];
          newCart[existingItemIndex].quantity += quantity;
        } else {
          const newItem: CartItem = {
            id: Date.now(), // temporary ID
            productId,
            quantity,
            product: productData
          };
          newCart = [...cart, newItem];
        }
        
        setCart(newCart);
        saveLocalCart(newCart);
      } catch (error) {
        console.error('Failed to add to cart:', error);
        throw error;
      }
    }
  };

  const updateCartItem = async (productId: number, quantity: number) => {
    if (user) {
      // User logged in - use server
      try {
        setLoading(true);
        await CartService.updateCartItem(productId, quantity);
        await refreshCart();
      } catch (error) {
        console.error('Failed to update cart item:', error);
      } finally {
        setLoading(false);
      }
    } else {
      // User not logged in - use localStorage
      const newCart = cart.map(item => 
        item.productId === productId ? { ...item, quantity } : item
      );
      setCart(newCart);
      saveLocalCart(newCart);
    }
  };

  const removeFromCart = async (productId: number) => {
    if (user) {
      // User logged in - use server
      try {
        setLoading(true);
        await CartService.removeFromCart(productId);
        await refreshCart();
      } catch (error) {
        console.error('Failed to remove from cart:', error);
      } finally {
        setLoading(false);
      }
    } else {
      // User not logged in - use localStorage
      const newCart = cart.filter(item => item.productId !== productId);
      setCart(newCart);
      saveLocalCart(newCart);
    }
  };

  const clearCart = async () => {
    if (user) {
      // User logged in - use server
      try {
        setLoading(true);
        await CartService.clearCart();
        setCart([]);
      } catch (error) {
        console.error('Failed to clear cart:', error);
      } finally {
        setLoading(false);
      }
    } else {
      // User not logged in - use localStorage
      setCart([]);
      localStorage.removeItem(CART_STORAGE_KEY);
    }
  };

  useEffect(() => {
    if (user) {
      // User just logged in - merge local cart with server cart
      const localCart = loadLocalCart();
      if (localCart.length > 0) {
        mergeWithServerCart(localCart).then(() => refreshCart());
      } else {
        refreshCart();
      }
    } else {
      // User logged out or not logged in - load from localStorage
      refreshCart();
    }
  }, [user]);

  return (
    <CartContext.Provider value={{ 
      cart, 
      loading, 
      addToCart, 
      updateCartItem, 
      removeFromCart, 
      clearCart, 
      refreshCart 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
