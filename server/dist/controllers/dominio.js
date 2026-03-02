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
exports.updateDominio = exports.postDominio = exports.deleteDominio = exports.getDominio = exports.getDominios = void 0;
const dominio_1 = __importDefault(require("../models/dominio"));
const getDominios = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listDominios = yield dominio_1.default.findAll();
    res.json(listDominios);
});
exports.getDominios = getDominios;
const getDominio = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const dominio = yield dominio_1.default.findByPk(id);
    if (dominio) {
        res.json(dominio);
    }
    else {
        res.status(404).json({
            msg: `No existe un dominio con el id ${id}`
        });
    }
});
exports.getDominio = getDominio;
const deleteDominio = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const dominio = yield dominio_1.default.findByPk(id);
    if (!dominio) {
        res.status(404).json({
            msg: `No existe un dominio con el id ${id}`
        });
    }
    else {
        yield dominio.destroy();
        res.json({
            msg: 'El dominio se elimino correctamente'
        });
    }
});
exports.deleteDominio = deleteDominio;
const postDominio = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    try {
        yield dominio_1.default.create(body);
        res.json({
            msg: 'El dominio fue agregado exitosamente'
        });
    }
    catch (error) {
        console.log(error);
        res.json({
            msg: 'Ocurrio un error.'
        });
    }
});
exports.postDominio = postDominio;
const updateDominio = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { body } = req;
    const { id } = req.params;
    try {
        const dominio = yield dominio_1.default.findByPk(id);
        if (dominio) {
            yield dominio.update(body);
            res.json({
                msg: 'El dominio fue actualizado con exito'
            });
        }
        else {
            res.status(404).json({
                msg: `No existe un dominio con el id ${id}`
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
exports.updateDominio = updateDominio;
