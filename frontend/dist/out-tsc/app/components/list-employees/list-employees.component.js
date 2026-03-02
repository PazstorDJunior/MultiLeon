import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { RouterModule } from '@angular/router';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
let ListEmployeesComponent = class ListEmployeesComponent {
    _employeeServices;
    _router;
    _departmentService;
    _statusService;
    _positionService;
    _skillService;
    toastr;
    listEmployees = [];
    listDepartments = [];
    listEstados = [];
    listPositons = [];
    listFunciones = [];
    loading = false;
    searchTerm = '';
    employeeImages = new Map();
    constructor(_employeeServices, _router, _departmentService, _statusService, _positionService, _skillService, toastr) {
        this._employeeServices = _employeeServices;
        this._router = _router;
        this._departmentService = _departmentService;
        this._statusService = _statusService;
        this._positionService = _positionService;
        this._skillService = _skillService;
        this.toastr = toastr;
    }
    ngOnInit() {
        this.getListEmployees();
        this.getListDepartments();
        this.getListEstados();
        this.getListPositions();
        this.getListSkills();
    }
    getListEmployees() {
        this._employeeServices.getListEmployees().subscribe(data => {
            this.listEmployees = data;
        });
    }
    getListDepartments() {
        this._departmentService.getListDepartments().subscribe((data) => {
            this.listDepartments = data;
        });
    }
    obtenerDep(departamentoId) {
        const departamento = this.listDepartments.find(dep => dep.id === departamentoId);
        return departamento ? departamento.name : '';
    }
    getListEstados() {
        this._statusService.getListEstados().subscribe((data) => {
            this.listEstados = data;
        });
    }
    obtenerStatus(statusId) {
        const estado = this.listEstados.find(st => st.id === statusId);
        return estado ? estado.name : '';
    }
    getListPositions() {
        this._positionService.getListPositions().subscribe((data) => {
            this.listPositons = data;
        });
    }
    obtenerPosition(puestoId) {
        const puesto = this.listPositons.find(p => p.id === puestoId);
        return puesto ? puesto.name : '';
    }
    getListSkills() {
        this._skillService.getListSkills().subscribe((data) => {
            this.listFunciones = data;
        });
    }
    filterEmployee() {
        if (!this.searchTerm) {
            this.getListEmployees();
        }
        else {
            this.listEmployees = this.listEmployees.filter(employee => {
                // Buscar en el nombre del empleado
                const nameMatch = employee.name.toLowerCase().includes(this.searchTerm.toLowerCase());
                // Buscar en los nombres de las funciones
                const functionMatch = employee.funciones.some(funcion => funcion.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
                // Buscar en puesto y departamento
                const puestoMatch = employee.puesto.toLowerCase().includes(this.searchTerm.toLowerCase());
                const departamentoMatch = employee.departamento.toLowerCase().includes(this.searchTerm.toLowerCase());
                const statusMatch = employee.status.toLowerCase().includes(this.searchTerm.toLowerCase());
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
    // Función para obtener colores de status
    getStatusClass(status) {
        switch (status?.toLowerCase()) {
            case 'alta': return 'badge bg-success';
            case 'bajas': return 'badge bg-danger';
            case 'incapacidad': return 'badge bg-info';
            case 'permiso': return 'badge bg-secondary';
            case 'capacitacion': return 'badge bg-warning';
            default: return 'badge bg-secondary';
        }
    }
    getDominioClass(dominio) {
        if (!dominio)
            return 'text-bg-secondary'; // valores null o 0
        if (dominio <= 50) {
            return 'text-bg-danger'; // Rojo para 0-50%
        }
        else if (dominio <= 75) {
            return 'text-bg-warning'; // Amarillo para 51-75%
        }
        else {
            return 'text-bg-success'; // Verde para 76-100%
        }
    }
    deleteEmployee(id) {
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
    // Limpiar recursos al destruir el componente
    ngOnDestroy() {
        this.employeeImages.clear();
    }
};
ListEmployeesComponent = __decorate([
    Component({
        selector: 'app-list-employees',
        standalone: true,
        imports: [NavbarComponent, RouterModule, NgFor, FormsModule, NgIf, NgClass],
        templateUrl: './list-employees.component.html',
        styleUrl: './list-employees.component.css'
    })
], ListEmployeesComponent);
export { ListEmployeesComponent };
