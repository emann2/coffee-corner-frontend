import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.server';
import { Order } from '../../models/order';

@Component({
  selector: 'app-order-tracking',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order.html',
  styleUrls: ['./order.scss']
})
export class OrderTrackingComponent implements OnInit {
  orders: Order[] = [];
  isLoading = true;
  errorMessage = '';
  cancellingId: string | null = null;

  readonly steps = ['received', 'approved', 'on_the_way', 'delivered'];

  readonly stepLabels: Record<string, string> = {
    received:  'Order Received',
    approved:  'Approved',
    on_the_way: 'On the Way',
    delivered: 'Delivered'
  };

  readonly stepIcons: Record<string, string> = {
    received:   '📋',
    approved:   '✅',
    on_the_way: '🚗',
    delivered:  '🎉'
  };

  constructor(private orderService: OrderService, private router: Router) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.isLoading = true;
    this.orderService.getMyOrders().subscribe({
      next: (res) => {
        this.orders = res.orders;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load orders.';
        this.isLoading = false;
      }
    });
  }

  getStepIndex(status: string): number {
    return this.steps.indexOf(status);
  }

  canCancel(order: Order): boolean {
    return order.status === 'received';
  }

  cancelOrder(orderId: string): void {
    if (this.cancellingId) return;
    this.cancellingId = orderId;

    this.orderService.cancelOrder(orderId).subscribe({
      next: () => {
        this.orders = this.orders.filter(o => o._id !== orderId);
        this.cancellingId = null;
      },
      error: () => {
        this.cancellingId = null;
      }
    });
  }

  goToMenu(): void {
    this.router.navigate(['/']);
  }
}
