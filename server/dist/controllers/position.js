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
exports.deletePuesto = exports.postPuesto = exports.getPuesto = exports.getPuestos = void 0;
const position_1 = __importDefault(require("../models/position"));
const getPuestos = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listPositions = yield position_1.default.findAll();
    res.json(listPositions);
});
exports.getPuestos = getPuestos;
const getPuesto = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const puesto = yield position_1.default.findByPk(id);
    if (puesto) {
        res.json(puesto);
    }
    else {
        res.status(404).json({
            msg: `No existe un puesto con el id ${id}`
        });
    }
});
exports.getPuesto = getPuesto;
const postPuesto = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        yield position_1.default.create(body);
        res.json({
            msg: 'El puesto fue agregado exitosamente'
        });
    }
    catch (error) {
        console.log(error);
        res.json({
            msg: 'Ocurrio un error.'
        });
    }
});
exports.postPuesto = postPuesto;
const deletePuesto = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const puesto = yield position_1.default.findByPk(id);
    if (!puesto) {
        res.status(404).json({
            msg: `No existe un puesto con el id ${id}`
        });
    }
    else {
        yield puesto.destroy();
        res.json({
            msg: 'El puesto se elimino correctamente'
        });
    }
});
exports.deletePuesto = deletePuesto;
