import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@services/auth.service';
import { MessageService } from 'primeng/api';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  if (authService.isLoggedIn()) {
    return true;
  }

  const router = inject(Router);
  const messageService = inject(MessageService);
  messageService.add({severity: 'warn', summary: 'Warning', detail: 'Please login to access this page' , life: 500  })
  router.navigate(['/']);
  return false
};
