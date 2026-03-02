import	{ DataTypes } from 'sequelize';
import db from '../db/connection';

const User = db.define('usuarios', {
    name: {
        type: DataTypes.STRING
    },
    password: {
        type: DataTypes.STRING
    },
    rol: {
        type: DataTypes.STRING,
        defaultValue: 'User'
    }
},{
    createdAt: false,
    updatedAt: false
});

export default User;