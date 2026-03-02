import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
let SignInComponent = class SignInComponent {
    toastr;
    _userService;
    router;
    _errorService;
    name = '';
    rol = '';
    password = '';
    confirmPassword = '';
    loading = false;
    passwordStrength = 0;
    passwordStrengthClass = 'strength-weak';
    constructor(toastr, _userService, router, _errorService) {
        this.toastr = toastr;
        this._userService = _userService;
        this.router = router;
        this._errorService = _errorService;
    }
    ngOnInit() { }
    checkPasswordStrength(event) {
        const password = event.target.value;
        let strength = 0;
        // Criterios de fortaleza de contraseña
        if (password.length >= 6)
            strength += 25;
        if (password.match(/[a-z]/) && password.match(/[A-Z]/))
            strength += 25;
        if (password.match(/\d/))
            strength += 25;
        if (password.match(/[^a-zA-Z\d]/))
            strength += 25;
        this.passwordStrength = strength;
        // Asignar clase según la fortaleza
        if (strength < 50) {
            this.passwordStrengthClass = 'strength-weak';
        }
        else if (strength < 75) {
            this.passwordStrengthClass = 'strength-medium';
        }
        else {
            this.passwordStrengthClass = 'strength-strong';
        }
    }
    isFormValid() {
        return !!(this.name.trim() &&
            this.rol &&
            this.password &&
            this.confirmPassword &&
            this.password === this.confirmPassword &&
            this.password.length >= 6);
    }
    addUser() {
        //validacion
        if (this.name == '' || this.rol == '' || this.password == '' || this.confirmPassword == '') {
            this.toastr.error("Todos los campos son obligatorios", 'Error');
            return;
        }
        if (this.password != this.confirmPassword) {
            this.toastr.error('Las contraseñas ingresadas no coinciden', 'Error');
            return;
        }
        const user = {
            name: this.name,
            rol: this.rol,
            password: this.password
        };
        this.loading = true;
        this._userService.signIn(user).subscribe({
            next: (v) => {
                this.loading = false;
                this.toastr.success(`El usuario ${this.name} fue registrado con exito`, 'Usuario registrado');
                //this.router.navigate(['/login']);
                this.resetForm();
            },
            error: (e) => {
                this.loading = false;
                this._errorService.msjError(e);
            }
        });
    }
    resetForm() {
        this.name = '';
        this.rol = '';
        this.password = '';
        this.confirmPassword = '';
        this.passwordStrength = 0;
        this.passwordStrengthClass = 'strength-weak';
    }
};
SignInComponent = __decorate([
    Component({
        selector: 'app-sign-in',
        imports: [RouterModule, FormsModule],
        templateUrl: './sign-in.component.html',
        styleUrls: ['./sign-in.component.css']
    })
], SignInComponent);
export { SignInComponent };
