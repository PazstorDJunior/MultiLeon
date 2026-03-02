import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { catchError, throwError } from 'rxjs';
let AddTokenInterceptor = class AddTokenInterceptor {
    router;
    _errorService;
    constructor(router, _errorService) {
        this.router = router;
        this._errorService = _errorService;
    }
    intercept(request, next) {
        const token = localStorage.getItem('token');
        if (token) {
            request = request.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
        }
        return next.handle(request).pipe(catchError((error) => {
            console.warn('ERROR INTERCEPTOR:', error);
            if (error.status === 401) {
                this._errorService.msjError(error);
                this.router.navigate(['/login']);
            }
            if (error.status === 403) {
                this._errorService.msjError(error);
                this.router.navigate(['/unauthorized']);
            }
            return throwError(() => error);
        }));
    }
};
AddTokenInterceptor = __decorate([
    Injectable()
], AddTokenInterceptor);
export { AddTokenInterceptor };
