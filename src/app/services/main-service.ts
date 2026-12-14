import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { AddToCartRequest, AddToCartResponse, CartResponse, CategoryResponse, CheckoutResponse, EditProductQuantityRequest, EditProductQuantityResponse, ProductDetailsResponse, ProductFilter, ProductsResponse, RemoveFromCartResponse } from '../models/main-models';

@Injectable({
  providedIn: 'root',
})
export class MainService {

  private readonly http = inject(HttpClient)
  private readonly base_url = environment.ApiUrl

  getProducts(Take: number = 6, Page: number = 1): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(`${this.base_url}/products?Take=${Take}&Page=${Page}`)
  }

  getCategories(): Observable<CategoryResponse> {
    return this.http.get<CategoryResponse>(`${this.base_url}/categories`)
  }

  getProductDetails(id: number): Observable<ProductDetailsResponse> {
    return this.http.get<ProductDetailsResponse>(`${this.base_url}/products/${id}`)
  }

  addToCart(body: AddToCartRequest): Observable<AddToCartResponse> {
    return this.http.post<AddToCartResponse>(`${this.base_url}/cart/add-to-cart`,
      body
    )
  }

  getCart(): Observable<CartResponse> {
    return this.http.get<CartResponse>(`${this.base_url}/cart`)
  }

  removeFromCart(itemId: number): Observable<RemoveFromCartResponse> {
    return this.http.delete<RemoveFromCartResponse>(`${this.base_url}/cart/remove-from-cart/${itemId}`)
  }

  editProductQuantity(body: EditProductQuantityRequest): Observable<EditProductQuantityResponse> {
    return this.http.put<EditProductQuantityResponse>(`${this.base_url}/cart/edit-quantity`,
      body
    )
  }

  checkout(take: number, page: number): Observable<CheckoutResponse> {
    const params = new HttpParams()
    .set('Take', take)
    .set('Page', page)


    return this.http.post<CheckoutResponse>(`${this.base_url}/cart/checkout`,
      {params}
    )
  }

  getFilteredProducts(filters: ProductFilter): Observable<ProductsResponse> {
    let params = new HttpParams

    Object.entries(filters).forEach(([key, value]) => {
      if(value !== undefined && value !== null && value !== '') {
        params = params.set(key, value)
      }

    })

    return this.http.get<ProductsResponse>(`${this.base_url}/products/filter`,
      {params}
    )
  }

}
