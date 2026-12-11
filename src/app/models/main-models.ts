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