import { api } from "./api";

export const CartService = {
  getCart: () => api.get("/cart"),
  
  addToCart: (productId: number, quantity: number) => 
    api.post("/cart/items", { productId, quantity }),
  
  updateCartItem: (productId: number, quantity: number) => 
    api.patch("/cart/items", { productId, quantity }),
  
  removeFromCart: (productId: number) => 
    api.delete("/cart/items", { params: { productId } }),
  
  clearCart: () => api.delete("/cart"),
  
  mergeCart: (items: Array<{ productId: number; quantity: number }>) => 
    api.post("/cart/merge", { items }),
};