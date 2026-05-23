import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, NgClass }                       from '@angular/common';
import { RouterLink, Router }                          from '@angular/router';
import { ProductService }                              from '../../services/product.service';
import { Product }                                     from '../../models/product-model/product-model-module';
import { CartService }                                 from '../../services/cart.service';

interface Category {
  id:    string;
  label: string;
  icon:  string;
}

@Component({
  selector:    'app-menu-page',
  standalone:  true,
  imports:     [CommonModule, NgClass, RouterLink],
  templateUrl: './menu.html',
  styleUrls:   ['./menu.scss'],
})
export class MenuPageComponent implements OnInit {

  // ── DI ────────────────────────────────────────────────────
  private svc    = inject(ProductService);
  private router = inject(Router);
  cartSvc        = inject(CartService);

  // ── STATE ─────────────────────────────────────────────────
  allProducts    = signal<Product[]>([]);
  loading        = signal(true);
  activeCategory = signal('all');
  currentPage    = signal(1);
  readonly limit = 12;

  // ── CATEGORIES ────────────────────────────────────────────
  categories: Category[] = [
    { id: 'all',         label: 'All Items',   icon: '●'  },
    { id: 'hot-coffee',  label: 'Hot Coffee',  icon: '☕' },
    { id: 'cold-drinks', label: 'Cold Drinks', icon: '🧊' },
    { id: 'sweets',      label: 'Sweets',      icon: '🍰' },
  ];

  // ── COMPUTED ──────────────────────────────────────────────
  featuredProducts = computed(() => this.allProducts().slice(0, 4));

  filteredProducts = computed(() => {
    const cat = this.activeCategory();
    const all = this.allProducts();
    if (cat === 'all') return all;
    return all.filter(p =>
      cat === 'hot-coffee'  ? /hot|coffee/.test(p.description?.toLowerCase() || '') :
      cat === 'cold-drinks' ? /cold|iced|frappe|smoothie/.test(p.description?.toLowerCase() || '') :
      cat === 'sweets'      ? /cake|cookie|pastry|sweet/.test(p.description?.toLowerCase() || '') :
      false
    );
  });

  totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredProducts().length / this.limit))
  );

  paginatedProducts = computed(() => {
    const start = (this.currentPage() - 1) * this.limit;
    return this.filteredProducts().slice(start, start + this.limit);
  });

  pageNumbers = computed(() =>
    Array.from({ length: this.totalPages() }, (_, i) => i + 1)
  );

  // ── LIFECYCLE ─────────────────────────────────────────────
  ngOnInit() {
    this.svc.getAllProducts().subscribe({
      next:  (products) => { this.allProducts.set(products); this.loading.set(false); },
      error: ()         => this.loading.set(false),
    });
  }

  // ── ACTIONS ───────────────────────────────────────────────
  setCategory(catId: string) {
    this.activeCategory.set(catId);
    this.currentPage.set(1);
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  addToCart(event: Event, product: Product) {
    event.stopPropagation();

    // لو مش logged in → روح للـ login
    if (!this.cartSvc.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.cartSvc.addItem(product._id!, 1, product.price).subscribe({
      next:  () => alert('Added To Cart 🛒'),
      error: (err) => console.error(err),
    });
  }

  // ── HELPERS ───────────────────────────────────────────────
  getImg(product: Product): string {
    return this.svc.getImageUrl(product.imgURL);
  }

  onImgError(event: Event) {
    (event.target as HTMLImageElement).src = 'assets/placeholder-coffee.jpg';
  }

  getProductBadge(product: Product): string {
    const text = (product.name + ' ' + product.description).toLowerCase();
    if (text.includes('best seller') || text.includes('bestseller')) return 'BEST SELLER';
    if (text.includes('staff pick'))                                  return 'STAFF PICK';
    if (text.includes('new'))                                         return 'NEW';
    if (text.includes('chef'))                                        return "CHEF'S CHOICE";
    if (text.includes('summer'))                                      return 'SUMMER HIT';
    if (text.includes('trend'))                                       return 'TRENDING';
    if (text.includes('season'))                                      return 'SEASONAL';
    if (text.includes('weekend'))                                     return 'WEEKEND SPECIAL';
    return '';
  }

  getBadgeClass(product: Product): string {
    const badge = this.getProductBadge(product).toLowerCase();
    if (badge.includes('best'))    return 'badge-seller';
    if (badge.includes('staff'))   return 'badge-staff';
    if (badge.includes('new'))     return 'badge-new';
    if (badge.includes('chef'))    return 'badge-chef';
    if (badge.includes('summer'))  return 'badge-summer';
    if (badge.includes('trend'))   return 'badge-trend';
    if (badge.includes('season'))  return 'badge-season';
    if (badge.includes('weekend')) return 'badge-weekend';
    return '';
  }
}
