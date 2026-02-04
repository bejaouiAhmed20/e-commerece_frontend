import { api } from "./api";

export const ProductService = {
  getProducts: (params?: {
    page?: number;
    limit?: number;
    categoryId?: number;
    brandId?: number;
    minPrice?: number;
    maxPrice?: number;
    minRating?: number;
    inStock?: boolean;
    sort?: string;
    q?: string;
  }) => api.get("/catalog/products", { params }),
  
  getProductBySlug: (slug: string) => api.get(`/catalog/products/${slug}`),
  
  getProductById: (id: number) => api.get(`/catalog/products/id/${id}`),
  
  getFilters: () => api.get("/catalog/filters"),
};

// Legacy exports for backward compatibility
export const getProducts = ProductService.getProducts;
export const getProductById = (id: string) => ProductService.getProductById(Number(id));
