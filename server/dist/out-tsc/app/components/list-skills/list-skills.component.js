import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { NavbarComponent } from '../navbar/navbar.component';
let ListSkillsComponent = class ListSkillsComponent {
    _skillService;
    toastr;
    listSkills = [];
    loading = false;
    constructor(_skillService, toastr) {
        this._skillService = _skillService;
        this.toastr = toastr;
    }
    ngOnInit() {
        this.getListSkills();
    }
    getListSkills() {
        this.loading = true;
        this._skillService.getListSkills().subscribe((data) => {
            this.listSkills = data;
            this.loading = false;
        });
    }
    deleteSkill(id) {
        this.loading = true;
        this._skillService.deleteSkill(id).subscribe(() => {
            this.getListSkills();
            this.toastr.warning('La función fue eliminada con exito', 'Funcion Eliminada');
        });
    }
};
ListSkillsComponent = __decorate([
    Component({
        selector: 'app-list-skills',
        standalone: true,
        imports: [NgFor, NgIf, RouterModule, ProgressBarComponent, NavbarComponent],
        templateUrl: './list-skills.component.html',
        styleUrls: ['./list-skills.component.css']
    })
], ListSkillsComponent);
export { ListSkillsComponent };
