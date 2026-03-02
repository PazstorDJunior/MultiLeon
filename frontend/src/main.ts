  import { bootstrapApplication } from '@angular/platform-browser';
  import { AppComponent } from './app/app.component';
  import { provideRouter, withInMemoryScrolling } from '@angular/router';
  import { routes } from './app/app.routes';
  import { provideHttpClient, withInterceptors } from '@angular/common/http';
  import { provideAnimations } from '@angular/platform-browser/animations';
  import { provideToastr } from 'ngx-toastr';

  // Convertir el interceptor basado en clase a función
  import { HttpInterceptorFn } from '@angular/common/http';
  import { inject } from '@angular/core';
  import { Router } from '@angular/router';
  import { ErrorService } from './app/services/error.service';
  import { catchError, throwError } from 'rxjs';
  import { HttpErrorResponse } from '@angular/common/http';

  // Función interceptor para tokens
  export const addTokenInterceptor: HttpInterceptorFn = (req, next) => {
    const router = inject(Router);
    const errorService = inject(ErrorService);
    
    const token = localStorage.getItem('token');
    
    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    return next(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          errorService.msjError(error);
          router.navigate(['/login']);
        }

        if(error.status === 403){
          errorService.msjError(error);
          router.navigate(['/unauthorized']);
        }
        return throwError(() => error);
      })
    );
  };

  bootstrapApplication(AppComponent, {
    providers: [
      provideRouter(routes, withInMemoryScrolling({
        scrollPositionRestoration: 'top'
      })),
      provideHttpClient(withInterceptors([addTokenInterceptor])), 
      provideAnimations(),
      provideToastr({
        timeOut: 10000,
        positionClass: 'toast-bottom-right',
        preventDuplicates: true,
      }),
    ]
  });