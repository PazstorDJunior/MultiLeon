import { Router } from "express";
import { deleteEmpleadosSkill, getEmpleadoSkill, getEmpleadosSkill, postEmpleadoSkill, updateEmpleadoSkill } from "../controllers/empleadoSkill";
import validateToken from "./validate-token";

const router = Router();

router.get('/', getEmpleadosSkill);
router.get('/:id', getEmpleadoSkill);
router.delete('/:id', validateToken, deleteEmpleadosSkill);
router.post('/',validateToken, postEmpleadoSkill);
router.put('/:id',validateToken, updateEmpleadoSkill);

export default router;