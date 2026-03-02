import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { NgFor, NgIf } from '@angular/common';
import { Department } from '../../interfaces/department';
import { DepartmentService } from '../../services/department.service';
import { ToastrService } from 'ngx-toastr';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-list-department',
  standalone: true,
  imports: [NavbarComponent, NgFor, NgIf, ProgressBarComponent, RouterModule],
  templateUrl: './list-department.component.html',
  styleUrls: ['./list-department.component.css']
})
export class ListDepartmentComponent implements OnInit {
  listDepartments: Department[] = [];
  loading: boolean = false;

  constructor(
    private _departmentService: DepartmentService,
    private toastr: ToastrService) { }

  ngOnInit(): void {
    this.getListDepartments()
  }

  getListDepartments() {
    this.loading = true;
    this._departmentService.getListDepartments().subscribe((data: Department[]) => {
      this.listDepartments = data;
      this.loading = false;
    })
  }


  deleteDepartment(id: number | undefined) {
    if (id !== undefined) {
      if (confirm('¿Estás seguro de eliminar este departamento?')) {
        this.loading = true;
        this._departmentService.deleteDepartments(id).subscribe({
          next: () => {
            // El método se ejecutó exitosamente
            this.getListDepartments();
            this.toastr.success('El departamento fue eliminado con éxito', 'Departamento Eliminado');
            this.loading = false;
          },
          error: (error) => {
            console.error('Error al eliminar departamento:', error);
            this.toastr.error('Ocurrió un error al eliminar el departamento', 'Error');
            this.loading = false;
          }
        });
      }
    }
  }
}
