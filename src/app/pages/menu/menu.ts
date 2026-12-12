import { Component, inject, signal } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { MainService } from '../../services/main-service';
import { Product } from '../../models/main-models';

@Component({
  selector: 'app-menu',
  imports: [Navbar, Footer, RouterLink ],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu {


  private readonly mainService = inject(MainService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  products = signal<Product[]>([]);
  currentPage = signal(1);

  pageSize = 12;

  hasMore = signal(false);
  isLoading = signal(false);
  hasError = signal(false);

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const page = Math.max(1, Number(params['page']) || 1);

      this.loadProducts(page);
    });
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
    if (this.hasMore() && !this.isLoading()) {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { page: this.currentPage() + 1 }
      });
    }
  }

  previousPage(): void {
    if (this.currentPage() > 1 && !this.isLoading()) {
      const page = this.currentPage() - 1;

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: page === 1 ? { page: null } : { page }
      });
    }
  }


}
