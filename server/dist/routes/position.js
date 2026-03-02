"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const position_1 = require("../controllers/position");
const validate_token_1 = __importDefault(require("./validate-token"));
const router = (0, express_1.Router)();
router.get('/', position_1.getPuestos);
router.get('/:id', position_1.getPuesto);
router.post('/', validate_token_1.default, position_1.postPuesto);
router.delete('/:id', validate_token_1.default, position_1.deletePuesto);
exports.default = router;
