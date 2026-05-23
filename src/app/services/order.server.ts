import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/order';

export interface CreateOrderPayload {
  paymentMethod: 'cash' | 'credit';
  cardNumber?: string;
  shippingAddress?: string;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private baseUrl = 'http://localhost:3000/orders';

  constructor(private http: HttpClient) {}

  createOrder(payload: CreateOrderPayload): Observable<{ success: boolean; order: Order }> {
    return this.http.post<{ success: boolean; order: Order }>(this.baseUrl, payload);
  }

  getMyOrders(): Observable<{ success: boolean; orders: Order[] }> {
    return this.http.get<{ success: boolean; orders: Order[] }>(`${this.baseUrl}/my-orders`);
  }

  cancelOrder(orderId: string): Observable<{ success: boolean; message: string }> {
    return this.http.patch<{ success: boolean; message: string }>(`${this.baseUrl}/cancel/${orderId}`, {});
  }
}
