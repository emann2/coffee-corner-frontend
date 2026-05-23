import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.server';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.html',
  styleUrls: ['./payment.scss']
})
export class PaymentComponent {
  paymentMethod: 'cash' | 'credit' = 'cash';
  cardNumber = '';
  cardPassword = '';
  shippingAddress = '';
  isLoading = false;
  errorMessage = '';

  constructor(private orderService: OrderService, private router: Router) {}

  get isCredit(): boolean {
    return this.paymentMethod === 'credit';
  }

  get isFormValid(): boolean {
    if (!this.shippingAddress.trim()) return false;
    if (this.isCredit) {
      return this.cardNumber.length >= 16 && this.cardPassword.length >= 4;
    }
    return true;
  }

  placeOrder(): void {
    if (!this.isFormValid || this.isLoading) return;

    this.isLoading = true;
    this.errorMessage = '';

    const payload: any = {
      paymentMethod: this.paymentMethod,
      shippingAddress: this.shippingAddress
    };

    if (this.isCredit) {
      payload.cardNumber = this.cardNumber;
    }

    this.orderService.createOrder(payload).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.router.navigate(['/order-tracking']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Something went wrong. Please try again.';
      }
    });
  }
}
