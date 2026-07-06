import { Router } from "express";
import { miscController } from "../controllers/miscController";
import { verifyToken, isAdmin } from "../middlewares/authMiddleware";

const router = Router();

// --- RUTAS DE ENCUESTA ---
router.post("/survey", miscController.submitSurvey); // Público: Cualquiera puede votar en el Pop-up
router.get("/survey", verifyToken, isAdmin, miscController.getSurveyResults); // Privado: Admin ve métricas
router.get("/survey/counts", miscController.getSurveyCounts); // Público: conteos agregados por canal

// --- RUTAS DE GALERÍA ---
router.get("/gallery", miscController.getGallery); // Público: Visitantes ven las fotos
router.post("/gallery", verifyToken, isAdmin, miscController.uploadImage); // Privado: Admin sube foto
router.delete("/gallery/:id", verifyToken, isAdmin, miscController.deleteImage); // Privado: Admin borra foto
export default router;