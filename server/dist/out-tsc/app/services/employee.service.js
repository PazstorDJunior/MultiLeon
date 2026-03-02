import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { environment } from '../../environment/config';
let EmployeeService = class EmployeeService {
    http;
    myAppUrl;
    myApiUrl;
    constructor(http) {
        this.http = http;
        this.myAppUrl = environment.endpoint;
        this.myApiUrl = 'api/empleados';
    }
    getListEmployees() {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}`);
    }
};
EmployeeService = __decorate([
    Injectable({
        providedIn: 'root'
    })
], EmployeeService);
export { EmployeeService };
