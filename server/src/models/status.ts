import	{ DataTypes } from 'sequelize';
import db from '../db/connection';

const Estado = db.define('estados', {
    name: {
        type: DataTypes.STRING
    }
},{
    createdAt: false,
    updatedAt: false
});

export default Estado;