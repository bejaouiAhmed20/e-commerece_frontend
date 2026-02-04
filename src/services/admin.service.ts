import { api } from "./api";

export const AdminService = {
  // Products
  createProduct: (data: any) => api.post("/admin/products", data),
  updateProduct: (id: number, data: any) => api.patch(`/admin/products/${id}`, data),
  deleteProduct: (id: number) => api.delete(`/admin/products/${id}`),
  uploadProductImages: (id: number, files: FileList) => {
    const formData = new FormData();
    Array.from(files).forEach(file => {
      formData.append('images', file);
    });
    return api.post(`/admin/products/${id}/images`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  
  // Brands
  createBrand: (data: { name: string; slug: string }) => api.post("/admin/brands", data),
  updateBrand: (id: number, data: any) => api.patch(`/admin/brands/${id}`, data),
  deleteBrand: (id: number) => api.delete(`/admin/brands/${id}`),
  
  // Categories
  createCategory: (data: { name: string; slug: string }) => api.post("/admin/categories", data),
  updateCategory: (id: number, data: any) => api.patch(`/admin/categories/${id}`, data),
  deleteCategory: (id: number) => api.delete(`/admin/categories/${id}`),
  
  // Orders
  getOrders: (params?: any) => api.get("/admin/orders", { params }),
  getOrderById: (id: number) => api.get(`/admin/orders/${id}`),
  updateOrderStatus: (id: number, status: string) => api.patch(`/admin/orders/${id}/status`, { status }),
  
  // Users
  getUsers: () => api.get("/users"),
  updateUser: (id: number, data: any) => api.patch(`/users/${id}`, data),
  
  // Filters
  getFilters: () => api.get("/catalog/filters"),
};