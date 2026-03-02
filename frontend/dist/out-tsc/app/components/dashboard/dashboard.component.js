import { __decorate } from "tslib";
import { Component, ViewChild } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
let DashboardComponent = class DashboardComponent {
    _employeeServices;
    _skillServices;
    donutCanvas;
    listEmployees = [];
    listSkills = [];
    skillsChartData = [];
    competencyChartData = [];
    totalEmployees = 0;
    totalFunciones = 0;
    skillMatchPercentage = 0;
    skillGaps = 0;
    chartColors = [
        '#3b82f6', // Azul
        '#10b981', // Verde esmeralda
        '#f59e0b', // Ámbar
        '#ef4444', // Rojo
        '#8b5cf6', // Púrpura
        '#06b6d4', // Cian
        '#84cc16' // Lima
    ];
    // Mapeo de niveles de dominio
    competencyLevels = {
        'Básico': { color: 'var(--danger, #ef4444)', order: 1 },
        'Principiante': { color: 'var(--danger, #ef4444)', order: 1 },
        'Intermedio': { color: 'var(--warning, #f59e0b)', order: 2 },
        'Avanzado': { color: 'var(--success, #10b981)', order: 3 },
        'Experto': { color: 'var(--success, #10b981)', order: 3 }
    };
    constructor(_employeeServices, _skillServices) {
        this._employeeServices = _employeeServices;
        this._skillServices = _skillServices;
    }
    ngOnInit() {
        this.getListEmployees();
        this.getListSkills();
    }
    ngAfterViewInit() {
        setTimeout(() => {
            this.processFuncionesData();
            this.processCompetencyData();
        }, 500);
    }
    getListEmployees() {
        this._employeeServices.getListEmployees().subscribe(data => {
            this.listEmployees = data;
            this.totalEmployees = data.length;
            this.processFuncionesData();
            this.processCompetencyData();
        });
    }
    getListSkills() {
        this._skillServices.getListSkills().subscribe(data => {
            this.listSkills = data;
            // extraer solo funciones que estén asociadas a algún puesto
            const uniqueFunctionsMap = new Map();
            data.forEach(func => {
                if (func.puestoId !== null) {
                    uniqueFunctionsMap.set(func.id, { id: func.id, name: func.name, departamentoId: func.departamentoId, puestoId: func.puestoId });
                }
            });
            this.listSkills = Array.from(uniqueFunctionsMap.values());
            this.processFuncionesData();
            this.processCompetencyData();
            this.calculateSkillStats();
        });
    }
    processFuncionesData() {
        if (this.listEmployees.length === 0)
            return;
        const funcionCounts = new Map();
        this.listEmployees.forEach(employee => {
            if (employee.funciones && employee.funciones.length > 0) {
                employee.funciones.forEach(funcion => {
                    if (!funcionCounts.has(funcion.name)) {
                        funcionCounts.set(funcion.name, new Set());
                    }
                    funcionCounts.get(funcion.name).add(employee.id);
                });
            }
            else {
                if (!funcionCounts.has('Sin función asignada')) {
                    funcionCounts.set('Sin función asignada', new Set());
                }
                funcionCounts.get('Sin función asignada').add(employee.id);
            }
        });
        const totalFuncionAsignaciones = Array.from(funcionCounts.values())
            .reduce((sum, set) => sum + set.size, 0);
        this.totalFunciones = totalFuncionAsignaciones;
        // Convertimos a array, ordenamos y tomamos el top 6
        const topFunciones = Array.from(funcionCounts.entries())
            .map(([funcion, employeeSet], index) => ({
            funcion,
            count: employeeSet.size,
            percentage: Math.round((employeeSet.size / totalFuncionAsignaciones) * 100),
            color: this.chartColors[index] ?? this.getRandomColor()
        }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 6); //top 6 solamente
        this.skillsChartData = topFunciones;
        setTimeout(() => {
            this.drawDonutChart();
        }, 100);
    }
    getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }
    processCompetencyData() {
        if (this.listEmployees.length === 0) {
            return;
        }
        // agrupar por función y nivel de competencia
        const competencyMap = new Map();
        this.listEmployees.forEach(employee => {
            if (employee.funciones && employee.funciones.length > 0) {
                employee.funciones.forEach(funcion => {
                    if (!competencyMap.has(funcion.name)) {
                        competencyMap.set(funcion.name, new Map());
                    }
                    const functionMap = competencyMap.get(funcion.name);
                    const level = this.normalizeCompetencyLevel(funcion.dominio);
                    if (!functionMap.has(level)) {
                        functionMap.set(level, new Set());
                    }
                    functionMap.get(level).add(employee.id);
                });
            }
        });
        // convertir a estructura de datos para el gráfico
        this.competencyChartData = Array.from(competencyMap.entries())
            .map(([functionName, levelsMap]) => {
            const totalEmployees = Array.from(levelsMap.values())
                .reduce((total, employeeSet) => total + employeeSet.size, 0);
            const levels = ['Básico', 'Intermedio', 'Avanzado'].map(level => {
                const employeeSet = levelsMap.get(level) || new Set();
                const count = employeeSet.size;
                return {
                    level,
                    count,
                    percentage: totalEmployees > 0 ? Math.round((count / totalEmployees) * 100) : 0,
                    color: this.competencyLevels[level]?.color || '#6b7280'
                };
            });
            return {
                functionName,
                levels,
                totalEmployees
            };
        })
            .filter(item => item.totalEmployees > 0)
            .sort((a, b) => b.totalEmployees - a.totalEmployees)
            .slice(0, 12); //top 12 funciones
    }
    normalizeCompetencyLevel(dominio) {
        if (dominio === null || dominio < 0)
            return 'Básico'; // valor por defecto
        if (dominio >= 90) {
            return 'Avanzado';
        }
        else if (dominio >= 60) {
            return 'Intermedio';
        }
        else {
            return 'Básico';
        }
    }
    drawDonutChart() {
        const canvas = this.donutCanvas?.nativeElement;
        if (!canvas || this.skillsChartData.length === 0)
            return;
        const ctx = canvas.getContext('2d');
        if (!ctx)
            return;
        // configurar el canvas
        const size = 200;
        canvas.width = size;
        canvas.height = size;
        const centerX = size / 2;
        const centerY = size / 2;
        const outerRadius = 80;
        const innerRadius = 50;
        // limpiar el canvas
        ctx.clearRect(0, 0, size, size);
        let currentAngle = -Math.PI / 2;
        this.skillsChartData.forEach((data, index) => {
            //const sliceAngle = (data.count / this.totalEmployees) * 2 * Math.PI;
            const sliceAngle = (data.count / this.totalFunciones) * 2 * Math.PI;
            // dibujar el segmento
            ctx.beginPath();
            ctx.arc(centerX, centerY, outerRadius, currentAngle, currentAngle + sliceAngle);
            ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
            ctx.closePath();
            // aplicar color
            ctx.fillStyle = this.getComputedColor(data.color);
            ctx.fill();
            // borde
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
            currentAngle += sliceAngle;
        });
    }
    getComputedColor(colorVar) {
        if (colorVar.startsWith('var(')) {
            // intentar obtener el valor de la variable CSS
            const computedStyle = getComputedStyle(document.documentElement);
            const varName = colorVar.match(/var\(([^,)]+)/)?.[1];
            if (varName) {
                const color = computedStyle.getPropertyValue(varName).trim();
                return color || this.getFallbackColor(colorVar);
            }
        }
        return colorVar;
    }
    getFallbackColor(colorVar) {
        const fallbacks = {
            'var(--chart-1, #3b82f6)': '#3b82f6',
            'var(--chart-2, #10b981)': '#10b981',
            'var(--chart-3, #f59e0b)': '#f59e0b',
            'var(--chart-4, #ef4444)': '#ef4444',
            'var(--chart-5, #8b5cf6)': '#8b5cf6',
            'var(--chart-6, #06b6d4)': '#06b6d4',
            'var(--chart-7, #84cc16)': '#84cc16'
        };
        return fallbacks[colorVar] || '#6b7280';
    }
    exportChart() {
        const canvas = this.donutCanvas?.nativeElement;
        if (!canvas)
            return;
        // Crear enlace de descarga
        const link = document.createElement('a');
        link.download = 'distribucion-habilidades.png';
        link.href = canvas.toDataURL();
        link.click();
    }
    exportCompetencyChart() {
        // crear un canvas temporal para exportar el gráfico de barras
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 400;
        const ctx = canvas.getContext('2d');
        if (!ctx)
            return;
        // exportamos los datos como JSON
        const dataToExport = {
            title: 'Niveles de Competencia por Función',
            data: this.competencyChartData,
            timestamp: new Date().toISOString()
        };
        const dataStr = JSON.stringify(dataToExport, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const link = document.createElement('a');
        link.download = 'niveles-competencia.json';
        link.href = URL.createObjectURL(dataBlob);
        link.click();
    }
    loadRequiredFunctions() {
        this._skillServices.getListSkills().subscribe(funciones => {
            const uniqueIds = new Set();
            this.listSkills = [];
            funciones.forEach(f => {
                if (!uniqueIds.has(f.id)) {
                    uniqueIds.add(f.id);
                    this.listSkills.push({ id: f.id, name: f.name, departamentoId: f.departamentoId, puestoId: f.puestoId });
                }
            });
            this.calculateSkillStats();
        });
    }
    calculateSkillStats() {
        if (this.listSkills.length === 0 || this.listEmployees.length === 0) {
            this.skillMatchPercentage = 0;
            this.skillGaps = 0;
            return;
        }
        const employeeSkillIds = new Set(this.listEmployees.flatMap(e => e.funciones.map(f => f.id)));
        const matched = this.listSkills.filter(f => employeeSkillIds.has(f.id));
        const gaps = this.listSkills.filter(f => !employeeSkillIds.has(f.id));
        console.log('Funciones cubiertas por empleados:', matched);
        console.log('Funciones faltantes (brechas):', gaps);
        console.log(`✔️ Total requeridas: ${this.listSkills.length}`);
        console.log(`✔️ Coinciden: ${matched.length}`);
        console.log(`❌ Brechas: ${gaps.length}`);
        console.log('⬇️ Faltantes:', gaps.map(g => g.name));
        this.skillMatchPercentage = this.listSkills.length > 0
            ? Math.round((matched.length / this.listSkills.length) * 100)
            : 0;
        this.skillGaps = gaps.length;
    }
};
__decorate([
    ViewChild('donutCanvas', { static: false })
], DashboardComponent.prototype, "donutCanvas", void 0);
DashboardComponent = __decorate([
    Component({
        selector: 'app-dashboard',
        imports: [NavbarComponent, RouterModule, CommonModule],
        templateUrl: './dashboard.component.html',
        styleUrl: './dashboard.component.css'
    })
], DashboardComponent);
export { DashboardComponent };
