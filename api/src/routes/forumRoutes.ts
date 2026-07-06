import { Router } from "express";
import { forumController } from "../controllers/forumController";
import { verifyToken } from "../middlewares/authMiddleware";

const router = Router();

// --- Rutas para los Temas (Hilos) ---
// Compat: devolver lista en la raíz para clientes que consultan `/api/forum`
router.get("/", forumController.getThreads);
// Coincide con el Frontend: GET /api/forum/threads
router.get("/threads", forumController.getThreads);

// Coincide con el Frontend: POST /api/forum/threads
router.post("/threads", forumController.createThread);

// Coincide con el Frontend: GET /api/forum/threads/:id
router.get("/threads/:id", forumController.getThreadById);
// Coincide con el Frontend: PUT /api/forum/threads/:id
router.put("/threads/:id", verifyToken, forumController.updateThread);

// Coincide con el Frontend: DELETE /api/forum/threads/:id
router.delete("/threads/:id", verifyToken, forumController.deleteThread);

// --- Rutas para los Comentarios (Posts) ---
// Coincide con el Frontend: POST /api/forum/threads/:id/posts
router.post("/threads/:id/posts", forumController.createPost);

// Coincide con el Frontend: PUT /api/forum/posts/:id
router.put("/posts/:id", forumController.updatePost);

// Coincide con el Frontend: DELETE /api/forum/posts/:id
router.delete("/posts/:id", forumController.deletePost);

export default router;