import	{ DataTypes } from 'sequelize';
import db from '../db/connection';

const Puesto = db.define('puestos', {
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
    },
    name: {
        type: DataTypes.STRING
    },
    departamento_id: {
        type: DataTypes.INTEGER
    },
    personal_requerido:{
        type: DataTypes.INTEGER
    }
},{
    createdAt: false,
    updatedAt: false
});


export default Puesto;