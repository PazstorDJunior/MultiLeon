import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { NgIf, NgForOf } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
let AddEditSkillComponent = class AddEditSkillComponent {
    fb;
    _skillService;
    router;
    toastr;
    aRouter;
    _departmentService;
    _positionService;
    form;
    loading = false;
    id;
    operacion = 'NUEVA ';
    listDepartments = [];
    listPositions = [];
    constructor(fb, _skillService, router, toastr, aRouter, _departmentService, _positionService) {
        this.fb = fb;
        this._skillService = _skillService;
        this.router = router;
        this.toastr = toastr;
        this.aRouter = aRouter;
        this._departmentService = _departmentService;
        this._positionService = _positionService;
        this.form = this.fb.group({
            name: ['', Validators.required],
            puestosIds: [[], Validators.required], // ahora es un array
            //departamentoId: ['', Validators.required]
        });
        this.id = Number(aRouter.snapshot.paramMap.get('id'));
    }
    ngOnInit() {
        //this.getListDepartments();
        this.getListPositions();
        if (this.id != 0) {
            this.operacion = 'EDITAR ';
            this.getSkill(this.id);
        }
    }
    getSkill(id) {
        this.loading = true;
        this._skillService.getSkill(id).subscribe((data) => {
            this.loading = false;
            this.form.setValue({
                name: data.name,
                puestosIds: data.puestosIds || []
            });
        });
    }
    addSkill() {
        const skill = {
            name: this.form.value.name,
            puestosIds: this.form.value.puestosIds
        };
        this.loading = true;
        if (this.id !== 0) {
            //editar
            this._skillService.updateSkill(this.id, skill).subscribe(() => {
                this.toastr.success(`La función ${skill.name} fue actualizada con éxito`, 'Función actualizada');
                this.loading = false;
                this.router.navigate(['/skill']);
            });
        }
        else {
            //agregar
            this._skillService.saveSkill(skill).subscribe(() => {
                this.toastr.success(`La función ${skill.name} fue registrada con éxito`, 'Función registrada');
                this.loading = false;
                this.router.navigate(['/skill']);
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
    getListPositions() {
        this._positionService.getListPositions().subscribe((data) => {
            this.listPositions = data;
        });
    }
    obtenerPosition(puestoId) {
        const puesto = this.listPositions.find(p => p.id === puestoId);
        return puesto ? puesto.name : '';
    }
};
AddEditSkillComponent = __decorate([
    Component({
        selector: 'app-add-edit-skill',
        standalone: true,
        imports: [RouterModule, ReactiveFormsModule, ProgressBarComponent, NgIf, NavbarComponent, FormsModule, NgForOf],
        templateUrl: './add-edit-skill.component.html',
        styleUrls: ['./add-edit-skill.component.css']
    })
], AddEditSkillComponent);
export { AddEditSkillComponent };
