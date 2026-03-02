import	{ DataTypes } from 'sequelize';
import db from '../db/connection';

const Funcion = db.define('funciones', {
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
    },
    name: {
        type: DataTypes.STRING
    }
},{
    createdAt: false,
    updatedAt: false
});

export default Funcion;