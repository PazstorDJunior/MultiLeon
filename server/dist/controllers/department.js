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
exports.updateDepartment = exports.postDepartment = exports.deleteDepartment = exports.getDepartment = exports.getDepartments = void 0;
const department_1 = __importDefault(require("../models/department"));
const getDepartments = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listDepartments = yield department_1.default.findAll();
    res.json(listDepartments);
});
exports.getDepartments = getDepartments;
const getDepartment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const departamento = yield department_1.default.findByPk(id);
    if (departamento) {
        res.json(departamento);
    }
    else {
        res.status(404).json({
            msg: `No existe un departamento con el id ${id}`
        });
    }
});
exports.getDepartment = getDepartment;
const deleteDepartment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const departamento = yield department_1.default.findByPk(id);
    if (!departamento) {
        res.status(404).json({
            msg: `No existe un departamento con el id ${id}`
        });
    }
    else {
        yield departamento.destroy();
        res.json({
            msg: 'El departamento se elimino correctamente'
        });
    }
});
exports.deleteDepartment = deleteDepartment;
const postDepartment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        yield department_1.default.create(body);
        res.json({
            msg: 'El departamento fue agregado exitosamente'
        });
    }
    catch (error) {
        console.log(error);
        res.json({
            msg: 'Ocurrio un error.'
        });
    }
});
exports.postDepartment = postDepartment;
const updateDepartment = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    const { id } = req.params;
    try {
        const departamento = yield department_1.default.findByPk(id);
        if (departamento) {
            yield departamento.update(body);
            res.json({
                msg: 'El departamento fue actualizado con exito'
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
exports.updateDepartment = updateDepartment;
