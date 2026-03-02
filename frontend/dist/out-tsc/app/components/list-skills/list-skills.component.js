import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { NavbarComponent } from '../navbar/navbar.component';
import { FormsModule } from '@angular/forms';
let ListSkillsComponent = class ListSkillsComponent {
    _skillService;
    toastr;
    _positionService;
    _departmentService;
    listSkills = [];
    listPositons = [];
    listDepartments = [];
    loading = false;
    groupedSkills = [];
    constructor(_skillService, toastr, _positionService, _departmentService) {
        this._skillService = _skillService;
        this.toastr = toastr;
        this._positionService = _positionService;
        this._departmentService = _departmentService;
    }
    ngOnInit() {
        this.getListSkills();
        this.getListPositions();
        this.getListDepartments();
    }
    getListSkills() {
        this.loading = true;
        this._skillService.getListSkills().subscribe((data) => {
            this.listSkills = data;
            this.loading = false;
            this.agruparFunciones();
        });
    }
    deleteSkill(id) {
        if (id !== undefined) {
            if (confirm('¿Estas seguro de eliminar esta funcion')) {
                this.loading = true;
                this._skillService.deleteSkill(id).subscribe({
                    next: () => {
                        this.getListSkills();
                        this.toastr.success('La funcion fue eliminada con éxito', 'Funcion eliminada');
                        this.loading = false;
                    },
                    error: (error) => {
                        console.error('Error al eliminar funcion:', error);
                        this.toastr.error('Ocurrio un error al eliminar la funcion', 'Error');
                        this.loading = false;
                    }
                });
            }
        }
    }
    getListPositions() {
        this._positionService.getListPositions().subscribe((data) => {
            this.listPositons = data;
            this.agruparFunciones();
        });
    }
    obtenerPosition(puestoId) {
        const puesto = this.listPositons.find(p => p.id === puestoId);
        return puesto ? puesto.name : '';
    }
    getListDepartments() {
        this._departmentService.getListDepartments().subscribe((data) => {
            this.listDepartments = data;
            this.agruparFunciones();
        });
    }
    obtenerDep(departamentoId) {
        const departamento = this.listDepartments.find(dep => dep.id === departamentoId);
        return departamento ? departamento.name : '';
    }
    agruparFunciones() {
        if (this.listSkills.length === 0 || this.listPositons.length === 0 || this.listDepartments.length === 0) {
            return;
        }
        const grouped = new Map();
        this.listSkills.forEach(skill => {
            const depName = this.obtenerDep(skill.departamentoId);
            const posName = this.obtenerPosition(skill.puestoId);
            if (!grouped.has(depName)) {
                grouped.set(depName, new Map());
            }
            const puestos = grouped.get(depName);
            if (!puestos.has(posName)) {
                puestos.set(posName, []);
            }
            puestos.get(posName).push(skill);
        });
        this.groupedSkills = Array.from(grouped.entries()).map(([departamento, puestosMap]) => ({
            departamento,
            puestos: Array.from(puestosMap.entries()).map(([puesto, funciones]) => ({
                puesto,
                funciones
            }))
        }));
    }
};
ListSkillsComponent = __decorate([
    Component({
        selector: 'app-list-skills',
        standalone: true,
        imports: [NgFor, NgIf, RouterModule, ProgressBarComponent, NavbarComponent, FormsModule],
        templateUrl: './list-skills.component.html',
        styleUrls: ['./list-skills.component.css']
    })
], ListSkillsComponent);
export { ListSkillsComponent };
