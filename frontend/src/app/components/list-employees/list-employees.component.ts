import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { Router, RouterModule } from '@angular/router';
import { Employee } from '../../interfaces/employee';
import { EmployeeService } from '../../services/employee.service';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { Department } from '../../interfaces/department';
import { DepartmentService } from '../../services/department.service';
import { Estado } from '../../interfaces/status';
import { StatusService } from '../../services/status.service';
import { Puesto } from '../../interfaces/position';
import { PositionService } from '../../services/position.service';
import { FormsModule } from '@angular/forms';
import { Skill } from '../../interfaces/skill';
import { SkillService } from '../../services/skill.service';
import { ToastrService } from 'ngx-toastr';
import { SafeUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-list-employees',
  standalone: true,
  imports: [NavbarComponent, RouterModule, NgFor, FormsModule, NgIf, NgClass],
  templateUrl: './list-employees.component.html',
  styleUrl: './list-employees.component.css'
})

export class ListEmployeesComponent implements OnInit {
  allEmployees: Employee[] = [];
  listEmployees: Employee[] = [];
  listDepartments: Department[] = [];
  listEstados: Estado[] = [];
  listPositons: Puesto[] = [];
  listFunciones: Skill[] = [];
  loading: boolean = false;
  searchTerm: string = '';

  employeeImages: Map<number, SafeUrl> = new Map();

  constructor(
    private _employeeServices: EmployeeService,
    private _router: Router,
    private _departmentService: DepartmentService,
    private _statusService: StatusService,
    private _positionService: PositionService,
    private _skillService: SkillService,
    private toastr: ToastrService) {
  }

  ngOnInit(): void {
    this.getListEmployees();
    this.getListDepartments();
    this.getListEstados();
    this.getListPositions();
    this.getListSkills();
  }

  getListEmployees() {
    this._employeeServices.getListEmployees().subscribe(data => {
      this.allEmployees = data;
      this.listEmployees = data;
    });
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
      this.listPositons = data;
    })
  }

  obtenerPosition(puestoId: number): string {
    const puesto = this.listPositons.find(p => p.id === puestoId);
    return puesto ? puesto.name : '';
  }

  getListSkills() {
    this._skillService.getListSkills().subscribe((data: Skill[]) => {
      this.listFunciones = data;
    })
  }

  filterEmployee() {
    if (!this.searchTerm) {
    this.listEmployees = [...this.allEmployees];
  } else {
    const term = this.searchTerm.toLowerCase();

    this.listEmployees = this.allEmployees.filter(employee => {
      const nameMatch = employee.name?.toLowerCase().includes(term);

      const functionMatch = employee.funciones?.some(funcion =>
        funcion.name?.toLowerCase().includes(term)
      );

      const puestoMatch = employee.puesto?.toLowerCase().includes(term);
      const departamentoMatch = employee.departamento?.toLowerCase().includes(term);
      const statusMatch = employee.status?.toLowerCase().includes(term);

      return nameMatch || functionMatch || puestoMatch || departamentoMatch || statusMatch;
    });
  }
  }

  /*Buscar solo por funcion
  filterEmployee() {
    if (!this.searchTerm) {
      this.getListEmployees();
    } else {
      this.listEmployees = this.listEmployees.filter(employee => {
        return employee.funciones.some(funcion => 
          funcion.name.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
      });
    }
  }*/

  // colores de status
  getStatusClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'alta': return 'badge bg-success';
      case 'bajas': return 'badge bg-danger';
      case 'incapacidad': return 'badge bg-info';
      case 'permiso': return 'badge bg-secondary';
      case 'capacitacion': return 'badge bg-warning'
      default: return 'badge bg-secondary';
    }
  }

  getDominioClass(dominio: number | null): string {
    if (!dominio) return 'text-bg-secondary'; // valores null o 0

    if (dominio <= 50) {
      return 'text-bg-danger';    // Rojo para 0-50%
    } else if (dominio <= 75) {
      return 'text-bg-warning';   // Amarillo para 51-75%
    } else {
      return 'text-bg-success';   // Verde para 76-100%
    }
  }

  deleteEmployee(id: number | undefined) {
    if (id !== undefined) {
      if (confirm('¿Estás seguro de eliminar este empleado?')) {
        this.loading = true;
        this._employeeServices.deleteEmployee(id).subscribe({
          next: () => {
            this.getListEmployees();
            this.toastr.success('El empleado fue eliminado con éxito', 'Empleado Eliminado');
            this.loading = false;
          },
          error: (error) => {
            console.error('Error al eliminar empleado:', error);
            this.toastr.error('Ocurrió un error al eliminar el empleado', 'Verifica que no tenga habilidades');
            this.loading = false;
          }
        });
      }
    }
  }
  ngOnDestroy(): void {
    this.employeeImages.clear();
  }
}
