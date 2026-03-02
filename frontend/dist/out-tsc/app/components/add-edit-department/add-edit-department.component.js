import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgIf } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
let AddEditDepartmentComponent = class AddEditDepartmentComponent {
    fb;
    _departmentService;
    router;
    toastr;
    aRouter;
    form;
    loading = false;
    id;
    operacion = 'NUEVO ';
    constructor(fb, _departmentService, router, toastr, aRouter) {
        this.fb = fb;
        this._departmentService = _departmentService;
        this.router = router;
        this.toastr = toastr;
        this.aRouter = aRouter;
        this.form = this.fb.group({
            name: ['', Validators.required]
        });
        this.id = Number(aRouter.snapshot.paramMap.get('id'));
    }
    ngOnInit() {
        if (this.id != 0) {
            this.operacion = 'EDITAR ';
            this.getDepartment(this.id);
        }
    }
    getDepartment(id) {
        this.loading = true;
        this._departmentService.getDepartment(id).subscribe((data) => {
            this.loading = false;
            this.form.setValue({
                name: data.name
            });
        });
    }
    addDepartment() {
        const department = {
            name: this.form.value.name
        };
        this.loading = true;
        if (this.id !== 0) {
            //editar
            department.id = this.id;
            this._departmentService.updateDepartment(this.id, department).subscribe(() => {
                this.toastr.success(`El departamento ${department.name} fue actualizado con exito`, 'Departamento actualizado');
                this.loading = false;
                this.router.navigate(['/departments']);
            });
        }
        else {
            //agregar
            this._departmentService.addDepartment(department).subscribe(() => {
                this.toastr.success(`El departamento ${department.name} fue registrado con exito`, 'Departamento registrado');
                this.loading = false;
                this.router.navigate(['/departments']);
            });
        }
    }
};
AddEditDepartmentComponent = __decorate([
    Component({
        selector: 'app-add-edit-department',
        standalone: true,
        imports: [NavbarComponent, ReactiveFormsModule, NgIf, ProgressBarComponent, RouterModule],
        templateUrl: './add-edit-department.component.html',
        styleUrl: './add-edit-department.component.css'
    })
], AddEditDepartmentComponent);
export { AddEditDepartmentComponent };
