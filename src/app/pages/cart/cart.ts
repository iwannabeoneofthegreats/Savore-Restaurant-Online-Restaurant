import { Component, inject, signal, OnInit } from '@angular/core';
import { UserService } from '../../services/user-service';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { RouterLink } from '@angular/router';
import { MainService } from '../../services/main-service';
import { finalize } from 'rxjs';
import { CartData, EditProductQuantityRequest } from '../../models/main-models';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [Navbar, Footer, RouterLink, CurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart implements OnInit {

  private userService = inject(UserService);
  private mainService = inject(MainService);

  profile = this.userService.profile;

  isLoading = signal(false);
  hasError = signal(false);
  removeSuccess = signal(false);
  successMessage = signal(false);

  cartData = signal<CartData | null>(null);
  private removeSuccessTimeout?: ReturnType<typeof setTimeout>;
  private successMessageTimeout?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    if (this.profile()) {
      this.getCart();
    }
  }

  getCart(): void {
    this.isLoading.set(true);
    this.hasError.set(false);

    this.mainService.getCart()
      .pipe(
        finalize(() => this.isLoading.set(false))
      )
      .subscribe({
        next: (res) => {
          this.cartData.set(res.data);
        },
        error: (err) => {
          console.error(err);
          this.hasError.set(true);
        }
      });
  }

  removeFromCart(itemId: number): void {
    this.removeSuccess.set(false);
    clearTimeout(this.removeSuccessTimeout);

    this.mainService.removeFromCart(itemId).subscribe({
      next: (res) => {
        if(res.isSuccess){
          this.removeSuccess.set(true);
          this.removeSuccessTimeout = setTimeout(() => this.removeSuccess.set(false), 3500);
          this.getCart()
        } else {
          console.error(res.error?.message);

        }
      },
      error: (err) => {
        console.error(err);
      }
    })
  }

  editProductQuantity(itemId: number, quantity: number): void {
    const body: EditProductQuantityRequest = {
      itemId,
      quantity
    };

    this.mainService.editProductQuantity(body)
      .subscribe({
        next: (res) => {
          if (res.isSuccess) {
            this.getCart();
          } else {
            console.error(res.error?.message ?? 'Could not update quantity.');
          }
        },
        error: (err) => {
          console.error(err);
        }
      });
  }


  checkout(): void {
    this.successMessage.set(false);
    clearTimeout(this.successMessageTimeout);

    this.mainService.checkout(1, 1).subscribe({
      next: (res) => {
        if (res.isSuccess) {
          this.getCart()
          this.successMessage.set(true);
          this.successMessageTimeout = setTimeout(() => this.successMessage.set(false), 3500);
        } else {
          console.error(res.error ?? 'Checkout failed.');
        }
      },
      error: (err) => {
        console.error(err);
      }
    })
  }

}