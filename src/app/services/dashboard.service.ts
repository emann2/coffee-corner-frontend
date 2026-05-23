import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private http   = inject(HttpClient);
  private apiURL = 'http://localhost:3000';

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // ── PRODUCTS ──────────────────────────────────────────────
  getProducts(): Observable<any> {
    return this.http.get(`${this.apiURL}/products`);
  }

  addProduct(data: FormData): Observable<any> {
    const token = localStorage.getItem('token');
    return this.http.post(`${this.apiURL}/products`, data, {
      headers: new HttpHeaders({ 'Authorization': `Bearer ${token}` })
    });
  }

  updateProduct(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiURL}/products/${id}`, data, {
      headers: this.getHeaders()
    });
  }

  deleteProduct(id: string): Observable<any> {
    return this.http.delete(`${this.apiURL}/products/${id}`, {
      headers: this.getHeaders()
    });
  }

  // ── ORDERS ────────────────────────────────────────────────
  getAllOrders(): Observable<any> {
    return this.http.get(`${this.apiURL}/orders`, {
      headers: this.getHeaders()
    });
  }

  updateOrderStatus(orderId: string, status: string): Observable<any> {
    return this.http.patch(`${this.apiURL}/orders/${orderId}/status`, { status }, {
      headers: this.getHeaders()
    });
  }

  // ── USERS ─────────────────────────────────────────────────
  getAllUsers(): Observable<any> {
  return this.http.get(`${this.apiURL}/users`, {
    headers: this.getHeaders()
  });
}
}
