import { Component, inject, signal } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { MainService } from '../../services/main-service';
import { Product } from '../../models/main-models';

@Component({
  selector: 'app-menu',
  imports: [Navbar, Footer, RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu {


  private readonly mainService = inject(MainService);

  products = signal<Product[]>([]);
  currentPage = signal(1);

  pageSize = 12;

  hasMore = signal(false);
  isLoading = signal(false);
  hasError = signal(false);

  ngOnInit(): void {
    this.loadProducts(1);
  }

  loadProducts(page: number): void {
    if (page < 1 || this.isLoading()) return;

    this.isLoading.set(true);
    this.hasError.set(false);

    this.mainService.getProducts(this.pageSize, page)
      .pipe(
        finalize(() => this.isLoading.set(false))
      )
      .subscribe({
        next: (res) => {
          this.products.set(res.data.products);
          this.hasMore.set(res.data.hasMore);
          this.currentPage.set(page);
        },
        error: (err) => {
          console.error(err);
          this.hasError.set(true);
        }
      });
  }

  nextPage(): void {
    if (this.hasMore()) {
      this.loadProducts(this.currentPage() + 1);
    }
  }

  previousPage(): void {
    this.loadProducts(this.currentPage() - 1);
  }


}
