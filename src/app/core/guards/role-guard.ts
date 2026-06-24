import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';
import { inject } from '@angular/core';
import { routes } from '../../app.routes';

export const roleGuard: CanActivateFn = (route, state) => {
 const authService = inject(Auth);
 const router = inject(Router);

 const userRole = authService.getUserRole();
 const allowedRoles = route.data['roles'] as string[];

 if (allowedRoles && allowedRoles.length > 0) {
  if (userRole && allowedRoles.includes(userRole)) {
    return true;
  }
  if (userRole === 'Admin') {
    router.navigate(['/admin/dashboard']);
  } else if (userRole === 'Manager') {
    router.navigate(['/manager/dashboard']);
  } else if (userRole === 'Employee') {
    router.navigate(['/employee/dashboard']);
  } else {
    router.navigate(['/login']);
  }
   return false;
 }

 return false;

}
