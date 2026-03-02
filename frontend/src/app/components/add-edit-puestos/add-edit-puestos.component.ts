import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PositionService } from '../../services/position.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Puesto } from '../../interfaces/position';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../interfaces/department';
import { NgIf, NgForOf } from '@angular/common';

@Component({
  selector: 'app-add-edit-puestos',
  standalone: true,
  imports: [NavbarComponent, ProgressBarComponent, ReactiveFormsModule, RouterModule, NgIf, NgForOf],
  templateUrl: './add-edit-puestos.component.html',
  styleUrl: './add-edit-puestos.component.css'
})
export class AddEditPuestosComponent implements OnInit{
  form: FormGroup;
  loading: boolean = false;
  id: number;
  operacion: string = 'NUEVO ';
  listDepartments: Department[] = [];

  constructor(
    private fb: FormBuilder,
    private _puestoServices: PositionService,
    private _departmentService: DepartmentService,
    private router: Router,
    private toastr: ToastrService,
    private aRouter: ActivatedRoute){

      this.form = this.fb.group({
        name: ['', Validators.required],
        departamento_id: ['', Validators.required]
      })
      this.id = Number(aRouter.snapshot.paramMap.get('id'));
    }

  ngOnInit(): void {
    this.getListDepartments();

      if(this.id !=0){
        this.operacion = 'EDITAR';
        this.getPuestos(this.id);
      }
    }

  getPuestos(id: number){
    this,this.loading = true;
    this._puestoServices.getPuesto(id).subscribe((data: Puesto) => {
      this.loading = false;
      this.form.setValue({
        name: data.name,
        departamento_id: data.departamento_id
      })
    })
  }

  addPuesto(){
    const puesto: Puesto ={
      name: this.form.value.name,
      departamento_id: this.form.value.departamento_id
    }
    this.loading = true;

    if(this.id !== 0){
      //editar
      puesto.id = this.id
      this._puestoServices.updatePuesto(this.id, puesto).subscribe(() => {
        this.toastr.success(`El puesto ${puesto.name} fue actualizado con exito`, 'Puesto actualizado');
        this.loading = false;
        this.router.navigate(['/puestos']);
      })
    }else{
      //agregar
      this._puestoServices.addPuesto(puesto).subscribe(() => {
        this.toastr.success(`El puesto ${puesto.name} fue registrado con exito`, 'Registro Exitoso');
        this.loading = false;
        this.router.navigate(['/puestos']);
      })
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
}
