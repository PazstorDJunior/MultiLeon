import { Component, OnInit } from '@angular/core';
import { Puesto } from '../../interfaces/position';
import { PositionService } from '../../services/position.service';
import { NavbarComponent } from '../navbar/navbar.component';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Department } from '../../interfaces/department';
import { DepartmentService } from '../../services/department.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-list-puestos',
  standalone: true,
  imports: [NavbarComponent, ProgressBarComponent, NgIf, NgFor, RouterModule, FormsModule],
  templateUrl: './list-puestos.component.html',
  styleUrls: ['./list-puestos.component.css']
})
export class ListPuestosComponent implements OnInit{
  listPuestos: Puesto[] = [];
  listDepartments: Department[] = [];
  loading: boolean = false;
  searchTerm: string = '';

  constructor(
    private _puestoServices: PositionService,
    private _departmentService: DepartmentService,
    private toastr: ToastrService){}

  ngOnInit(): void {
      this.getListPuestos();
      this.getListDepartments();
  }

  getListPuestos(){
    this.loading = true;
    this._puestoServices.getListPositions().subscribe((data: Puesto[]) => {
      this.listPuestos = data;
      this.loading = false;
    })
  }

  getListDepartments() {
    this._departmentService.getListDepartments().subscribe((data: Department[]) => {
      this.listDepartments = data;
    })
  }

  obtenerDep(departamento_id: number): string {
    const departamento = this.listDepartments.find(dep => dep.id === departamento_id);
    return departamento ? departamento.name : '';
  }

  filterPuestos() {
    if (!this.searchTerm) {
      this.getListPuestos();
    } else {
      this.listDepartments = this.listDepartments.filter(item => {
        return (
          item.name.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
      });
    }
  }

  deletePuestos(id: number | undefined) {
    if (id !== undefined) {
      if (confirm('¿Estás seguro de eliminar este puesto?')) {
        this.loading = true;
        this._puestoServices.deletePuestos(id).subscribe({
          next: () => {
            this.getListPuestos();
            this.toastr.success('El puesto fue eliminado con éxito', 'Puesto Eliminado');
            this.loading = false;
          },
          error: (error) => {
            console.error('Error al eliminar puesto:', error);
            this.toastr.error('Ocurrió un error al eliminar el puesto', 'Error');
            this.loading = false;
          }
        });
      }
    }
  }
}
