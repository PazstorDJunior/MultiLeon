import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

interface TokenPayload{
  exp:number;
  rol: string;
  userId:string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  constructor() { }

  // Verificar si el usuario está autenticado
  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }
    
    // Verificar si el token no ha expirado
    return !this.isTokenExpired(token);
  }

  // Obtener el token del localStorage
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Decodificar el token y obtener el payload
  getTokenPayload(): TokenPayload | null {
    const token = this.getToken();
    if (!token) {
      return null;
    }

    try {
      return jwtDecode<TokenPayload>(token);
    } catch (error) {
      console.error('Error decodificando el token:', error);
      return null;
    }
  }

  // Verificar si el token ha expirado
  isTokenExpired(token: string): boolean {
    try {
      const payload = jwtDecode<TokenPayload>(token);
      const currentTime = Date.now() / 1000;
      return payload.exp < currentTime;
    } catch (error) {
      return true;
    }
  }

  // Obtener el rol del usuario
  getUserRole(): string | null {
    const payload = this.getTokenPayload();
    return payload ? payload.rol : null; 
  }

  // Verificar si el usuario tiene un rol específico
  hasRole(role: string): boolean {
    const userRole = this.getUserRole();
    return userRole === role;
  }

  // Verificar si el usuario es Admin
  isAdmin(): boolean {
    return this.hasRole('Admin');
  }

  // Cerrar sesión
  logout(): void {
    localStorage.removeItem('token');
  }

  // Obtener información del usuario del token
  getUserInfo(): any {
    return this.getTokenPayload();
  }
}
