import { Component, inject, signal } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { MainService } from '../../services/main-service';
import { Product, ProductFilter } from '../../models/main-models';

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

  searchQuery = signal('');
  vegetarian = signal<boolean | undefined>(undefined);
  spiciness = signal<number | undefined>(undefined);
  rate = signal<number | undefined>(undefined);
  minPrice = signal<number | undefined>(undefined);
  maxPrice = signal<number | undefined>(undefined);
  categoryId = signal<number | undefined>(undefined);

  toNumber(value: string): number {
    return Number(value);
  }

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

    const filters: ProductFilter = {
      Query: this.searchQuery().trim() || undefined,
      Vegetarian: this.vegetarian(),
      Spiciness: this.spiciness(),
      Rate: this.rate(),
      MinPrice: this.minPrice(),
      MaxPrice: this.maxPrice(),
      CategoryId: this.categoryId(),
      Take: this.pageSize,
      Page: page
    };

    this.mainService.getFilteredProducts(filters)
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
          console.log(err);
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

  applyFilters(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        page: 1,
        Query: this.searchQuery() || null,
        Vegetarian: this.vegetarian() ?? null,
        Spiciness: this.spiciness() ?? null,
        Rate: this.rate() ?? null,
        MinPrice: this.minPrice() ?? null,
        MaxPrice: this.maxPrice() ?? null,
        CategoryId: this.categoryId() ?? null
      }
    });
  }

  clearFilters(): void {
    this.searchQuery.set('');
    this.vegetarian.set(undefined);
    this.spiciness.set(undefined);
    this.rate.set(undefined);
    this.minPrice.set(undefined);
    this.maxPrice.set(undefined);
    this.categoryId.set(undefined);

    this.applyFilters();
  }

}
