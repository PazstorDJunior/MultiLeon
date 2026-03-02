"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const funcion_1 = require("../controllers/funcion");
const validate_token_1 = __importDefault(require("./validate-token"));
const router = (0, express_1.Router)();
router.get('/', funcion_1.getFunctions);
router.get('/:id', funcion_1.getFunction);
router.delete('/:id', validate_token_1.default, funcion_1.deleteFunction);
router.post('/', validate_token_1.default, funcion_1.postFunction);
router.put('/:id', validate_token_1.default, funcion_1.updateFunction);
exports.default = router;
