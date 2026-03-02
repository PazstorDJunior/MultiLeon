import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { DepartmentService } from '../../services/department.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgIf } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { Department } from '../../interfaces/department';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';

@Component({
  selector: 'app-add-edit-department',
  standalone: true,
  imports: [NavbarComponent, ReactiveFormsModule, NgIf, ProgressBarComponent, RouterModule],
  templateUrl: './add-edit-department.component.html',
  styleUrl: './add-edit-department.component.css'
})
export class AddEditDepartmentComponent implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  id: number;
  operacion: string = 'NUEVO ';

  constructor(
    private fb: FormBuilder,
    private _departmentService: DepartmentService,
    private router: Router,
    private toastr: ToastrService,
    private aRouter: ActivatedRoute) {

    this.form = this.fb.group({
      name: ['', Validators.required]
    })
    this.id = Number(aRouter.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
    if (this.id != 0) {
      this.operacion = 'EDITAR ';
      this.getDepartment(this.id);
    }
  }

  getDepartment(id: number) {
    this.loading = true;
    this._departmentService.getDepartment(id).subscribe((data: Department) => {
      this.loading = false;
      this.form.setValue({
        name: data.name
      })
    })
  }

  addDepartment() {
    const department: Department = {
      name: this.form.value.name
    }

    this.loading = true;

    if (this.id !== 0) {
      //editar
      department.id = this.id
      this._departmentService.updateDepartment(this.id, department).subscribe(() => {
        this.toastr.success(`El departamento ${department.name} fue actualizado con exito`, 'Departamento actualizado');
        this.loading = false;
        this.router.navigate(['/departments']);
      })

    } else {
      //agregar
      this._departmentService.addDepartment(department).subscribe(() => {
        this.toastr.success(`El departamento ${department.name} fue registrado con exito`, 'Departamento registrado');
        this.loading = false;
        this.router.navigate(['/departments']);
      })
    }
  }
}
