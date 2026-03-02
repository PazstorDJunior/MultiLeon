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
exports.updateEstado = exports.postEstado = exports.deleteEstado = exports.getEstado = exports.getEstados = void 0;
const status_1 = __importDefault(require("../models/status"));
const getEstados = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listEstados = yield status_1.default.findAll();
    res.json(listEstados);
});
exports.getEstados = getEstados;
const getEstado = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const estado = yield status_1.default.findByPk(id);
    if (estado) {
        res.json(estado);
    }
    else {
        res.status(404).json({
            msg: `No existe un status con el id ${id}`
        });
    }
});
exports.getEstado = getEstado;
const deleteEstado = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const estado = yield status_1.default.findByPk(id);
    if (!estado) {
        res.status(404).json({
            msg: `No existe un status con el id ${id}`
        });
    }
    else {
        yield estado.destroy();
        res.json({
            msg: 'El status se elimino correctamente'
        });
    }
});
exports.deleteEstado = deleteEstado;
const postEstado = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        yield status_1.default.create(body);
        res.json({
            msg: 'El status fue agregado exitosamente'
        });
    }
    catch (error) {
        console.log(error);
        res.json({
            msg: 'Ocurrio un error.'
        });
    }
});
exports.postEstado = postEstado;
const updateEstado = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    const { id } = req.params;
    try {
        const estado = yield status_1.default.findByPk(id);
        if (estado) {
            yield estado.update(body);
            res.json({
                msg: 'El status fue actualizado con exito'
            });
        }
        else {
            res.status(404).json({
                msg: `No existe un status con el id ${id}`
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
exports.updateEstado = updateEstado;
