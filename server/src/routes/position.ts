import { Router } from "express";
import { deletePuesto, getPuesto, getPuestos, postPuesto } from "../controllers/position";
import validateToken from "./validate-token";

const router = Router();

router.get('/', getPuestos);
router.get('/:id', getPuesto);
router.post('/',validateToken, postPuesto);
router.delete('/:id', validateToken, deletePuesto);

export default router;
  