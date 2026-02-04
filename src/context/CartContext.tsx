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

export const CartProvider = ({ children }: any) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const refreshCart = async () => {
    if (!user) {
      setCart([]);
      return;
    }
    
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
  };

  const addToCart = async (productId: number, quantity = 1) => {
    if (!user) {
      throw new Error('Please login to add items to cart');
    }
    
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
  };

  const updateCartItem = async (productId: number, quantity: number) => {
    if (!user) return;
    
    try {
      setLoading(true);
      await CartService.updateCartItem(productId, quantity);
      await refreshCart();
    } catch (error) {
      console.error('Failed to update cart item:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId: number) => {
    if (!user) return;
    
    try {
      setLoading(true);
      await CartService.removeFromCart(productId);
      await refreshCart();
    } catch (error) {
      console.error('Failed to remove from cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      await CartService.clearCart();
      setCart([]);
    } catch (error) {
      console.error('Failed to clear cart:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      refreshCart();
    } else {
      setCart([]);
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
