import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SkillService } from '../../services/skill.service';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { NgIf, NgForOf } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { NavbarComponent } from '../navbar/navbar.component';
import { DepartmentService } from '../../services/department.service';
import { PositionService } from '../../services/position.service';
import { Puesto } from '../../interfaces/position';
import { Department } from '../../interfaces/department';
import { SkillPost } from '../../interfaces/skillPost';

@Component({
  selector: 'app-add-edit-skill',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, ProgressBarComponent, NgIf, NavbarComponent, FormsModule, NgForOf],
  templateUrl: './add-edit-skill.component.html',
  styleUrls: ['./add-edit-skill.component.css']
})
export class AddEditSkillComponent implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  id: number;
  operacion: string = 'NUEVA ';
  listDepartments: Department[] = [];
  listPositions: Puesto[] = [];

  constructor(
    private fb: FormBuilder,
    private _skillService: SkillService,
    private router: Router,
    private toastr: ToastrService,
    private aRouter: ActivatedRoute,
    private _departmentService: DepartmentService,
    private _positionService: PositionService) {

    this.form = this.fb.group({
      name: ['', Validators.required],
      puestosIds: [[], Validators.required], //array
      //departamentoId: ['', Validators.required]
    })
    this.id = Number(aRouter.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
    //this.getListDepartments();
    this.getListPositions();

    if (this.id != 0) {
      this.operacion = 'EDITAR ';
      this.getSkill(this.id);
    }
  }

  getSkill(id: number) {
    this.loading = true;
    this._skillService.getSkill(id).subscribe((data: SkillPost) => {
      this.loading = false;
      
      this.form.setValue({
        name: data.name,
        puestosIds: data.puestosIds || []
      });
    })
  }

  addSkill() {
    const skill: SkillPost = {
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

    } else {
      //agregar
      this._skillService.saveSkill(skill).subscribe(() => {
        this.toastr.success(`La función ${skill.name} fue registrada con éxito`, 'Función registrada');
        this.loading = false;
        this.router.navigate(['/skill']);
      });
    }
  }

  getListDepartments() {
    this._departmentService.getListDepartments().subscribe((data: Department[]) => {
      this.listDepartments = data;
    })
  }

  obtenerDep(departamentoId: number): string {
    const departamento = this.listDepartments.find(dep => dep.id === departamentoId);
    return departamento ? departamento.name : '';
  }

  getListPositions() {
    this._positionService.getListPositions().subscribe((data: Puesto[]) => {
      this.listPositions = data;
    })
  }

  obtenerPosition(puestoId: number): string {
    const puesto = this.listPositions.find(p => p.id === puestoId);
    return puesto ? puesto.name : '';
  }
}
