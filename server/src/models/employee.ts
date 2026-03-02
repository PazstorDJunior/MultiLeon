import	{ DataTypes } from 'sequelize';
import db from '../db/connection';

const Employee = db.define('empleados', {
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
    },
    name: {
        type: DataTypes.STRING
    },
    picture: {
        type: DataTypes.BLOB('long')
    },
    departamentoId: {
        type: DataTypes.INTEGER
    },
    statusId: {
        type: DataTypes.INTEGER
    },
    puestoId:{
        type: DataTypes.INTEGER
    }
},{
    createdAt: false,
    updatedAt: false
});

export default Employee;