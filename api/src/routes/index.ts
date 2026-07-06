import { Router } from "express";
import { forumController } from "../controllers/forumController";

const router = Router();

// --- RUTAS DEL FORO ---
router.get("/api/forum/threads", forumController.getThreads);             // Ver todos los hilos
router.post("/api/forum/threads", forumController.createThread);          // Crear un hilo
router.get("/api/forum/threads/:id", forumController.getThreadById);      // Abrir un hilo específico
router.post("/api/forum/threads/:id/posts", forumController.createPost);  // Comentar en un hilo


export default router;