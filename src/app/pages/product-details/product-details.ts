import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
//import { ProductService, Product } from './product.service';
//import { ProductService, Product } from '../../services/product.service';
import { ProductService} from '../../services/product.service';
import { Product } from '../../models/product-model/product-model-module';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.scss'],

})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private svc = inject(ProductService);

  product = signal<Product | null>(null);
  loading = signal(true);
  imgSrc = signal('');

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    this.svc.getProductBySlug(slug).subscribe({
      next: (p) => {
        this.product.set(p);
        this.imgSrc.set(this.svc.getImageUrl(p.imgURL));
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  onImgError() { this.imgSrc.set('assets/placeholder-coffee.jpg'); }

  addToCart() {
    // TODO: inject CartService
    console.log('Adding to cart:', this.product()?._id);
  }
}
