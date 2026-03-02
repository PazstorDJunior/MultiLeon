import { Router } from "express";
import { deleteUser, getUser, getUsers, postUser, updateUser, loginUser } from "../controllers/user";
import validateToken from "./validate-token";

const router = Router();

router.get('/', validateToken, getUsers);
router.get('/:id', validateToken, getUser);
router.post('/',validateToken, postUser);
router.post('/login', loginUser);
router.delete('/:id',validateToken, deleteUser);
router.put('/:id',validateToken, updateUser);

export default router;  