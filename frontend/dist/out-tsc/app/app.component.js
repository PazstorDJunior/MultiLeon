import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
let AppComponent = class AppComponent {
    title = 'frontend';
};
AppComponent = __decorate([
    Component({
        selector: 'app-root',
        standalone: true,
        templateUrl: './app.component.html',
        styleUrls: ['./app.component.css'],
        imports: [
            RouterOutlet,
            ReactiveFormsModule
        ]
    })
], AppComponent);
export { AppComponent };
