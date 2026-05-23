import { Component, Input, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product-model/product-model-module';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.scss'],
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Input() badgeLabel = '';

  private svc = inject(ProductService);
  imgSrc = '';

  private readonly BADGES: Record<string, { label: string; type: string }> = {
    'best seller':  { label: 'BEST SELLER', type: 'seller' },
    'staff pick':   { label: 'STAFF PICK',  type: 'staff' },
    'new':          { label: 'NEW',          type: 'new' },
    "chef's choice":{ label: "CHEF'S CHOICE",type: 'chef' },
    'summer hit':   { label: 'SUMMER HIT',  type: 'summer' },
  };

  get badge(): string {
    const key = (this.badgeLabel || '').toLowerCase();
    return this.BADGES[key]?.label ?? '';
  }

  get badgeType(): string {
    const key = (this.badgeLabel || '').toLowerCase();
    return this.BADGES[key]?.type ?? '';
  }

  ngOnInit() {
    this.imgSrc = this.svc.getImageUrl(this.product.imgURL);
  }

  onImgError() {
    this.imgSrc = 'assets/placeholder-coffee.jpg';
  }

  addToCart(e: Event) {
    e.stopPropagation();
    // TODO: inject CartService and call addToCart(this.product)
    console.log('Add to cart:', this.product._id);
  }
}
