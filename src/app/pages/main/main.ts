import { Component, inject, signal } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { MainService } from '../../services/main-service';
import { Product } from '../../models/main-models';
import { finalize } from 'rxjs';
import { Footer } from '../../components/footer/footer';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [Navbar, Footer, RouterLink],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {

  private readonly mainService = inject(MainService)
  featuredProducts = signal<Product[]>([])
  isLoading = signal(false)
  hasError = signal(false)

  getProducts(): void {
    this.isLoading.set(true)
    this.hasError.set(false)

    this.mainService.getProducts().pipe(finalize(() => this.isLoading.set(false))
  ).subscribe({
    next: (res) => {
      this.featuredProducts.set(res.data.products)
    },
    error: (err) => {
      console.log(err);
      this.hasError.set(true)
    }
  })
  }

  ngOnInit() {
    this.getProducts()
  }

}
