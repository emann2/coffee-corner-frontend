import { Component, HostListener, inject, signal, computed } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class NavbarComponent {
  private authSvc = inject(AuthService);
  private cartSvc = inject(CartService);
  private router  = inject(Router);

  scrolled       = signal(false);
  mobileMenuOpen = signal(false);
  dropdownOpen   = signal(false);

  isLoggedIn = this.authSvc.isLoggedIn;
  username = computed(() => this.authSvc.getCurrentUser()?.username || 'User');
  cartCount  = computed(() => this.cartSvc.totalItems());

  @HostListener('window:scroll')
  onScroll() { this.scrolled.set(window.scrollY > 40); }

  @HostListener('document:click', ['$event'])
  onDocClick(e: Event) {
    const target = e.target as HTMLElement;
    if (!target.closest('.user-menu')) {
      this.dropdownOpen.set(false);
    }
  }

  toggleMenu()     { this.mobileMenuOpen.update(v => !v); }
  toggleDropdown() { this.dropdownOpen.update(v => !v); }

  logout() {
    this.authSvc.logout();
    this.dropdownOpen.set(false);
    this.router.navigate(['/login']);
  }
}
