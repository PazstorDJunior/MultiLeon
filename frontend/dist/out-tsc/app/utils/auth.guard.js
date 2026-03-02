import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
let AuthGuard = class AuthGuard {
    router;
    authService;
    toastr;
    constructor(router, authService, toastr) {
        this.router = router;
        this.authService = authService;
        this.toastr = toastr;
    }
    canActivate(route, state) {
        // Verificar si el usuario está autenticado
        if (!this.authService.isAuthenticated()) {
            this.router.navigate(['/login']);
            return false;
        }
        // Verificar rol específico si se requiere en la ruta
        const requiredRole = route.data['rol'];
        if (requiredRole) {
            if (requiredRole && !this.authService.hasRole(requiredRole)) {
                console.log('Redirigiendo a /unauthorized');
                // Redirigir a una página de "no autorizado" o dashboard
                this.toastr.error('No tienes permisos para acceder a esta sección', 'Acceso Denegado');
                this.router.navigate(['/unauthorized']);
                return false;
            }
        }
        console.log('Acceso permitido');
        return true;
    }
};
AuthGuard = __decorate([
    Injectable({
        providedIn: 'root'
    })
], AuthGuard);
export { AuthGuard };
