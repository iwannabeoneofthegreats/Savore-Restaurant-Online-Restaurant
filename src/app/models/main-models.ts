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

export interface ProductFilter {
  Query?: string;
  Vegetarian?: boolean;
  Spiciness?: number;
  Rate?: number;
  MinPrice?: number;
  MaxPrice?: number;
  CategoryId?: number;
  Take?: number;
  Page?: number;
}

export interface AddToCartRequest {
  productId: number;
  quantity: number
}

export interface AddToCartResponse {
  isSuccess: boolean;
  error: string | null;
}

export interface CartProduct {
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

export interface CartItem {
  id: number;
  quantity: number;
  product: CartProduct;
}

export interface CartData {
  totalItems: number;
  totalPrice: number;
  items: CartItem[];
}

export interface CartResponse {
  data: CartData;
}

export interface RemoveFromCartResponse {
  isSuccess: boolean;
  error: {
    message: string;
    statusCode: number;
  } | null;
}

export interface EditProductQuantityRequest {
  itemId: number
  quantity: number
}

export interface EditProductQuantityResponse {
  isSuccess: boolean;
  error: {
    message: string;
    statusCode: number;
  } | null;
}

export interface ProductFilter {
  Query?: string;
  Vegetarian?: boolean;
  Spiciness?: number;
  Rate?: number;
  MinPrice?: number;
  MaxPrice?: number;
  CategoryId?: number;
  Take?: number;
  Page?: number;
}

export interface CheckoutResponse {
  isSuccess: boolean;
  error: string | null;
}