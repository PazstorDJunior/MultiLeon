import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { jwtDecode } from 'jwt-decode';
import { NgIf } from '@angular/common';
let LoginComponent = class LoginComponent {
    toastr;
    _userService;
    router;
    _errorService;
    name = '';
    password = '';
    loading = false;
    constructor(toastr, _userService, router, _errorService) {
        this.toastr = toastr;
        this._userService = _userService;
        this.router = router;
        this._errorService = _errorService;
    }
    ngOnInit() { }
    login() {
        if (this.name == '' || this.password == '') {
            this.toastr.error('Todos los campos son obligatorios', 'Error');
            return;
        }
        const user = {
            name: this.name,
            password: this.password
        };
        this.loading = true;
        this._userService.login(user).subscribe({
            next: (token) => {
                localStorage.setItem('token', token);
                // verificar que se guardó correctamente
                const tokenGuardado = localStorage.getItem('token');
                try {
                    const payload = jwtDecode(token);
                }
                catch (error) {
                }
                this.router.navigate(['/dashboard']);
                this._userService.setUserName(this.name);
            },
            error: (e) => {
                this._errorService.msjError(e);
                this.loading = false;
            }
        });
    }
};
LoginComponent = __decorate([
    Component({
        selector: 'app-login',
        standalone: true,
        imports: [RouterModule, FormsModule, NgIf],
        templateUrl: './login.component.html',
        styleUrls: ['./login.component.css']
    })
], LoginComponent);
export { LoginComponent };
