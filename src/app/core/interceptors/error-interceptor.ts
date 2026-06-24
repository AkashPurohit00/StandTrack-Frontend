import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService=inject(Auth);
  const router = inject(Router);
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
       authService.logout();
       router.navigate(['/login']);
      }
      if(error.status === 403){
        //Users dont have access to this resource 
        console.error("You dont have access to this resource");
        router.navigate(['/']);
      }
    const ErrorMessage=error.error?.message || error.message || "An error occured";
    console.error(ErrorMessage);
     return throwError(() => error);
    })
  );
};
