"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const connection_1 = __importDefault(require("../db/connection"));
const EmpleadoSkill = connection_1.default.define('empleados_skills', {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    funcionId: {
        type: sequelize_1.DataTypes.INTEGER
    },
    dominio: {
        type: sequelize_1.DataTypes.INTEGER
    },
    empleadoId: {
        type: sequelize_1.DataTypes.INTEGER
    }
}, {
    createdAt: false,
    updatedAt: false
});
exports.default = EmpleadoSkill;
