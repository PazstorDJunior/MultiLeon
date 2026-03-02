import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
let DashboardComponent = class DashboardComponent {
    ngOnInit() {
    }
};
DashboardComponent = __decorate([
    Component({
        selector: 'app-dashboard',
        imports: [NavbarComponent],
        templateUrl: './dashboard.component.html',
        styleUrl: './dashboard.component.css'
    })
], DashboardComponent);
export { DashboardComponent };
