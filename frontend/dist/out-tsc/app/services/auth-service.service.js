import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
let AuthServiceService = class AuthServiceService {
    constructor() { }
    // Verificar si el usuario está autenticado
    isAuthenticated() {
        const token = this.getToken();
        if (!token) {
            return false;
        }
        // Verificar si el token no ha expirado
        return !this.isTokenExpired(token);
    }
    // Obtener el token del localStorage
    getToken() {
        return localStorage.getItem('token');
    }
    // Decodificar el token y obtener el payload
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
    // Verificar si el token ha expirado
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
    // Obtener el rol del usuario
    getUserRole() {
        const payload = this.getTokenPayload();
        return payload ? payload.rol : null;
    }
    // Verificar si el usuario tiene un rol específico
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
AuthServiceService = __decorate([
    Injectable({
        providedIn: 'root'
    })
], AuthServiceService);
export { AuthServiceService };
