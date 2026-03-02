import { Component, OnInit } from '@angular/core';
import { Skill } from '../../interfaces/skill';
import { NgFor, NgIf } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SkillService } from '../../services/skill.service';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { ToastrService } from 'ngx-toastr';
import { NavbarComponent } from '../navbar/navbar.component';
import { Puesto } from '../../interfaces/position';
import { PositionService } from '../../services/position.service';
import { Department } from '../../interfaces/department';
import { DepartmentService } from '../../services/department.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list-skills',
  standalone: true,
  imports: [NgFor, NgIf, RouterModule, ProgressBarComponent, NavbarComponent, FormsModule],
  templateUrl: './list-skills.component.html',
  styleUrls: ['./list-skills.component.css']
})
export class ListSkillsComponent implements OnInit {
  listSkills: Skill[] = []
  listPositons: Puesto[] = [];
  listDepartments: Department[] = [];
  loading: boolean = false;
  groupedSkills: any[] = [];

  constructor(
    private _skillService: SkillService,
    private toastr: ToastrService,
    private _positionService: PositionService,
    private _departmentService: DepartmentService,) { }

  ngOnInit(): void {
    this.getListSkills()
    this.getListPositions()
    this.getListDepartments()
  }

  getListSkills() {
    this.loading = true;

    this._skillService.getListSkills().subscribe((data: Skill[]) => {
      this.listSkills = data;
      this.loading = false;
      this.agruparFunciones();
    })
  }

  deleteSkill(id: number | undefined) {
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
    this._positionService.getListPositions().subscribe((data: Puesto[]) => {
      this.listPositons = data;
      this.agruparFunciones();
    })
  }

  obtenerPosition(puestoId: number): string {
    const puesto = this.listPositons.find(p => p.id === puestoId);
    return puesto ? puesto.name : '';
  }

  getListDepartments() {
    this._departmentService.getListDepartments().subscribe((data: Department[]) => {
      this.listDepartments = data;
      this.agruparFunciones();
    })
  }

  obtenerDep(departamentoId: number): string {
    const departamento = this.listDepartments.find(dep => dep.id === departamentoId);
    return departamento ? departamento.name : '';
  }

  agruparFunciones() {
    if (this.listSkills.length === 0 || this.listPositons.length === 0 || this.listDepartments.length === 0) {
      return;
    }

    const grouped: Map<string, Map<string, Skill[]>> = new Map();

    this.listSkills.forEach(skill => {
      const depName = this.obtenerDep(skill.departamentoId);
      const posName = this.obtenerPosition(skill.puestoId);

      if (!grouped.has(depName)) {
        grouped.set(depName, new Map());
      }

      const puestos = grouped.get(depName)!;

      if (!puestos.has(posName)) {
        puestos.set(posName, []);
      }

      puestos.get(posName)!.push(skill);
    });

    this.groupedSkills = Array.from(grouped.entries()).map(([departamento, puestosMap]: [string, Map<string, Skill[]>]) => ({
      departamento,
      puestos: Array.from(puestosMap.entries()).map(([puesto, funciones]: [string, Skill[]]) => ({
        puesto,
        funciones
      }))
    }));
  }
}
