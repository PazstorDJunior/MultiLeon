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
import { Employee } from '../../interfaces/employee';

@Component({
  selector: 'app-structure',
  imports: [NavbarComponent, ProgressBarComponent, NgIf, NgFor, RouterModule, FormsModule],
  templateUrl: './structure.component.html',
  styleUrl: './structure.component.css'
})
export class StructureComponent implements OnInit{
    listPuestos: Puesto[] = [];
    listDepartments: Department[] = [];
    listEmployees: Employee[] = [];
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

    // PARA AGRUPAR POR DEPARTAMENTO
    getPuestosByDepartamento(departamentoId: number | undefined): Puesto[] {
      if (!departamentoId) return [];
        return this.listPuestos.filter(puesto => puesto.departamento_id === departamentoId);
    }

    getDepartamentosConPuestos(): number {
      return this.listDepartments.filter(dep => 
        this.getPuestosByDepartamento(dep.id!).length > 0
      ).length;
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
