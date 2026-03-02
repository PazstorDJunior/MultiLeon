import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { NgIf } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
let AddEditSkillComponent = class AddEditSkillComponent {
    fb;
    _skillService;
    router;
    toastr;
    aRouter;
    form;
    loading = false;
    id;
    operacion = 'NUEVA ';
    constructor(fb, _skillService, router, toastr, aRouter) {
        this.fb = fb;
        this._skillService = _skillService;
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
            this.getSkill(this.id);
        }
    }
    getSkill(id) {
        this.loading = true;
        this._skillService.getSkill(id).subscribe((data) => {
            this.loading = false;
            this.form.setValue({
                name: data.name
            });
        });
    }
    addSkill() {
        const skill = {
            name: this.form.value.name
        };
        this.loading = true;
        if (this.id !== 0) {
            //editar
            skill.id = this.id;
            this._skillService.updateSkill(this.id, skill).subscribe(() => {
                this.toastr.success(`La función ${skill.name} fue actualizada con exito`, 'Función actualizada');
                this.loading = false;
                this.router.navigate(['/']);
            });
        }
        else {
            //agregar
            this._skillService.saveSkill(skill).subscribe(() => {
                this.toastr.success(`La función ${skill.name} fue registrada con exito`, 'Función registrada');
                this.loading = false;
                this.router.navigate(['/']);
            });
        }
    }
};
AddEditSkillComponent = __decorate([
    Component({
        selector: 'app-add-edit-skill',
        standalone: true,
        imports: [RouterModule, ReactiveFormsModule, ProgressBarComponent, NgIf, NavbarComponent],
        templateUrl: './add-edit-skill.component.html',
        styleUrls: ['./add-edit-skill.component.css']
    })
], AddEditSkillComponent);
export { AddEditSkillComponent };
