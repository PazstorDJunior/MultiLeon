import Funcion from '../models/funcion';
import Puesto from '../models/position';
import Departamento from '../models/department';
import PuestoFuncion from '../models/puestoFuncion';
import Employee from './employee';
import EmpleadoSkill from './empleadosSkill';
import Estado from './status';

// Función ↔ Puesto (muchos a muchos)
Funcion.belongsToMany(Puesto, {
  through: PuestoFuncion,
  foreignKey: 'funcion_id',
  otherKey: 'puesto_id',
  as: 'puestos'
});

Puesto.belongsToMany(Funcion, {
  through: PuestoFuncion,
  foreignKey: 'puesto_id',
  otherKey: 'funcion_id',
  as: 'funciones'
});

// Puesto → Departamento (muchos a uno)
Puesto.belongsTo(Departamento, {
  foreignKey: 'departamento_id',
  as: 'departamento'
});

Departamento.hasMany(Puesto, {
  foreignKey: 'departamento_id',
  as: 'puestos'
});


//EMPLEADOS
Employee.belongsTo(Puesto, {
  foreignKey: 'puestoId',
  as: 'puesto'
});

Employee.belongsTo(Departamento, {
  foreignKey: 'departamentoId',
  as: 'departamento'
});

Employee.belongsTo(Estado, {
  foreignKey: 'statusId',
  as: 'status'
});

Employee.belongsToMany(Funcion, {
  through: EmpleadoSkill,
  foreignKey: 'empleadoId',
  otherKey: 'funcionId',
  as: 'funciones'
});

Funcion.belongsToMany(Employee, {
  through: EmpleadoSkill,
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
