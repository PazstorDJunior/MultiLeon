import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { AuthServiceService } from '../services/auth-service.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private router: Router,
    private authService: AuthServiceService,
    private toastr: ToastrService) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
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
}