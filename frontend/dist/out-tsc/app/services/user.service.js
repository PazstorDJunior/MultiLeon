import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { environment } from '../../environment/config';
let UserService = class UserService {
    http;
    myAppUrl;
    myApiUrl;
    constructor(http) {
        this.http = http;
        this.myAppUrl = environment.endpoint;
        this.myApiUrl = 'api/usuarios';
    }
    getListUsers() {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}`);
    }
    signIn(user) {
        return this.http.post(`${this.myAppUrl}${this.myApiUrl}`, user);
    }
    login(user) {
        return this.http.post(`${this.myAppUrl}${this.myApiUrl}/login`, user);
    }
    setUserName(name) {
        localStorage.setItem('name', name);
    }
    getByIdUser(id) {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}/${id}`);
    }
    updateUser(id, user) {
        return this.http.put(`${this.myAppUrl}${this.myApiUrl}/${id}`, user);
    }
    deleteUser(id) {
        return this.http.delete(`${this.myAppUrl}${this.myApiUrl}/${id}`);
    }
};
UserService = __decorate([
    Injectable({
        providedIn: 'root'
    })
], UserService);
export { UserService };
