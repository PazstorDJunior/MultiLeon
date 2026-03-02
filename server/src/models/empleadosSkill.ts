import	{ DataTypes } from 'sequelize';
import db from '../db/connection';

const EmpleadoSkill = db.define('empleados_skills', {
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
    },
    funcionId: {
        type: DataTypes.INTEGER
    },
    dominio: {
        type: DataTypes.INTEGER
    },
    empleadoId: {
        type: DataTypes.INTEGER
    }
},{
    createdAt: false,
    updatedAt: false
});

export default EmpleadoSkill;