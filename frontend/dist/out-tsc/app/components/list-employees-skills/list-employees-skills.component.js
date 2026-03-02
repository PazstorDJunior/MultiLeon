import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
let ListEmployeesSkillsComponent = class ListEmployeesSkillsComponent {
    _employeeSkillServices;
    _employeeServices;
    _skillServices;
    toastr;
    listEmployeesSkill = [];
    listEmployees = [];
    listSkills = [];
    searchTerm = '';
    loading = false;
    groupedEmployeeSkills = [];
    constructor(_employeeSkillServices, _employeeServices, _skillServices, toastr) {
        this._employeeSkillServices = _employeeSkillServices;
        this._employeeServices = _employeeServices;
        this._skillServices = _skillServices;
        this.toastr = toastr;
    }
    ngOnInit() {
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
                // verificar estructura de datos
                console.log('Datos de EmployeesSkills recibidos:', this.listEmployeesSkill);
                if (this.listEmployeesSkill.length > 0) {
                    console.log('Primer elemento de EmployeesSkills:', this.listEmployeesSkill[0]);
                    console.log('¿Tiene ID?', this.listEmployeesSkill[0].id);
                }
                // Ahora que todos los datos están cargados, agrupamos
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
    obtenerEm(empleadoId) {
        const empleado = this.listEmployees.find(emple => emple.id === empleadoId);
        return empleado ? empleado.name : 'Empleado no encontrado';
    }
    obtenerSkill(funcionId) {
        const funcion = this.listSkills.find(skill => skill.id == funcionId);
        return funcion ? funcion.name : 'Funcion no encontrada';
    }
    groupByEmployee() {
        console.log('Agrupando empleados...'); // Para debug
        console.log('Employees:', this.listEmployees);
        // Verificar cada registro individualmente
        this.listEmployeesSkill.forEach((es, index) => {
            console.log(`EmployeeSkill[${index}]:`, {
                id: es.id,
                empleadoId: es.empleadoId,
                funcionId: es.funcionId,
                dominio: es.dominio,
                objetoCompleto: es
            });
        });
        const grouped = {};
        for (const es of this.listEmployeesSkill) {
            // Verificar que el registro tenga un ID válido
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
            if (!grouped[empleado.id]) {
                grouped[empleado.id] = {
                    empleado,
                    skills: []
                };
            }
            grouped[empleado.id].skills.push({
                funcionId: es.funcionId,
                dominio: es.dominio,
                id: es.id // Guardamos el ID de la relación empleado-skill
            });
        }
        this.groupedEmployeeSkills = Object.values(grouped);
        console.log('Grouped results:', this.groupedEmployeeSkills); // Para debug
    }
    // Método para eliminar una skill específica de un empleado
    deleteEmployeeSkill(employeeSkillId, employeeName, skillName) {
        if (!employeeSkillId) {
            this.toastr.error('No se puede eliminar: ID no válido', 'Error');
            console.error('ID de employee-skill no válido:', employeeSkillId);
            return;
        }
        // Opcional: Agregar confirmación
        if (!confirm(`¿Estás seguro de que quieres eliminar la habilidad "${skillName}" del empleado "${employeeName}"?`)) {
            return;
        }
        this.loading = true;
        console.log(`Eliminando employee-skill con ID: ${employeeSkillId}`);
        this._employeeSkillServices.deleteEmployeeSkill(employeeSkillId).subscribe({
            next: (response) => {
                this.toastr.success(`Habilidad "${skillName}" eliminada exitosamente de ${employeeName}`, 'Eliminado');
                // Recargar los datos para actualizar la vista
                this.loadAllData();
            },
            error: (error) => {
                console.error('Error al eliminar employee-skill:', error);
                this.toastr.error('Error al eliminar la habilidad', 'Error');
                this.loading = false;
            }
        });
    }
    // Método para eliminar todas las skills de un empleado
    deleteAllEmployeeSkills(employeeId, employeeName) {
        const employeeSkills = this.listEmployeesSkill.filter(es => es.empleadoId === employeeId);
        if (employeeSkills.length === 0) {
            this.toastr.info(`${employeeName} no tiene habilidades asignadas`, 'Información');
            return;
        }
        // Verificar que todos los registros tengan ID válido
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
        // Crear array de observables para eliminar todas las skills del empleado
        const deleteObservables = employeeSkills.map(es => this._employeeSkillServices.deleteEmployeeSkill(es.id));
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
    // Método auxiliar para obtener el ID de la relación empleado-skill
    getEmployeeSkillId(employeeId, skillId) {
        const employeeSkill = this.listEmployeesSkill.find(es => es.empleadoId === employeeId && es.funcionId === skillId);
        return employeeSkill?.id;
    }
    filterEmployee() {
        // Siempre reagrupamos desde los datos originales para asegurar integridad
        this.groupByEmployee();
        // Si hay término de búsqueda, aplicar filtro
        if (this.searchTerm && this.searchTerm.trim() !== '') {
            const searchTermLower = this.searchTerm.toLowerCase().trim();
            this.groupedEmployeeSkills = this.groupedEmployeeSkills.filter(group => group.empleado.name.toLowerCase().includes(searchTermLower));
        }
        // Si no hay término de búsqueda, ya tenemos todos los datos agrupados
    }
};
ListEmployeesSkillsComponent = __decorate([
    Component({
        selector: 'app-list-employees-skills',
        standalone: true,
        imports: [NgFor, RouterModule, NavbarComponent, FormsModule, NgIf],
        templateUrl: './list-employees-skills.component.html',
        styleUrls: ['./list-employees-skills.component.css']
    })
], ListEmployeesSkillsComponent);
export { ListEmployeesSkillsComponent };
