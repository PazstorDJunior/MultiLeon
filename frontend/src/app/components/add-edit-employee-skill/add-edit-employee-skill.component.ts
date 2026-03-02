import { Component, OnInit } from '@angular/core';
import { Skill } from '../../interfaces/skill';
import { Employee } from '../../interfaces/employee';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule  } from '@angular/forms';
import { NavbarComponent } from '../navbar/navbar.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { EmployeeSkillService } from '../../services/employee-skill.service';
import { EmployeeService } from '../../services/employee.service';
import { SkillService } from '../../services/skill.service';
import { EmployeeSkill } from '../../interfaces/employeeSkill';
import { NgIf, NgForOf} from '@angular/common';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';

@Component({
  selector: 'app-add-edit-employee-skill',
  standalone: true,
  imports: [NavbarComponent, FormsModule, ReactiveFormsModule, RouterModule, NgIf, ProgressBarComponent, NgForOf],
  templateUrl: './add-edit-employee-skill.component.html',
  styleUrl: './add-edit-employee-skill.component.css'
})
export class AddEditEmployeeSkillComponent implements OnInit{
  listEmployees: Employee[] = [];
  listSkills: Skill[] = [];
  form: FormGroup;
  loading: boolean = false;
  id: number;
  operacion: string = 'AGREGAR FUNCION A';


  constructor(
    private fb: FormBuilder,
    private router: Router,
    private toastr: ToastrService,
    private aRouter: ActivatedRoute,
    private _employeeSkillServices: EmployeeSkillService,
    private _employeeServices: EmployeeService,
    private _skillServices: SkillService){

      this.form = this.fb.group({
        funcionId: [null, Validators.required],
        dominio: [null, Validators.required],
        empleadoId: [null, Validators.required]
      });
      this.id = Number(aRouter.snapshot.paramMap.get('id'));
    }

  ngOnInit(): void {
      this.getListEmployee();
      this.getListSkill();

      if(this.id ! = 0){
        this.operacion = 'EDITAR';
        this.getEmployeeSkill(this.id);
      }
  }

  getEmployeeSkill(id: number){
    this.loading = true;
    this._employeeSkillServices.getEmployeeSkill(id).subscribe((data: EmployeeSkill) => {
      this.loading = false;
      this.form.setValue({
        funcionId: data.funcionId,
        dominio: data.dominio,
        empleadoId: data.empleadoId
      });
    })
  }

  addEmployeeSkill(){
    const employeeSkill: EmployeeSkill = {
      funcionId: this.form.value.funcionId,
      dominio: this.form.value.dominio,
      empleadoId: this.form.value.empleadoId
    };

    this.loading = true;

    if(this.id !==0) {
      employeeSkill.id = this.id;
      this._employeeSkillServices.updateEmployeeSkill(this.id, employeeSkill).subscribe(() => {
      this.toastr.success('La actualización se efectuo correctamente', 'Actualización correcta');
      this.loading = false;
      this.router.navigate(['/employeesSkills']);
    });
    }else{
      this._employeeSkillServices.addEmployeeSkill(employeeSkill).subscribe(() => {
        this.toastr.success('El registro ha sido existoso', 'Registro exitoso');
        this.loading = false;
        this.router.navigate(['/addEmployeeSkill']);
        this.clearForm();
      })
    }
  }
  
  clearForm() {
  this.form.reset();
     this.form.reset({
     funcionId: null,
     dominio: null,
     empleadoId: null
  });
}

  getListSkill(){
    this._skillServices.getListSkills().subscribe((data: Skill[]) => {
      this.listSkills = data;
    })
  }

  obtenerSkill(funcionId: number): string {
    const funcion = this.listSkills.find(skill => skill.id === funcionId);
    return funcion ? funcion.name : ''; 
  }

  getListEmployee(){
    this._employeeServices.getListEmployees().subscribe((data: Employee[]) => {
      this.listEmployees = data;
    })
  }

  obtenerEmployee(employeeId: number): string{
    const empleado = this.listEmployees.find(employee => employee.id === employeeId);
    return empleado ? empleado.name : '';
  }
}
