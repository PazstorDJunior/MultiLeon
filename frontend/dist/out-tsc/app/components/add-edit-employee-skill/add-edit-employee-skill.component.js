import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from '../navbar/navbar.component';
import { RouterModule } from '@angular/router';
import { NgIf, NgForOf } from '@angular/common';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
let AddEditEmployeeSkillComponent = class AddEditEmployeeSkillComponent {
    fb;
    router;
    toastr;
    aRouter;
    _employeeSkillServices;
    _employeeServices;
    _skillServices;
    listEmployees = [];
    listSkills = [];
    form;
    loading = false;
    id;
    operacion = 'AGREGAR FUNCION A';
    constructor(fb, router, toastr, aRouter, _employeeSkillServices, _employeeServices, _skillServices) {
        this.fb = fb;
        this.router = router;
        this.toastr = toastr;
        this.aRouter = aRouter;
        this._employeeSkillServices = _employeeSkillServices;
        this._employeeServices = _employeeServices;
        this._skillServices = _skillServices;
        this.form = this.fb.group({
            funcionId: [null, Validators.required],
            dominio: [null, Validators.required],
            empleadoId: [null, Validators.required]
        });
        this.id = Number(aRouter.snapshot.paramMap.get('id'));
    }
    ngOnInit() {
        this.getListEmployee();
        this.getListSkill();
        if (this.id = 0) {
            this.operacion = 'EDITAR';
            this.getEmployeeSkill(this.id);
        }
    }
    getEmployeeSkill(id) {
        this.loading = true;
        this._employeeSkillServices.getEmployeeSkill(id).subscribe((data) => {
            this.loading = false;
            this.form.setValue({
                funcionId: data.funcionId,
                dominio: data.dominio,
                empleadoId: data.empleadoId
            });
        });
    }
    addEmployeeSkill() {
        const employeeSkill = {
            funcionId: this.form.value.funcionId,
            dominio: this.form.value.dominio,
            empleadoId: this.form.value.empleadoId
        };
        this.loading = true;
        if (this.id !== 0) {
            employeeSkill.id = this.id;
            this._employeeSkillServices.updateEmployeeSkill(this.id, employeeSkill).subscribe(() => {
                this.toastr.success('La actualización se efectuo correctamente', 'Actualización correcta');
                this.loading = false;
                this.router.navigate(['/employeesSkills']);
            });
        }
        else {
            this._employeeSkillServices.addEmployeeSkill(employeeSkill).subscribe(() => {
                this.toastr.success('El registro ha sido existoso', 'Registro exitoso');
                this.loading = false;
                this.router.navigate(['/addEmployeeSkill']);
                this.clearForm();
            });
        }
    }
    clearForm() {
        this.form.reset();
        this.form.reset({
            funcionId: null,
            dominio: null,
            empleadoId: null
        });
    }
    getListSkill() {
        this._skillServices.getListSkills().subscribe((data) => {
            this.listSkills = data;
        });
    }
    obtenerSkill(funcionId) {
        const funcion = this.listSkills.find(skill => skill.id === funcionId);
        return funcion ? funcion.name : '';
    }
    getListEmployee() {
        this._employeeServices.getListEmployees().subscribe((data) => {
            this.listEmployees = data;
        });
    }
    obtenerEmployee(employeeId) {
        const empleado = this.listEmployees.find(employee => employee.id === employeeId);
        return empleado ? empleado.name : '';
    }
};
AddEditEmployeeSkillComponent = __decorate([
    Component({
        selector: 'app-add-edit-employee-skill',
        standalone: true,
        imports: [NavbarComponent, FormsModule, ReactiveFormsModule, RouterModule, NgIf, ProgressBarComponent, NgForOf],
        templateUrl: './add-edit-employee-skill.component.html',
        styleUrl: './add-edit-employee-skill.component.css'
    })
], AddEditEmployeeSkillComponent);
export { AddEditEmployeeSkillComponent };
