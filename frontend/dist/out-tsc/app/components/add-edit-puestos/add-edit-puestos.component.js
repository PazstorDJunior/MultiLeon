import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgIf, NgForOf } from '@angular/common';
let AddEditPuestosComponent = class AddEditPuestosComponent {
    fb;
    _puestoServices;
    _departmentService;
    router;
    toastr;
    aRouter;
    form;
    loading = false;
    id;
    operacion = 'NUEVO ';
    listDepartments = [];
    constructor(fb, _puestoServices, _departmentService, router, toastr, aRouter) {
        this.fb = fb;
        this._puestoServices = _puestoServices;
        this._departmentService = _departmentService;
        this.router = router;
        this.toastr = toastr;
        this.aRouter = aRouter;
        this.form = this.fb.group({
            name: ['', Validators.required],
            departamento_id: ['', Validators.required]
        });
        this.id = Number(aRouter.snapshot.paramMap.get('id'));
    }
    ngOnInit() {
        this.getListDepartments();
        if (this.id != 0) {
            this.operacion = 'EDITAR';
            this.getPuestos(this.id);
        }
    }
    getPuestos(id) {
        this, this.loading = true;
        this._puestoServices.getPuesto(id).subscribe((data) => {
            this.loading = false;
            this.form.setValue({
                name: data.name,
                departamento_id: data.departamento_id
            });
        });
    }
    addPuesto() {
        const puesto = {
            name: this.form.value.name,
            departamento_id: this.form.value.departamento_id
        };
        this.loading = true;
        if (this.id !== 0) {
            //editar
            puesto.id = this.id;
            this._puestoServices.updatePuesto(this.id, puesto).subscribe(() => {
                this.toastr.success(`El puesto ${puesto.name} fue actualizado con exito`, 'Puesto actualizado');
                this.loading = false;
                this.router.navigate(['/puestos']);
            });
        }
        else {
            //agregar
            this._puestoServices.addPuesto(puesto).subscribe(() => {
                this.toastr.success(`El puesto ${puesto.name} fue registrado con exito`, 'Registro Exitoso');
                this.loading = false;
                this.router.navigate(['/puestos']);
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
};
AddEditPuestosComponent = __decorate([
    Component({
        selector: 'app-add-edit-puestos',
        standalone: true,
        imports: [NavbarComponent, ProgressBarComponent, ReactiveFormsModule, RouterModule, NgIf, NgForOf],
        templateUrl: './add-edit-puestos.component.html',
        styleUrl: './add-edit-puestos.component.css'
    })
], AddEditPuestosComponent);
export { AddEditPuestosComponent };
