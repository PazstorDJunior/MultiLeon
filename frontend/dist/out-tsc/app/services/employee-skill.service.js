import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { environment } from '../../environment/config';
let EmployeeSkillService = class EmployeeSkillService {
    http;
    myAppUrl;
    myApiUrl;
    constructor(http) {
        this.http = http;
        this.myAppUrl = environment.endpoint;
        this.myApiUrl = 'api/empleadosSkill/';
    }
    getListEmpleadosSkills() {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}`);
    }
    getEmployeeSkill(id) {
        return this.http.get(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }
    addEmployeeSkill(employeeSkill) {
        return this.http.post(`${this.myAppUrl}${this.myApiUrl}`, employeeSkill);
    }
    updateEmployeeSkill(id, employeeSkill) {
        return this.http.put(`${this.myAppUrl}${this.myApiUrl}${id}`, employeeSkill);
    }
    deleteEmployeeSkill(id) {
        return this.http.delete(`${this.myAppUrl}${this.myApiUrl}${id}`);
    }
};
EmployeeSkillService = __decorate([
    Injectable({
        providedIn: 'root'
    })
], EmployeeSkillService);
export { EmployeeSkillService };
