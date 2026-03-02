"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const empleadoSkill_1 = require("../controllers/empleadoSkill");
const validate_token_1 = __importDefault(require("./validate-token"));
const router = (0, express_1.Router)();
router.get('/', empleadoSkill_1.getEmpleadosSkill);
router.get('/:id', empleadoSkill_1.getEmpleadoSkill);
router.delete('/:id', validate_token_1.default, empleadoSkill_1.deleteEmpleadosSkill);
router.post('/', validate_token_1.default, empleadoSkill_1.postEmpleadoSkill);
router.put('/:id', validate_token_1.default, empleadoSkill_1.updateEmpleadoSkill);
exports.default = router;
