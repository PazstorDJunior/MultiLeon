import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { environment } from '../../environment/config';
let StatusService = class StatusService {
    http;
    myAppUrl;
    myApiUrl;
    constructor(http) {
        this.http = http;
        this.myAppUrl = environment.endpoint;
        this.myApiUrl = 'api/estados/';
    }
    getListEstados() {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}`);
    }
};
StatusService = __decorate([
    Injectable({
        providedIn: 'root'
    })
], StatusService);
export { StatusService };
