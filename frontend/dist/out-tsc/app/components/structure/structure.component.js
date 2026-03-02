import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
let StructureComponent = class StructureComponent {
    _puestoServices;
    _departmentService;
    toastr;
    listPuestos = [];
    listDepartments = [];
    listEmployees = [];
    loading = false;
    searchTerm = '';
    constructor(_puestoServices, _departmentService, toastr) {
        this._puestoServices = _puestoServices;
        this._departmentService = _departmentService;
        this.toastr = toastr;
    }
    ngOnInit() {
        this.getListPuestos();
        this.getListDepartments();
    }
    getListPuestos() {
        this.loading = true;
        this._puestoServices.getListPositions().subscribe((data) => {
            this.listPuestos = data;
            this.loading = false;
        });
    }
    getListDepartments() {
        this._departmentService.getListDepartments().subscribe((data) => {
            this.listDepartments = data;
        });
    }
    obtenerDep(departamento_id) {
        const departamento = this.listDepartments.find(dep => dep.id === departamento_id);
        return departamento ? departamento.name : '';
    }
    // NUEVAS FUNCIONES PARA AGRUPAR POR DEPARTAMENTO
    getPuestosByDepartamento(departamentoId) {
        if (!departamentoId)
            return [];
        return this.listPuestos.filter(puesto => puesto.departamento_id === departamentoId);
    }
    getDepartamentosConPuestos() {
        return this.listDepartments.filter(dep => this.getPuestosByDepartamento(dep.id).length > 0).length;
    }
    filterPuestos() {
        if (!this.searchTerm) {
            this.getListPuestos();
        }
        else {
            this.listDepartments = this.listDepartments.filter(item => {
                return (item.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
            });
        }
    }
    deletePuestos(id) {
        if (id !== undefined) {
            if (confirm('¿Estás seguro de eliminar este puesto?')) {
                this.loading = true;
                this._puestoServices.deletePuestos(id).subscribe({
                    next: () => {
                        // El método se ejecutó exitosamente
                        this.getListPuestos();
                        this.toastr.success('El puesto fue eliminado con éxito', 'Puesto Eliminado');
                        this.loading = false;
                    },
                    error: (error) => {
                        console.error('Error al eliminar puesto:', error);
                        this.toastr.error('Ocurrió un error al eliminar el puesto', 'Error');
                        this.loading = false;
                    }
                });
            }
        }
    }
};
StructureComponent = __decorate([
    Component({
        selector: 'app-structure',
        imports: [NavbarComponent, ProgressBarComponent, NgIf, NgFor, RouterModule, FormsModule],
        templateUrl: './structure.component.html',
        styleUrl: './structure.component.css'
    })
], StructureComponent);
export { StructureComponent };
