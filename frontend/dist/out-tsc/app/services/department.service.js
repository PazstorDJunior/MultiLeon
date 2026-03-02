import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { environment } from '../../environment/config';
let DepartmentService = class DepartmentService {
    http;
    myAppUrl;
    myApiUrl;
    constructor(http) {
        this.http = http;
        this.myAppUrl = environment.endpoint;
        this.myApiUrl = 'api/departamentos/';
    }
    getListDepartments() {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}`);
    }
    deleteDepartments(id) {
        return this.http.delete(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }
    addDepartment(skill) {
        return this.http.post(`${this.myAppUrl}${this.myApiUrl}`, skill);
    }
    getDepartment(id) {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }
    updateDepartment(id, department) {
        return this.http.put(`${this.myAppUrl}${this.myApiUrl}${id}`, department);
    }
};
DepartmentService = __decorate([
    Injectable({
        providedIn: 'root'
    })
], DepartmentService);
export { DepartmentService };
