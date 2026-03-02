import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgIf } from '@angular/common';
import { NgForOf } from '@angular/common';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
let AddEditEmployeeComponent = class AddEditEmployeeComponent {
    fb;
    router;
    toastr;
    aRouter;
    _employeeServices;
    _departmentService;
    _statusService;
    _positionService;
    _errorService;
    form;
    loading = false;
    id;
    operacion = 'NUEVO';
    listDepartments = [];
    listEstados = [];
    listPositions = [];
    departamentoId = 0;
    selectedFile = null;
    constructor(fb, router, toastr, aRouter, _employeeServices, _departmentService, _statusService, _positionService, _errorService) {
        this.fb = fb;
        this.router = router;
        this.toastr = toastr;
        this.aRouter = aRouter;
        this._employeeServices = _employeeServices;
        this._departmentService = _departmentService;
        this._statusService = _statusService;
        this._positionService = _positionService;
        this._errorService = _errorService;
        this.form = this.fb.group({
            name: ['', Validators.required],
            picture: [null],
            departamentoId: [null, Validators.required],
            statusId: [null, Validators.required],
            puestoId: [null, Validators.required]
        });
        this.id = Number(aRouter.snapshot.paramMap.get('id'));
    }
    ngOnInit() {
        this.getListDepartments();
        this.getListEstados();
        this.getListPositions();
        if (this.id != 0) {
            this.operacion = 'EDITAR ';
            this.getEmployee(this.id);
        }
    }
    onFileSelected(event) {
        const target = event.target;
        if (target.files && target.files.length > 0) {
            this.selectedFile = target.files[0];
            console.log('Archivo seleccionado:', this.selectedFile);
        }
    }
    getEmployee(id) {
        this.loading = true;
        this._employeeServices.getEmployee(id).subscribe((data) => {
            this.loading = false;
            this.form.setValue({
                name: data.name,
                picture: data.picture,
                departamentoId: this.listDepartments.find(dep => dep.name === data.departamento)?.id ?? null,
                statusId: this.listEstados.find(st => st.name === data.status)?.id ?? null,
                puestoId: this.listPositions.find(p => p.name === data.puesto)?.id ?? null
            });
        });
    }
    addEmployee() {
        this.loading = true;
        const formData = new FormData();
        formData.append('name', this.form.value.name);
        formData.append('departamentoId', this.form.value.departamentoId.toString());
        formData.append('statusId', this.form.value.statusId.toString());
        formData.append('puestoId', this.form.value.puestoId.toString());
        // solo añadir la imagen si se seleccionó una
        if (this.selectedFile) {
            formData.append('picture', this.selectedFile);
        }
        if (this.id !== 0) {
            formData.append('id', this.id.toString());
            //edit
            this._employeeServices.updateEmployee(this.id, formData).subscribe({
                next: () => {
                    this.toastr.success(`El empleado ${this.form.value.name} fue actualizado con éxito`, 'Empleado actualizado');
                    this.loading = false;
                    this.router.navigate(['/employees']);
                },
                error: (e) => {
                    this.loading = false;
                    this._errorService.msjError(e);
                }
            });
        }
        else {
            //add
            this._employeeServices.addEmployee(formData).subscribe({
                next: () => {
                    this.toastr.success(`El empleado ${this.form.value.name} fue registrado con éxito`, 'Empleado registrado');
                    this.loading = false;
                    this.router.navigate(['/employees']);
                },
                error: (e) => {
                    this.loading = false;
                    this._errorService.msjError(e);
                }
            });
        }
    }
    getListDepartments() {
        this._departmentService.getListDepartments().subscribe((data) => {
            this.listDepartments = data;
        });
    }
    obtenerDep(departamentoId) {
        const departamento = this.listDepartments.find(dep => dep.id === departamentoId);
        return departamento ? departamento.name : '';
    }
    getListEstados() {
        this._statusService.getListEstados().subscribe((data) => {
            this.listEstados = data;
        });
    }
    obtenerStatus(statusId) {
        const estado = this.listEstados.find(st => st.id === statusId);
        return estado ? estado.name : '';
    }
    getListPositions() {
        this._positionService.getListPositions().subscribe((data) => {
            this.listPositions = data;
        });
    }
    obtenerPosition(puestoId) {
        const puesto = this.listPositions.find(p => p.id === puestoId);
        return puesto ? puesto.name : '';
    }
    onFileChange(event) {
        const file = event.target.files[0];
        if (file) {
            this.form.patchValue({ picture: file });
            this.form.get('picture')?.updateValueAndValidity();
        }
    }
};
AddEditEmployeeComponent = __decorate([
    Component({
        selector: 'app-add-edit-employee',
        standalone: true,
        imports: [NavbarComponent, FormsModule, ProgressBarComponent, NgIf, ReactiveFormsModule, NgForOf, RouterModule],
        templateUrl: './add-edit-employee.component.html',
        styleUrls: ['./add-edit-employee.component.css']
    })
], AddEditEmployeeComponent);
export { AddEditEmployeeComponent };
