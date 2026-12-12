export interface Product {
  id: number;
  name: string;
  description: string;
  vegeterian: boolean;
  spiciness: number;
  rate: number;
  price: number;
  image: string;
  canDelete: boolean;
}

export interface ProductsResponse {
  data: {
    products: Product[];
    hasMore: boolean;
  };
}

export interface Category {
    name: string;
    id: number;
    canDelete: boolean
}

export interface CategoryResponse {
    data: Category[]
}

export interface ProductDetailsModel {
  id: number;
  name: string;
  description: string;
  vegetarian: boolean;
  spiciness: number;
  rate: number;
  price: number;
  image: string;
  method: string;
  ingredients: string[];
  isUserCreated: boolean;
  key: string | null;
  categoryId: number;
  category: unknown | null;
  items: unknown[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductDetailsResponse {
  data: ProductDetailsModel;
}