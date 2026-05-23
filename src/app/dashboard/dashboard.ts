import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DashboardService } from '../services/dashboard.service';
import { AuthService } from '../services/auth';

type Tab = 'products' | 'orders' | 'users';

type OrderStatus = 'received' | 'approved' | 'on_the_way' | 'delivered';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {

  private svc     = inject(DashboardService);
  private authSvc = inject(AuthService);
  private router  = inject(Router);

  activeTab = signal<Tab>('products');

  // ── PRODUCTS ──────────────────────────────────────────────
  products     = signal<any[]>([]);
  showAddForm  = signal(false);
  editingProduct = signal<any | null>(null);

  newProduct = {
    name: '', description: '', price: 0, category: '', imgURL: ''
  };

  // ── ORDERS ────────────────────────────────────────────────
  orders = signal<any[]>([]);

  // ── USERS ─────────────────────────────────────────────────
  users = signal<any[]>([]);

  // ── STATUS FLOW ───────────────────────────────────────────
  statusFlow: OrderStatus[] = ['received', 'approved', 'on_the_way', 'delivered'];

  statusLabel: Record<string, string> = {
    received:    '📥 Received',
    approved:    '✅ Approved',
    on_the_way:  '🚚 On The Way',
    delivered:   '📦 Delivered'
  };

  nextStatusLabel: Record<string, string> = {
    received:   'Approve Order',
    approved:   'Mark On The Way',
    on_the_way: 'Mark Delivered',
  };

  ngOnInit() {
    this.loadProducts();
    this.loadOrders();
    this.loadUsers();
  }

  setTab(tab: Tab) { this.activeTab.set(tab); }

  // ── PRODUCTS ──────────────────────────────────────────────
  loadProducts() {
    this.svc.getProducts().subscribe({
      next: (res) => this.products.set(res.products || res),
      error: (err) => console.error(err)
    });
  }

  submitAddProduct() {
    this.svc.addProduct(this.newProduct as any).subscribe({
      next: () => {
        this.loadProducts();
        this.showAddForm.set(false);
        this.newProduct = { name: '', description: '', price: 0, category: '', imgURL: '' };
      },
      error: (err) => console.error(err)
    });
  }

  startEdit(product: any) {
    this.editingProduct.set({ ...product });
  }

  submitEdit() {
    const p = this.editingProduct();
    if (!p) return;
    this.svc.updateProduct(p._id, p).subscribe({
      next: () => {
        this.loadProducts();
        this.editingProduct.set(null);
      },
      error: (err) => console.error(err)
    });
  }

  deleteProduct(id: string) {
    if (!confirm('Delete this product?')) return;
    this.svc.deleteProduct(id).subscribe({
      next: () => this.loadProducts(),
      error: (err) => console.error(err)
    });
  }

  // ── ORDERS ────────────────────────────────────────────────
  loadOrders() {
    this.svc.getAllOrders().subscribe({
      next: (res) => this.orders.set(res.orders || res),
      error: (err) => console.error(err)
    });
  }

  getNextStatus(current: string): OrderStatus | null {
    const idx = this.statusFlow.indexOf(current as OrderStatus);
    if (idx === -1 || idx === this.statusFlow.length - 1) return null;
    return this.statusFlow[idx + 1];
  }

  advanceOrder(order: any) {
    const next = this.getNextStatus(order.status);
    if (!next) return;
    this.svc.updateOrderStatus(order._id, next).subscribe({
      next: () => this.loadOrders(),
      error: (err) => console.error(err)
    });
  }

  // ── USERS ─────────────────────────────────────────────────

loadUsers() {
  this.svc.getAllUsers().subscribe({
    next: (res) => {
      console.log('users response:', res);
      const arr = Array.isArray(res) ? res : res.users || res.data || [];
      this.users.set(arr);
    },
    error: (err) => console.error('users error:', err)
  });
}

  // ── LOGOUT ────────────────────────────────────────────────
  logout() {
    this.authSvc.logout();
    this.router.navigate(['/login']);
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      received:   'badge-received',
      approved:   'badge-approved',
      on_the_way: 'badge-onway',
      delivered:  'badge-delivered'
    };
    return map[status] || '';
  }
}
