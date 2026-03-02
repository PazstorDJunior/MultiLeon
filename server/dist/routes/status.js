"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const status_1 = require("../controllers/status");
const validate_token_1 = __importDefault(require("./validate-token"));
const router = (0, express_1.Router)();
router.get('/', status_1.getEstados);
router.get('/:id', status_1.getEstado);
router.delete('/:id', validate_token_1.default, status_1.deleteEstado);
router.post('/', validate_token_1.default, status_1.postEstado);
router.put('/:id', validate_token_1.default, status_1.updateEstado);
exports.default = router;
