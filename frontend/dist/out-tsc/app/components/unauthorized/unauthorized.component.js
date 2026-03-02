import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
let UnauthorizedComponent = class UnauthorizedComponent {
    router;
    ngOnInit() {
    }
    constructor(router) {
        this.router = router;
    }
    goToDashboard() {
        this.router.navigate(['/dashboard']);
    }
    goBack() {
        window.history.back();
    }
    logout() {
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
    }
};
UnauthorizedComponent = __decorate([
    Component({
        selector: 'app-unauthorized',
        standalone: true,
        imports: [CommonModule],
        templateUrl: './unauthorized.component.html',
        styleUrl: './unauthorized.component.css'
    })
], UnauthorizedComponent);
export { UnauthorizedComponent };
