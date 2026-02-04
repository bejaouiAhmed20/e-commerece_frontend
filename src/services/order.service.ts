import { api } from "./api";

export const OrderService = {
  createOrder: (data: {
    currency?: string;
    shippingFullName: string;
    shippingPhone: string;
    shippingAddressLine1: string;
    shippingAddressLine2?: string;
    shippingCity: string;
    shippingState?: string;
    shippingPostalCode: string;
    shippingCountry?: string;
  }) => api.post("/orders", data),
  
  createGuestOrder: (data: {
    currency?: string;
    shippingFullName: string;
    shippingPhone: string;
    shippingAddressLine1: string;
    shippingAddressLine2?: string;
    shippingCity: string;
    shippingState?: string;
    shippingPostalCode: string;
    shippingCountry?: string;
    items: Array<{ productId: number; quantity: number }>;
  }) => api.post("/orders/guest", data),
  
  getOrders: (params?: {
    page?: number;
    limit?: number;
  }) => api.get("/orders", { params }),
  
  getOrderById: (id: number) => api.get(`/orders/${id}`),
  
  cancelOrder: (id: number) => api.post(`/orders/${id}/cancel`),
};