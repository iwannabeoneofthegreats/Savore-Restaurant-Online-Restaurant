import { Component, DestroyRef, inject, signal } from '@angular/core';
import { MainService } from '../../services/main-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product, ProductDetailsModel } from '../../models/main-models';
import { finalize } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Footer } from '../../components/footer/footer';
import { Navbar } from '../../components/navbar/navbar';
import { CurrencyPipe } from '@angular/common';
import { UserService } from '../../services/user-service';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, Footer, Navbar, CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails {

  private mainService = inject(MainService)
  private route = inject(ActivatedRoute)
  private router = inject(Router)
  private destroyRef = inject(DestroyRef)
  private userService = inject(UserService)

  profile = this.userService.profile
  products = signal<Product[]>([]);
  foundProduct = signal<Product | null>(null);
  productDetails = signal<ProductDetailsModel | null>(null);

  isLoading = signal(true);
  hasError = signal(false);
  quantity = signal<number>(1);
  productId = signal<number>(0);
  successMessage = signal(false)
  successProductName = signal('')
  private successMessageTimeout?: ReturnType<typeof setTimeout>;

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

  navigateToLogin(): void {
    this.router.navigate(['/auth/login'])
  }
  
  addToCart() {
    this.successMessage.set(false);
    clearTimeout(this.successMessageTimeout);

    const body = {
      productId: this.foundProduct()!.id,
      quantity: this.quantity()
    };

    this.mainService.addToCart(body).subscribe({
      next: (res) => {
        if (res.isSuccess) {
          this.successProductName.set(this.foundProduct()?.name ?? '')
          this.successMessage.set(true);
          this.successMessageTimeout = setTimeout(() => this.successMessage.set(false), 3500);
        } else {
          console.error(res.error);
        }
      },
      error: (err) => {
        console.error(err);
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
