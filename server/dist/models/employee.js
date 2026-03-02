"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const connection_1 = __importDefault(require("../db/connection"));
const Employee = connection_1.default.define('empleados', {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: sequelize_1.DataTypes.STRING
    },
    picture: {
        type: sequelize_1.DataTypes.BLOB('long')
    },
    departamentoId: {
        type: sequelize_1.DataTypes.INTEGER
    },
    statusId: {
        type: sequelize_1.DataTypes.INTEGER
    },
    puestoId: {
        type: sequelize_1.DataTypes.INTEGER
    }
}, {
    createdAt: false,
    updatedAt: false
});
exports.default = Employee;
