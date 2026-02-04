export interface Brand {
  id: number;
  name: string;
  slug: string;
  isActive: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  isActive: boolean;
}

export interface Product {
  id: number;
  title: string;
  slug: string;
  brandId: number;
  categoryId: number;
  brand?: Brand;
  category?: Category;
  price: string;
  discount: number;
  badge?: string | null;
  stock: number;
  images: string[];
  sizeMl?: string | null;
  notes: string[];
  description?: string | null;
  ratingAvg: string;
  ratingCount: number;
  isActive: boolean;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface FiltersResponse {
  categories: Category[];
  brands: Brand[];
  priceRange: {
    min: number;
    max: number;
  };
}