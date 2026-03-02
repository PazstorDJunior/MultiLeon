import { Router } from "express";
import { deleteEstado, getEstado, getEstados, postEstado, updateEstado } from "../controllers/status";
import validateToken from "./validate-token";

const router = Router();

router.get('/', getEstados);
router.get('/:id', getEstado);
router.delete('/:id',validateToken, deleteEstado);
router.post('/',validateToken, postEstado);
router.put('/:id',validateToken, updateEstado);

export default router;