import { Component, OnInit } from '@angular/core';
import { Employee } from '../../interfaces/employee';
import { Skill } from '../../interfaces/skill';
import { EmployeeService } from '../../services/employee.service';
import { SkillService } from '../../services/skill.service';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { EmployeeSkill } from '../../interfaces/employeeSkill';
import { EmployeeSkillService } from '../../services/employee-skill.service';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-list-employees-skills',
  standalone: true,
  imports: [NgFor, RouterModule, NavbarComponent, FormsModule, NgIf],
  templateUrl: './list-employees-skills.component.html',
  styleUrls: ['./list-employees-skills.component.css']
})

export class ListEmployeesSkillsComponent implements OnInit {
  listEmployeesSkill: EmployeeSkill[] = []
  listEmployees: Employee[] = [];
  listSkills: Skill[] = [];
  searchTerm: string = '';
  loading: boolean = false;
  groupedEmployeeSkills: {
    empleado: Employee,
    skills: {
      funcionId: number,
      dominio: number,
      id?: number
    }[]
  }[] = [];

  constructor(
    private _employeeSkillServices: EmployeeSkillService,
    private _employeeServices: EmployeeService,
    private _skillServices: SkillService,
    private toastr: ToastrService) { }

  ngOnInit(): void {
    this.loadAllData();
  }

  loadAllData() {
    this.loading = true;

    forkJoin({
      employeesSkills: this._employeeSkillServices.getListEmpleadosSkills(),
      employees: this._employeeServices.getListEmployees(),
      skills: this._skillServices.getListSkills(),
    }).subscribe({
      next: (data) => {
        this.listEmployeesSkill = data.employeesSkills;
        this.listEmployees = data.employees;
        this.listSkills = data.skills;

        console.log('Datos de EmployeesSkills recibidos:', this.listEmployeesSkill);
        if (this.listEmployeesSkill.length > 0) {
          console.log('Primer elemento de EmployeesSkills:', this.listEmployeesSkill[0]);
          console.log('¿Tiene ID?', this.listEmployeesSkill[0].id);
        }

        this.groupByEmployee();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading data:', error);
        this.loading = false;
        this.toastr.error('Error al cargar los datos', 'Error');
      }
    });
  }

  obtenerEm(empleadoId: number): string {
    const empleado = this.listEmployees.find(emple => emple.id === empleadoId);
    return empleado ? empleado.name : 'Empleado no encontrado';
  }

  obtenerSkill(funcionId: number): string {
    const funcion = this.listSkills.find(skill => skill.id == funcionId);
    return funcion ? funcion.name : 'Funcion no encontrada';
  }

  groupByEmployee() {
    console.log('Agrupando empleados...');
    console.log('Employees:', this.listEmployees);


    this.listEmployeesSkill.forEach((es, index) => {
      console.log(`EmployeeSkill[${index}]:`, {
        id: es.id,
        empleadoId: es.empleadoId,
        funcionId: es.funcionId,
        dominio: es.dominio,
        objetoCompleto: es
      });
    });

    const grouped: { [key: number]: { empleado: Employee, skills: { funcionId: number, dominio: number, id?: number }[] } } = {};

    for (const es of this.listEmployeesSkill) {
      if (!es.id) {
        console.warn('⚠️  EmployeeSkill sin ID encontrado:', es);
        console.warn('Propiedades del objeto:', Object.keys(es));
        continue;
      }

      const empleado = this.listEmployees.find(e => e.id === es.empleadoId);
      if (!empleado) {
        console.warn(`Empleado con ID ${es.empleadoId} no encontrado`);
        continue;
      }

      if (!grouped[empleado.id!]) {
        grouped[empleado.id!] = {
          empleado,
          skills: []
        };
      }

      grouped[empleado.id!].skills.push({
        funcionId: es.funcionId,
        dominio: es.dominio,
        id: es.id
      });
    }

    this.groupedEmployeeSkills = Object.values(grouped);
    console.log('Grouped results:', this.groupedEmployeeSkills); 
  }

  // eliminar una skill específica de un empleado
  deleteEmployeeSkill(employeeSkillId: number, employeeName: string, skillName: string) {
    if (!employeeSkillId) {
      this.toastr.error('No se puede eliminar: ID no válido', 'Error');

      console.error('ID de employee-skill no válido:', employeeSkillId);
      return;
    }

    if (!confirm(`¿Estás seguro de que quieres eliminar la habilidad "${skillName}" del empleado "${employeeName}"?`)) {
      return;
    }

    this.loading = true;
    console.log(`Eliminando employee-skill con ID: ${employeeSkillId}`);
    this._employeeSkillServices.deleteEmployeeSkill(employeeSkillId).subscribe({
      next: (response) => {
        this.toastr.success(`Habilidad "${skillName}" eliminada exitosamente de ${employeeName}`, 'Eliminado');
        this.loadAllData();
      },
      error: (error) => {
        console.error('Error al eliminar employee-skill:', error);
        this.toastr.error('Error al eliminar la habilidad', 'Error');
        this.loading = false;
      }
    });
  }

  // eliminar todas las skills de un empleado
  deleteAllEmployeeSkills(employeeId: number, employeeName: string) {
    const employeeSkills = this.listEmployeesSkill.filter(es => es.empleadoId === employeeId);

    if (employeeSkills.length === 0) {
      this.toastr.info(`${employeeName} no tiene habilidades asignadas`, 'Información');
      return;
    }

    const skillsWithValidId = employeeSkills.filter(es => es.id !== undefined && es.id !== null);

    if (skillsWithValidId.length === 0) {
      this.toastr.error('No se pueden eliminar las habilidades: IDs no válidos', 'Error');
      console.error('Employee skills sin ID válido:', employeeSkills);
      return;
    }

    if (skillsWithValidId.length !== employeeSkills.length) {
      console.warn(`Se encontraron ${employeeSkills.length - skillsWithValidId.length} registros sin ID válido`);
    }

    if (!confirm(`¿Estás seguro de que quieres eliminar todas las habilidades de "${employeeName}"? Esta acción eliminará ${skillsWithValidId.length} habilidad(es).`)) {
      return;
    }

    this.loading = true;
    const deleteObservables = employeeSkills.map(es =>
      this._employeeSkillServices.deleteEmployeeSkill(es.id!)
    );

    forkJoin(deleteObservables).subscribe({
      next: (responses) => {
        this.toastr.success(`Todas las habilidades de ${employeeName} han sido eliminadas exitosamente`, 'Eliminado');
        this.loadAllData();
      },
      error: (error) => {
        console.error('Error al eliminar todas las skills del empleado:', error);
        this.toastr.error('Error al eliminar las habilidades', 'Error');
        this.loading = false;
      }
    });
  }

  getEmployeeSkillId(employeeId: number, skillId: number): number | undefined {
    const employeeSkill = this.listEmployeesSkill.find(es =>
      es.empleadoId === employeeId && es.funcionId === skillId
    );
    return employeeSkill?.id;
  }

  filterEmployee() {
    this.groupByEmployee();

    // aplicar filtro
    if (this.searchTerm && this.searchTerm.trim() !== '') {
      const searchTermLower = this.searchTerm.toLowerCase().trim();

      this.groupedEmployeeSkills = this.groupedEmployeeSkills.filter(group =>
        group.empleado.name.toLowerCase().includes(searchTermLower)
      );
    }
  }
}
