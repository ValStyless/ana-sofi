import { Router } from "express";
import { uploadImage, getImagesBySection, deleteImage } from "../controllers/gallery.controller";

const router = Router();

// Rutas Públicas (Ver fotos en la landing page)
router.get("/", getImagesBySection);

// Rutas Privadas (Administrador maneja el backend)
router.post("/", uploadImage);

// Eliminar imagen por ID único
router.delete("/:id", deleteImage);

export default router;