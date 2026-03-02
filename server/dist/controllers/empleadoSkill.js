"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateEmpleadoSkill = exports.postEmpleadoSkill = exports.deleteEmpleadosSkill = exports.getEmpleadoSkill = exports.getEmpleadosSkill = void 0;
const empleadosSkill_1 = __importDefault(require("../models/empleadosSkill"));
const getEmpleadosSkill = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listESkill = yield empleadosSkill_1.default.findAll();
    res.json(listESkill);
});
exports.getEmpleadosSkill = getEmpleadosSkill;
const getEmpleadoSkill = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const empleado_skill = yield empleadosSkill_1.default.findByPk(id);
    if (empleado_skill) {
        res.json(empleado_skill);
    }
    else {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        });
    }
});
exports.getEmpleadoSkill = getEmpleadoSkill;
const deleteEmpleadosSkill = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const empleado_skill = yield empleadosSkill_1.default.findByPk(id);
    if (!empleado_skill) {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        });
    }
    else {
        yield empleado_skill.destroy();
        res.json({
            msg: 'La función se elimino correctamente'
        });
    }
});
exports.deleteEmpleadosSkill = deleteEmpleadosSkill;
const postEmpleadoSkill = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        yield empleadosSkill_1.default.create(body);
        res.json({
            msg: 'La función fue agregada exitosamente'
        });
    }
    catch (error) {
        console.log(error);
        res.json({
            msg: 'Ocurrio un error.'
        });
    }
});
exports.postEmpleadoSkill = postEmpleadoSkill;
const updateEmpleadoSkill = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    const { id } = req.params;
    try {
        const empleado_skill = yield empleadosSkill_1.default.findByPk(id);
        if (empleado_skill) {
            yield empleado_skill.update(body);
            res.json({
                msg: 'La función fu actualizada con exito'
            });
        }
        else {
            res.status(404).json({
                msg: `No existe una funcion con el id ${id}`
            });
        }
    }
    catch (error) {
        console.log(error);
        res.json({
            msg: 'Ocurrio un error.'
        });
    }
});
exports.updateEmpleadoSkill = updateEmpleadoSkill;
