import	{ DataTypes } from 'sequelize';
import db from '../db/connection';

const PuestoFuncion = db.define('puestos_funcions', {
    puesto_id: {
        type: DataTypes.INTEGER
    },
    funcion_id: {
        type: DataTypes.INTEGER
    }
},{
    createdAt: false,
    updatedAt: false
});

export default PuestoFuncion;