import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
let ListUsersComponent = class ListUsersComponent {
    _userService;
    _router;
    toastr;
    listUsers = [];
    loading = false;
    constructor(_userService, _router, toastr) {
        this._userService = _userService;
        this._router = _router;
        this.toastr = toastr;
    }
    ngOnInit() {
        this.getListUsers();
    }
    getListUsers() {
        this._userService.getListUsers().subscribe(data => {
            this.listUsers = data;
        });
    }
    editUser(id) {
        if (id !== undefined) {
            this._router.navigate([`editUser/${id}`]);
        }
    }
    deleteUser(id) {
        if (id !== undefined) {
            if (confirm('¿Estás seguro de eliminar este usuario')) {
                this.loading = true;
                this._userService.deleteUser(id).subscribe({
                    next: () => {
                        this.getListUsers();
                        this.toastr.success('El usuario fue eliminado con éxito', 'Usuario eliminado');
                        this.loading = false;
                    },
                    error: (error) => {
                        this.toastr.error('Ocurrio un error al eliminar el usuario', 'Error');
                        this.loading = false;
                    }
                });
            }
        }
    }
};
ListUsersComponent = __decorate([
    Component({
        selector: 'app-list-users',
        standalone: true,
        imports: [NgFor, RouterModule, NavbarComponent],
        templateUrl: './list-users.component.html',
        styleUrls: ['./list-users.component.css']
    })
], ListUsersComponent);
export { ListUsersComponent };
