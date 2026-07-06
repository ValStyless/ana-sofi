import { Router } from "express";
import { proposalController } from "../controllers/proposalController";
import { verifyToken, isAdmin } from "../middlewares/authMiddleware";

const router = Router();

// Ruta PÚBLICA: Cualquier ciudadano puede enviar una propuesta (Nivel 1 y 2)
router.post("/", proposalController.create);

// Rutas PRIVADAS: Solo el Administrador puede verlas y editarlas (Nivel 3)
router.get("/", verifyToken, isAdmin, proposalController.getAll);
router.patch("/:id/status", verifyToken, isAdmin, proposalController.updateStatus);
router.delete("/:id", verifyToken, isAdmin, proposalController.delete);

export default router;