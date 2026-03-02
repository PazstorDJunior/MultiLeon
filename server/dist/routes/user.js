"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_1 = require("../controllers/user");
const validate_token_1 = __importDefault(require("./validate-token"));
const router = (0, express_1.Router)();
router.get('/', validate_token_1.default, user_1.getUsers);
router.get('/:id', validate_token_1.default, user_1.getUser);
router.post('/', validate_token_1.default, user_1.postUser);
router.post('/login', user_1.loginUser);
router.delete('/:id', validate_token_1.default, user_1.deleteUser);
router.put('/:id', validate_token_1.default, user_1.updateUser);
exports.default = router;
