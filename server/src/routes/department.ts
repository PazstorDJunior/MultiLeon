import { Router } from "express";
import { deleteDepartment, getDepartment, getDepartments, postDepartment, updateDepartment } from "../controllers/department";
import validateToken from "./validate-token";

const router = Router();

router.get('/', getDepartments);
router.get('/:id', getDepartment);
router.delete('/:id',validateToken, deleteDepartment);
router.post('/',validateToken, postDepartment);
router.put('/:id',validateToken, updateDepartment);

export default router;