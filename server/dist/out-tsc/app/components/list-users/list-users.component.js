import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
let ListUsersComponent = class ListUsersComponent {
    _userService;
    _router;
    listUsers = [];
    loading = false;
    constructor(_userService, _router) {
        this._userService = _userService;
        this._router = _router;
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
