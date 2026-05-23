import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ICartItem } from '../../models/product-model/cart';
import { Product } from '../../models/product-model/product-model-module';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent implements OnInit {

  cartSvc = inject(CartService);

  ngOnInit(): void {
    this.cartSvc.getMyCart().subscribe();
  }

  // SIGNALS
  cartItems = this.cartSvc.cartSignal;
  total = this.cartSvc.cartTotal;

  // TYPE GUARD
  asProduct(product: Product | string): Product {
    return product as Product;
  }

  // INCREASE
  increase(item: ICartItem) {
    this.cartSvc.updateQuantity(
      this.cartSvc.getProductId(item),
      item.quantity + 1
    ).subscribe();
  }

  // DECREASE
  decrease(item: ICartItem) {
    if (item.quantity <= 1) return;
    this.cartSvc.updateQuantity(
      this.cartSvc.getProductId(item),
      item.quantity - 1
    ).subscribe();
  }

  // REMOVE
  remove(item: ICartItem) {
    this.cartSvc.removeItem(
      this.cartSvc.getProductId(item)
    ).subscribe();
  }

  // CLEAR
  clearCart() {
    this.cartSvc.clearCart().subscribe();
  }

}
