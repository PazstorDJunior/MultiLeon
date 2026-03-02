import	{ DataTypes } from 'sequelize';
import db from '../db/connection';

const Departamento = db.define('departamentos', {
    name: {
        type: DataTypes.STRING
    }
},{
    createdAt: false,
    updatedAt: false
});

export default Departamento;