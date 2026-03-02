import { Router } from "express";
import { deleteEmployee, getEmpleados, getEmployee, getEmployeeImage, postEmployee, putEmployee, upload } from "../controllers/employee";
import validateToken from "./validate-token";

const router = Router();

router.get('/', getEmpleados);
router.get('/foto/:id', getEmployeeImage);
router.get('/:id', getEmployee);
router.post('/', validateToken, upload.single('picture'), postEmployee);
router.put('/:id', validateToken, upload.single('picture'), putEmployee);
router.delete('/:id', validateToken, deleteEmployee);

export default router;
  