"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const funcion_1 = __importDefault(require("../models/funcion"));
const position_1 = __importDefault(require("../models/position"));
const department_1 = __importDefault(require("../models/department"));
const puestoFuncion_1 = __importDefault(require("../models/puestoFuncion"));
const employee_1 = __importDefault(require("./employee"));
const empleadosSkill_1 = __importDefault(require("./empleadosSkill"));
const status_1 = __importDefault(require("./status"));
// Función ↔ Puesto (muchos a muchos)
funcion_1.default.belongsToMany(position_1.default, {
    through: puestoFuncion_1.default,
    foreignKey: 'funcion_id',
    otherKey: 'puesto_id',
    as: 'puestos'
});
position_1.default.belongsToMany(funcion_1.default, {
    through: puestoFuncion_1.default,
    foreignKey: 'puesto_id',
    otherKey: 'funcion_id',
    as: 'funciones'
});
// Puesto → Departamento (muchos a uno)
position_1.default.belongsTo(department_1.default, {
    foreignKey: 'departamento_id',
    as: 'departamento'
});
department_1.default.hasMany(position_1.default, {
    foreignKey: 'departamento_id',
    as: 'puestos'
});
//EMPLEADOS
employee_1.default.belongsTo(position_1.default, {
    foreignKey: 'puestoId',
    as: 'puesto'
});
employee_1.default.belongsTo(department_1.default, {
    foreignKey: 'departamentoId',
    as: 'departamento'
});
employee_1.default.belongsTo(status_1.default, {
    foreignKey: 'statusId',
    as: 'status'
});
employee_1.default.belongsToMany(funcion_1.default, {
    through: empleadosSkill_1.default,
    foreignKey: 'empleadoId',
    otherKey: 'funcionId',
    as: 'funciones'
});
funcion_1.default.belongsToMany(employee_1.default, {
    through: empleadosSkill_1.default,
    foreignKey: 'funcionId',
    otherKey: 'empleadoId',
    as: 'empleados'
});
//ESTRUCTURA
// Relaciones
//Departamento.hasMany(Puesto, { foreignKey: 'departamento_id', as: 'puestos' });
//Puesto.belongsTo(Departamento, { foreignKey: 'departamento_id', as: 'departamento' });
//Puesto.hasMany(Employee, { foreignKey: 'puestoId', as: 'empleados' });
//Employee.belongsTo(Puesto, { foreignKey: 'puestoId', as: 'puesto' });
