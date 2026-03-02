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
    constructor(toastr, _userService, router, _errorService) {
        this.toastr = toastr;
        this._userService = _userService;
        this.router = router;
        this._errorService = _errorService;
    }
    ngOnInit() { }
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
            },
            error: (e) => {
                this.loading = false;
                this._errorService.msjError(e);
            }
        });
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
