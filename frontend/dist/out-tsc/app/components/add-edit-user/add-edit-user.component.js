import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { FormsModule } from '@angular/forms';
let AddEditUserComponent = class AddEditUserComponent {
    _toastr;
    _userService;
    route;
    router;
    _errorService;
    listUsers = [];
    id;
    name = '';
    rol = '';
    password = '';
    loading = false;
    showPassword = false;
    constructor(_toastr, _userService, route, router, _errorService) {
        this._toastr = _toastr;
        this._userService = _userService;
        this.route = route;
        this.router = router;
        this._errorService = _errorService;
    }
    ngOnInit() {
        this.route.paramMap.subscribe(params => {
            this.id = parseInt(params.get('id') || '0', 10);
            if (this.id) {
                this.loadUserData();
            }
        });
    }
    loadUserData() {
        if (this.id === undefined) {
            return;
        }
        this._userService.getByIdUser(this.id).subscribe({
            next: (user) => {
                this.name = user.name;
                this.rol = user.rol || '';
                this.password = user.password;
            },
            error: (e) => {
                this._errorService.msjError(e);
            },
        });
    }
    editUser() {
        if (this.name == '' || this.rol == '' || this.password == '') {
            this._toastr.error('Todos los campos son obligatorios', 'Error');
            return;
        }
        if (this.id == undefined) {
            this._toastr.error('ID de usuario no valido');
            return;
        }
        const user = {
            name: this.name,
            rol: this.rol,
            password: this.password
        };
        this.loading = true;
        this._userService.updateUser(this.id, user).subscribe({
            next: () => {
                this.loading = false;
                this._toastr.success(`El usuario ${this.name} fue editado con exito`);
                this.router.navigate(['/users']);
            },
            error: (e) => {
                this.loading = false;
                this._errorService.msjError(e);
            }
        });
    }
    togglePasswordVisibility() {
        this.showPassword = !this.showPassword;
    }
};
AddEditUserComponent = __decorate([
    Component({
        selector: 'app-add-edit-user',
        imports: [NavbarComponent, FormsModule, RouterModule],
        templateUrl: './add-edit-user.component.html',
        styleUrls: ['./add-edit-user.component.css']
    })
], AddEditUserComponent);
export { AddEditUserComponent };
