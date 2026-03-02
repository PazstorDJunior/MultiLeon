"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const estructura_1 = require("../controllers/estructura");
const router = (0, express_1.Router)();
router.get('/', estructura_1.getEstructuraResumen);
exports.default = router;
