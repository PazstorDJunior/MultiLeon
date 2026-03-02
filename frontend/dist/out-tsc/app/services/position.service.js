import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { environment } from '../../environment/config';
let PositionService = class PositionService {
    http;
    myAppUrl;
    myApiUrl;
    constructor(http) {
        this.http = http;
        this.myAppUrl = environment.endpoint;
        this.myApiUrl = 'api/puestos/';
    }
    getListPositions() {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}`);
    }
    addPuesto(puesto) {
        return this.http.post(`${this.myAppUrl}${this.myApiUrl}`, puesto);
    }
    getPuesto(id) {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }
    updatePuesto(id, puesto) {
        return this.http.put(`${this.myAppUrl}${this.myApiUrl}${id}`, puesto);
    }
    deletePuestos(id) {
        return this.http.delete(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }
};
PositionService = __decorate([
    Injectable({
        providedIn: 'root'
    })
], PositionService);
export { PositionService };
