import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, CreateProductDto, UpdateProductDto } from '../models/product-model/product-model-module';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}

  // ALL PRODUCTS
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  // PRODUCT BY SLUG
  getProductBySlug(slug: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${slug}`);
  }

  // CREATE
  create(product: CreateProductDto): Observable<{ message: string; data: Product }> {
    return this.http.post<{ message: string; data: Product }>(
      this.apiUrl,
      product
    );
  }

  // UPDATE
  update(id: string, product: UpdateProductDto):
    Observable<{ message: string; data: Product }> {

    return this.http.put<{ message: string; data: Product }>(
      `${this.apiUrl}/${id}`,
      product
    );
  }

  // DELETE
  delete(id: string):
    Observable<{ message: string; data: Product }> {

    return this.http.delete<{ message: string; data: Product }>(
      `${this.apiUrl}/${id}`
    );
  }

  // IMAGE URL
getImageUrl(img?: string): string {

  if (!img) {
    return 'https://via.placeholder.com/400x400?text=Coffee';
  }
  return img;
}
}
