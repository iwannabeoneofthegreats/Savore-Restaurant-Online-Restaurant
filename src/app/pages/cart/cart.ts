import { Component, inject, signal, OnInit } from '@angular/core';
import { UserService } from '../../services/user-service';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { RouterLink } from '@angular/router';
import { MainService } from '../../services/main-service';
import { finalize } from 'rxjs';
import { CartData } from '../../models/main-models';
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

  cartData = signal<CartData | null>(null);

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
}