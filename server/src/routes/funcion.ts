import { Router } from "express";
import { deleteFunction, getFunction, getFunctions, postFunction, updateFunction } from "../controllers/funcion";
import validateToken from "./validate-token";

const router = Router();

router.get('/', getFunctions);
router.get('/:id', getFunction);
router.delete('/:id',validateToken, deleteFunction);
router.post('/', validateToken, postFunction);
router.put('/:id', validateToken, updateFunction);

export default router;