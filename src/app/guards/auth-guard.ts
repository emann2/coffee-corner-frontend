import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const adminGuard: CanActivateFn = () => {
  const authSvc = inject(AuthService);
  const router  = inject(Router);

  const user = authSvc.getCurrentUser();

  if (!user) {
    router.navigate(['/login']);
    return false;
  }

  if ((user as any).role !== 'admin') {
    router.navigate(['/home']);
    return false;
  }

  return true;
};

export const userGuard: CanActivateFn = () => {
  const authSvc = inject(AuthService);
  const router  = inject(Router);

  const user = authSvc.getCurrentUser();

  if (!user) {
    router.navigate(['/login']);
    return false;
  }

  if ((user as any).role === 'admin') {
    router.navigate(['/dashboard']);
    return false;
  }

  return true;
};
