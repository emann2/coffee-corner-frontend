// src/app/core/models/cart.model.ts
import { Product } from './product-model-module';

export interface ICartItem {
  product: Product;  // ← شيل الـ | string
  quantity: number;
  price: number;
  total: number;
  _id?: string;
}

export interface ICart {
  _id?: string;
  user?: string;
  items: ICartItem[];
  cartTotal: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICartResponse {
  success: boolean;
  cart: ICart;
  message?: string;
}

export interface IGuestCartItem {
  productId: string;
  quantity: number;
  price: number;
}
