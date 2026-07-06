import { Router } from "express";
import { userController } from "../controllers/userController";
import { verifyToken } from "../middlewares/authMiddleware";

const router = Router();

// Rutas protegidas para operaciones sobre el propio usuario
router.put('/:id', verifyToken, userController.updateSelf);
router.delete('/:id', verifyToken, userController.deleteSelf);

export default router;
