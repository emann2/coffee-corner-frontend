import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Product {
  id: number;
  name: string;
  desc: string;
  price: number;
  tag: string;
  category: 'coffee' | 'sweet' | 'cold';
  emoji: string;
  featured?: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {
  mobileMenuOpen = signal(false);
  activeCategory = signal<'all' | 'coffee' | 'sweet' | 'cold'>('all');
  cartCount = signal(0);
  scrolled = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 60);
  }

  categories = [
    { key: 'all', label: 'All Items', icon: '✦' },
    { key: 'coffee', label: 'Hot Coffee', icon: '☕' },
    { key: 'cold', label: 'Cold Drinks', icon: '🧊' },
    { key: 'sweet', label: 'Sweets', icon: '🍰' },
  ] as const;

  products: Product[] = [
    { id: 1, name: 'Signature Espresso', desc: 'Double shot, velvety crema, Ethiopian single origin', price: 45, tag: 'Best Seller', category: 'coffee', emoji: '☕', featured: true },
    { id: 2, name: 'Caramel Cloud Latte', desc: 'Silky oat milk, house caramel, dusted cinnamon', price: 65, tag: 'Staff Pick', category: 'coffee', emoji: '🤎', featured: true },
    { id: 3, name: 'Hazelnut Mocha', desc: 'Rich Belgian chocolate, roasted hazelnuts, steamed milk', price: 70, tag: 'New', category: 'coffee', emoji: '🍫' },
    { id: 4, name: 'Iced Brown Sugar', desc: 'Cold brew, brown sugar syrup, oat milk over ice', price: 75, tag: 'Summer Hit', category: 'cold', emoji: '🧊', featured: true },
    { id: 5, name: 'Mango Passion Cooler', desc: 'Fresh mango, passion fruit, sparkling water & mint', price: 60, tag: 'Seasonal', category: 'cold', emoji: '🥭' },
    { id: 6, name: 'Matcha Horchata', desc: 'Ceremonial grade matcha, rice milk, light sweetness', price: 80, tag: 'Trending', category: 'cold', emoji: '🍵' },
    { id: 7, name: 'Crème Brûlée Tart', desc: 'Vanilla custard, caramelized sugar top, buttery shell', price: 85, tag: 'Chef\'s Choice', category: 'sweet', emoji: '🍮', featured: true },
    { id: 8, name: 'Belgian Waffle Stack', desc: 'Crispy waffle, fresh berries, whipped mascarpone', price: 95, tag: 'Weekend Special', category: 'sweet', emoji: '🧇' },
    { id: 9, name: 'Pistachio Éclair', desc: 'Choux pastry, pistachio cream, gold leaf finish', price: 75, tag: 'Luxe', category: 'sweet', emoji: '💚' },
  ];

  get filteredProducts() {
    const cat = this.activeCategory();
    return cat === 'all' ? this.products : this.products.filter(p => p.category === cat);
  }

  get featuredProducts() {
    return this.products.filter(p => p.featured);
  }

  setCategory(cat: 'all' | 'coffee' | 'sweet' | 'cold') {
    this.activeCategory.set(cat);
  }
  toggleMenu() {
  this.mobileMenuOpen.update(v => !v);
}
  addToCart() {
    this.cartCount.update(n => n + 1);
  }
}
