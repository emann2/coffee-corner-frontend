import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap, catchError, of } from 'rxjs';
import { ICart, ICartItem, ICartResponse, IGuestCartItem } from '../models/product-model/cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private http = inject(HttpClient);
  private apiURL = "http://localhost:3000/cart";

  // Signals
  cartSignal = signal<ICart>({ items: [], cartTotal: 0 });
  loadingSignal = signal<boolean>(false);
  errorSignal = signal<string | null>(null);

  // Computed values
  itemCount = computed(() => this.cartSignal().items.length);
  totalItems = computed(() =>
    this.cartSignal().items.reduce((sum, item) => sum + item.quantity, 0)
  );
  cartTotal = computed(() => this.cartSignal().cartTotal);

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // GET /cart
  getMyCart(): Observable<ICartResponse> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    return this.http.get<ICartResponse>(this.apiURL, {
      headers: this.getAuthHeaders()
    }).pipe(
      tap(response => {
        if (response.success) {
          this.cartSignal.set(response.cart);
        }
        this.loadingSignal.set(false);
      }),
      catchError(error => {
        this.errorSignal.set(error.message || 'Failed to load cart');
        this.loadingSignal.set(false);
        console.error('Error fetching cart:', error);
        return of({
          success: false,
          cart: { items: [], cartTotal: 0 },
          message: error.message
        } as ICartResponse);
      })
    );
  }

  // POST /cart/add
  addItem(productId: string, quantity: number = 1, price: number): Observable<ICartResponse> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    return this.http.post<ICartResponse>(
      `${this.apiURL}/add`,
      { productId, quantity, price },
      { headers: this.getAuthHeaders() }
    ).pipe(
      tap(response => {
        if (response.success) {
          this.cartSignal.set(response.cart);
        }
        this.loadingSignal.set(false);
      }),
      catchError(error => {
        this.errorSignal.set(error.message || 'Failed to add item');
        this.loadingSignal.set(false);
        throw error;
      })
    );
  }

  // PUT /cart/update
  updateQuantity(productId: string, quantity: number): Observable<ICartResponse> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    return this.http.put<ICartResponse>(
      `${this.apiURL}/update`,
      { productId, quantity },
      { headers: this.getAuthHeaders() }
    ).pipe(
      tap(response => {
        if (response.success) {
          this.cartSignal.set(response.cart);
        }
        this.loadingSignal.set(false);
      }),
      catchError(error => {
        this.errorSignal.set(error.message || 'Failed to update quantity');
        this.loadingSignal.set(false);
        throw error;
      })
    );
  }

  // DELETE /cart/remove/:id
  removeItem(productId: string): Observable<ICartResponse> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    return this.http.delete<ICartResponse>(
      `${this.apiURL}/remove/${productId}`,
      { headers: this.getAuthHeaders() }
    ).pipe(
      tap(response => {
        if (response.success) {
          this.cartSignal.set(response.cart);
        }
        this.loadingSignal.set(false);
      }),
      catchError(error => {
        this.errorSignal.set(error.message || 'Failed to remove item');
        this.loadingSignal.set(false);
        throw error;
      })
    );
  }

  // DELETE /cart/clear
  clearCart(): Observable<ICartResponse> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    return this.http.delete<ICartResponse>(
      `${this.apiURL}/clear`,
      { headers: this.getAuthHeaders() }
    ).pipe(
      tap(response => {
        if (response.success) {
          this.cartSignal.set({ items: [], cartTotal: 0 });
        }
        this.loadingSignal.set(false);
      }),
      catchError(error => {
        this.errorSignal.set(error.message || 'Failed to clear cart');
        this.loadingSignal.set(false);
        throw error;
      })
    );
  }

  // POST /cart/merge
  mergeGuestCart(guestItems: IGuestCartItem[]): Observable<ICartResponse> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    return this.http.post<ICartResponse>(
      `${this.apiURL}/merge`,
      { guestItems },
      { headers: this.getAuthHeaders() }
    ).pipe(
      tap(response => {
        if (response.success) {
          this.cartSignal.set(response.cart);
          localStorage.removeItem('guestCart');
        }
        this.loadingSignal.set(false);
      }),
      catchError(error => {
        this.errorSignal.set(error.message || 'Failed to merge cart');
        this.loadingSignal.set(false);
        throw error;
      })
    );
  }

  // GET PRODUCT ID
  getProductId(item: ICartItem): string {
    return String(item.product._id);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  clearError(): void {
    this.errorSignal.set(null);
  }

  resetCart(): void {
    this.cartSignal.set({ items: [], cartTotal: 0 });
    this.errorSignal.set(null);
  }

}
