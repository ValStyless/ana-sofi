import { Router } from "express";
import { adminController } from "../controllers/adminController";
import { adminMiddleware } from "../middlewares/adminMiddleware";
import path from 'path';

const router = Router();

// =========================================================
// RUTA BLINDADA: Cualquier petición aquí debe pasar por el nuevo adminMiddleware
// =========================================================
router.use(adminMiddleware);

// GET /api/admin/stats
router.get("/stats", adminController.getDashboardStats);

// GET /api/admin/users
router.get("/users", adminController.getUsers);

// PUT /api/admin/users/:id
router.put('/users/:id', adminController.updateUser);

// DELETE /api/admin/users/:id
router.delete('/users/:id', adminController.deleteUser);

// POST /api/admin/uploads
// POST /api/admin/uploads (accepta JSON { target, filename, dataBase64 })
router.post('/uploads', adminController.uploadMedia);

export default router;