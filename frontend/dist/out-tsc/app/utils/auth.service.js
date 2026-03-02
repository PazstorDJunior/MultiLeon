import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
let AuthService = class AuthService {
    constructor() { }
    // verificar si el usuario está autenticado
    isAuthenticated() {
        const token = this.getToken();
        if (!token) {
            return false;
        }
        // verificar si el token no ha expirado
        return !this.isTokenExpired(token);
    }
    // obtener el token del localStorage
    getToken() {
        return localStorage.getItem('token');
    }
    // decodificar el token y obtener el payload
    getTokenPayload() {
        const token = this.getToken();
        if (!token) {
            return null;
        }
        try {
            return jwtDecode(token);
        }
        catch (error) {
            console.error('Error decodificando el token:', error);
            return null;
        }
    }
    // verificar si el token ha expirado
    isTokenExpired(token) {
        try {
            const payload = jwtDecode(token);
            const currentTime = Date.now() / 1000;
            return payload.exp < currentTime;
        }
        catch (error) {
            return true;
        }
    }
    // obtener el rol del usuario
    getUserRole() {
        const payload = this.getTokenPayload();
        return payload ? payload.rol : null;
    }
    // verificar si el usuario tiene un rol específico
    hasRole(role) {
        const userRole = this.getUserRole();
        return userRole === role;
    }
    // Verificar si el usuario es Admin
    isAdmin() {
        return this.hasRole('Admin');
    }
    // Cerrar sesión
    logout() {
        localStorage.removeItem('token');
    }
    // Obtener información del usuario del token
    getUserInfo() {
        return this.getTokenPayload();
    }
};
AuthService = __decorate([
    Injectable({
        providedIn: 'root'
    })
], AuthService);
export { AuthService };
