"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const puestoFuncion_1 = require("../controllers/puestoFuncion");
const validate_token_1 = __importDefault(require("./validate-token"));
const router = (0, express_1.Router)();
router.get('/', puestoFuncion_1.getPuestosFuncion);
router.get('/:id', puestoFuncion_1.getPuestoFuncion);
router.delete('/:id', validate_token_1.default, puestoFuncion_1.deletePuestoFuncion);
router.post('/', validate_token_1.default, puestoFuncion_1.postPuestoFuncion);
router.put('/:id', validate_token_1.default, puestoFuncion_1.updatePuestoFuncion);
exports.default = router;
