import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { SignupComponent } from './pages/signup/signup';
import { HomeComponent } from './pages/home/home';
import { MenuPageComponent } from './pages/menu/menu';
import { adminGuard, userGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'login',  component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  {
    path: 'home',
    component: HomeComponent,
    canActivate: [userGuard]
  },
  {
    path: 'menu',
    component: MenuPageComponent,
    canActivate: [userGuard]
  },
  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart').then(m => m.CartComponent),
    canActivate: [userGuard]
  },
  {
    path: 'payment',
    loadComponent: () => import('./pages/payment/payment').then(m => m.PaymentComponent),
    canActivate: [userGuard]
  },
  {
    path: 'order-tracking',
    loadComponent: () => import('./pages/order/order').then(m => m.OrderTrackingComponent),
    canActivate: [userGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then(m => m.DashboardComponent),
    canActivate: [adminGuard]
  },

  { path: '**', redirectTo: 'home' }
];
