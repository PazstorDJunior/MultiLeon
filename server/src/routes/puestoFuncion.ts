import { Router } from "express";
import { deletePuestoFuncion, getPuestoFuncion, getPuestosFuncion, postPuestoFuncion, updatePuestoFuncion } from "../controllers/puestoFuncion";
import validateToken from "./validate-token";

const router = Router();

router.get('/', getPuestosFuncion);
router.get('/:id', getPuestoFuncion);
router.delete('/:id',validateToken, deletePuestoFuncion);
router.post('/',validateToken, postPuestoFuncion);
router.put('/:id',validateToken, updatePuestoFuncion);

export default router;