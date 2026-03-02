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
        this.myApiUrl = 'api/empleados/';
    }
    getListEmployees() {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}`);
    }
    getEmployee(id) {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }
    deleteEmployee(id) {
        return this.http.delete(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }
    addEmployee(employee) {
        return this.http.post(`${this.myAppUrl}${this.myApiUrl}`, employee);
    }
    updateEmployee(id, employee) {
        return this.http.put(`${this.myAppUrl}${this.myApiUrl}${id}`, employee);
    }
};
EmployeeService = __decorate([
    Injectable({
        providedIn: 'root'
    })
], EmployeeService);
export { EmployeeService };
