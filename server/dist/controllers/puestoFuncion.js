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
exports.updatePuestoFuncion = exports.postPuestoFuncion = exports.deletePuestoFuncion = exports.getPuestoFuncion = exports.getPuestosFuncion = void 0;
const puestoFuncion_1 = __importDefault(require("../models/puestoFuncion"));
const getPuestosFuncion = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listPF = yield puestoFuncion_1.default.findAll();
    res.json(listPF);
});
exports.getPuestosFuncion = getPuestosFuncion;
const getPuestoFuncion = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const puesto_funcion = yield puestoFuncion_1.default.findByPk(id);
    if (puesto_funcion) {
        res.json(puesto_funcion);
    }
    else {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        });
    }
});
exports.getPuestoFuncion = getPuestoFuncion;
const deletePuestoFuncion = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const puesto_funcion = yield puestoFuncion_1.default.findByPk(id);
    if (!puesto_funcion) {
        res.status(404).json({
            msg: `No existe una funcion con el id ${id}`
        });
    }
    else {
        yield puesto_funcion.destroy();
        res.json({
            msg: 'La función se elimino correctamente'
        });
    }
});
exports.deletePuestoFuncion = deletePuestoFuncion;
const postPuestoFuncion = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        yield puestoFuncion_1.default.create(body);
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
exports.postPuestoFuncion = postPuestoFuncion;
const updatePuestoFuncion = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    const { id } = req.params;
    try {
        const puesto_funcion = yield puestoFuncion_1.default.findByPk(id);
        if (puesto_funcion) {
            yield puesto_funcion.update(body);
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
exports.updatePuestoFuncion = updatePuestoFuncion;
