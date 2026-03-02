import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../interfaces/employee';
import { PositionService } from '../../services/position.service';
import { DepartmentService } from '../../services/department.service';
import { StatusService } from '../../services/status.service';
import { Puesto } from '../../interfaces/position';
import { Department } from '../../interfaces/department';
import { Estado } from '../../interfaces/status';
import { NgIf } from '@angular/common';
import { NgForOf } from '@angular/common';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { ErrorService } from '../../services/error.service';
import { HttpErrorResponse } from '@angular/common/http';


@Component({
  selector: 'app-add-edit-employee',
  standalone: true,
  imports: [NavbarComponent, FormsModule, ProgressBarComponent, NgIf, ReactiveFormsModule, NgForOf, RouterModule],
  templateUrl: './add-edit-employee.component.html',
  styleUrls: ['./add-edit-employee.component.css']
})
export class AddEditEmployeeComponent implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  id: number;
  operacion: string = 'NUEVO';
  listDepartments: Department[] = [];
  listEstados: Estado[] = [];
  listPositions: Puesto[] = [];
  departamentoId: number = 0;
  selectedFile: File | null = null;

  constructor(private fb: FormBuilder,
    private router: Router,
    private toastr: ToastrService,
    private aRouter: ActivatedRoute,
    private _employeeServices: EmployeeService,
    private _departmentService: DepartmentService,
    private _statusService: StatusService,
    private _positionService: PositionService,
    private _errorService: ErrorService) {

    this.form = this.fb.group({
      name: ['', Validators.required],
      picture: [null],
      departamentoId: [null, Validators.required],
      statusId: [null, Validators.required],
      puestoId: [null, Validators.required]
    });
    this.id = Number(aRouter.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
    this.getListDepartments();
    this.getListEstados();
    this.getListPositions();

    if (this.id != 0) {
      this.operacion = 'EDITAR ';
      this.getEmployee(this.id);
    }
  }

  onFileSelected(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      this.selectedFile = target.files[0];
      console.log('Archivo seleccionado:', this.selectedFile);
    }
  }

  getEmployee(id: number) {
    this.loading = true;
    this._employeeServices.getEmployee(id).subscribe((data: Employee) => {
      this.loading = false;
      this.form.setValue({
        name: data.name,
        picture: data.picture,
        departamentoId: this.listDepartments.find(dep => dep.name === data.departamento)?.id ?? null,
        statusId: this.listEstados.find(st => st.name === data.status)?.id ?? null,
        puestoId: this.listPositions.find(p => p.name === data.puesto)?.id ?? null
      });
    });
  }

  addEmployee() {
    this.loading = true;

    const formData = new FormData();
    formData.append('name', this.form.value.name);
    formData.append('departamentoId', this.form.value.departamentoId.toString());
    formData.append('statusId', this.form.value.statusId.toString());
    formData.append('puestoId', this.form.value.puestoId.toString());
    
    // solo añadir la imagen si se seleccionó una
    if (this.selectedFile) {
      formData.append('picture', this.selectedFile);
    }

    if (this.id !== 0) {
      formData.append('id', this.id.toString());
      
      //edit
      this._employeeServices.updateEmployee(this.id, formData).subscribe({
        next: () => {
          this.toastr.success(`El empleado ${this.form.value.name} fue actualizado con éxito`, 'Empleado actualizado');
          this.loading = false;
          this.router.navigate(['/employees']);
        },
        error: (e: HttpErrorResponse) => {
          this.loading = false;
          this._errorService.msjError(e);
        }
      });
    } else {
      //add
      this._employeeServices.addEmployee(formData).subscribe({
        next: () => {
          this.toastr.success(`El empleado ${this.form.value.name} fue registrado con éxito`, 'Empleado registrado');
          this.loading = false;
          this.router.navigate(['/employees']);
        },
        error: (e: HttpErrorResponse) => {
          this.loading = false;
          this._errorService.msjError(e);
        }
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

  getListEstados() {
    this._statusService.getListEstados().subscribe((data: Estado[]) => {
      this.listEstados = data;
    })
  }

  obtenerStatus(statusId: number): string {
    const estado = this.listEstados.find(st => st.id === statusId);
    return estado ? estado.name : '';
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

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.form.patchValue({ picture: file });
      this.form.get('picture')?.updateValueAndValidity();
    }
  }
}
