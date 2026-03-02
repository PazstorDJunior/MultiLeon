"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const employee_1 = require("../controllers/employee");
const validate_token_1 = __importDefault(require("./validate-token"));
const router = (0, express_1.Router)();
router.get('/', employee_1.getEmpleados);
router.get('/foto/:id', employee_1.getEmployeeImage);
router.get('/:id', employee_1.getEmployee);
router.post('/', validate_token_1.default, employee_1.upload.single('picture'), employee_1.postEmployee);
router.put('/:id', validate_token_1.default, employee_1.upload.single('picture'), employee_1.putEmployee);
router.delete('/:id', validate_token_1.default, employee_1.deleteEmployee);
exports.default = router;
