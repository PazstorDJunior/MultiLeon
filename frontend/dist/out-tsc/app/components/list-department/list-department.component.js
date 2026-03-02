import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { NgFor, NgIf } from '@angular/common';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { RouterModule } from '@angular/router';
let ListDepartmentComponent = class ListDepartmentComponent {
    _departmentService;
    toastr;
    listDepartments = [];
    loading = false;
    constructor(_departmentService, toastr) {
        this._departmentService = _departmentService;
        this.toastr = toastr;
    }
    ngOnInit() {
        this.getListDepartments();
    }
    getListDepartments() {
        this.loading = true;
        this._departmentService.getListDepartments().subscribe((data) => {
            this.listDepartments = data;
            this.loading = false;
        });
    }
    deleteDepartment(id) {
        if (id !== undefined) {
            if (confirm('¿Estás seguro de eliminar este departamento?')) {
                this.loading = true;
                this._departmentService.deleteDepartments(id).subscribe({
                    next: () => {
                        // El método se ejecutó exitosamente
                        this.getListDepartments();
                        this.toastr.success('El departamento fue eliminado con éxito', 'Departamento Eliminado');
                        this.loading = false;
                    },
                    error: (error) => {
                        console.error('Error al eliminar departamento:', error);
                        this.toastr.error('Ocurrió un error al eliminar el departamento', 'Error');
                        this.loading = false;
                    }
                });
            }
        }
    }
};
ListDepartmentComponent = __decorate([
    Component({
        selector: 'app-list-department',
        standalone: true,
        imports: [NavbarComponent, NgFor, NgIf, ProgressBarComponent, RouterModule],
        templateUrl: './list-department.component.html',
        styleUrls: ['./list-department.component.css']
    })
], ListDepartmentComponent);
export { ListDepartmentComponent };
