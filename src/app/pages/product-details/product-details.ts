import { Component, DestroyRef, inject, signal } from '@angular/core';
import { MainService } from '../../services/main-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product, ProductDetailsModel } from '../../models/main-models';
import { finalize } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Footer } from '../../components/footer/footer';
import { Navbar } from '../../components/navbar/navbar';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, Footer, Navbar, CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails {

  private mainService = inject(MainService)
  private route = inject(ActivatedRoute)
  private destroyRef = inject(DestroyRef)
  products = signal<Product[]>([]);
  foundProduct = signal<Product | null>(null);
  productDetails = signal<ProductDetailsModel | null>(null);

  isLoading = signal(true);
  hasError = signal(false);
  quantity = signal<number>(1);
  productId = signal<number>(0);

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const productId = Number(params.get('id'));

      this.isLoading.set(true);
      this.hasError.set(false);
      this.quantity.set(1);
      this.productDetails.set(null);

      this.mainService.getProductDetails(productId).subscribe({
        next: (res) => {
          this.productDetails.set(res.data);
        },
        error: () => {
          this.hasError.set(true);
        }
      });

      this.mainService.getProducts(7).pipe(
        finalize(() => this.isLoading.set(false)),
        takeUntilDestroyed(this.destroyRef)
      ).subscribe({
        next: (res) => {
          this.products.set(res.data.products);
          this.foundProduct.set(this.products().find((item) => item.id === productId) ?? null);
        },
        error: () => {
          this.hasError.set(true);
          this.foundProduct.set(null);
        }
      });
    });


  }
  
  addToCart() {
    const body = {
      productId: this.foundProduct()!.id,
      quantity: this.quantity()
    };

    this.mainService.addToCart(body).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  increaseQuantity(): void {
    this.quantity.update((value) => Math.min(value + 1, 12));
  }

  decreaseQuantity(): void {
    this.quantity.update((value) => Math.max(value - 1, 1));
  }

}
