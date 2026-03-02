import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { RouterModule } from '@angular/router';
import { NgFor } from '@angular/common';
let ListEmployeesComponent = class ListEmployeesComponent {
    _employeeServices;
    _router;
    listEmployees = [];
    constructor(_employeeServices, _router) {
        this._employeeServices = _employeeServices;
        this._router = _router;
    }
    ngOnInit() {
        this.getListEmployees();
    }
    getListEmployees() {
        this._employeeServices.getListEmployees().subscribe(data => {
            this.listEmployees = data;
        });
    }
};
ListEmployeesComponent = __decorate([
    Component({
        selector: 'app-list-employees',
        standalone: true,
        imports: [NavbarComponent, RouterModule, NgFor],
        templateUrl: './list-employees.component.html',
        styleUrl: './list-employees.component.css'
    })
], ListEmployeesComponent);
export { ListEmployeesComponent };
