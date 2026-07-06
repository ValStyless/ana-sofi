import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { SurveyResponse, SurveyChannel } from "../entities/SurveyResponse";
import { Gallery } from "../entities/Gallery";

export const miscController = {
    // ================= ENCUESTAS =================

    // 1. Registrar una respuesta del Pop-up (Público)
    submitSurvey: async (req: Request, res: Response): Promise<void> => {
        try {
            const { channel } = req.body;

            if (!Object.values(SurveyChannel).includes(channel)) {
                res.status(400).json({ message: "Opción de encuesta no válida." });
                return;
            }

            const surveyRepository = AppDataSource.getRepository(SurveyResponse);
            const newResponse = surveyRepository.create({ channel });
            await surveyRepository.save(newResponse);

            res.status(201).json({ message: "Respuesta de encuesta registrada." });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error al registrar la encuesta." });
        }
    },

    // 2. Ver resultados de la encuesta (Solo Admin)
    getSurveyResults: async (req: Request, res: Response): Promise<void> => {
        try {
            const surveyRepository = AppDataSource.getRepository(SurveyResponse);
            
            const results = await surveyRepository
                .createQueryBuilder("survey")
                .select("survey.channel", "channel")
                .addSelect("COUNT(survey.id)", "count")
                .groupBy("survey.channel")
                .getRawMany();

            res.status(200).json(results);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error al obtener resultados." });
        }
    },

    // Public: devolver conteos agregados por canal (uso en frontend público)
    getSurveyCounts: async (req: Request, res: Response): Promise<void> => {
        try {
            const surveyRepository = AppDataSource.getRepository(SurveyResponse);
            const allVotes = await surveyRepository.find();

            const counts = {
                facebook: allVotes.filter(v => v.channel === SurveyChannel.FACEBOOK).length,
                instagram: allVotes.filter(v => v.channel === SurveyChannel.INSTAGRAM).length,
                tiktok: allVotes.filter(v => v.channel === SurveyChannel.TIKTOK).length,
                propaganda: allVotes.filter(v => v.channel === SurveyChannel.PROPAGANDA).length
            };

            res.status(200).json({ counts });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error al obtener conteos de encuesta." });
        }
    },

    // ================= GALERÍA =================

    // 3. Obtener todas las imágenes (Público)
    getGallery: async (req: Request, res: Response): Promise<void> => {
        try {
            const galleryRepository = AppDataSource.getRepository(Gallery);
            const images = await galleryRepository.find({ order: { createdAt: "DESC" } });
            res.status(200).json(images);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error al cargar la galería." });
        }
    },

    // 4. Subir nueva imagen en Base64 (Solo Admin)
    uploadImage: async (req: Request, res: Response): Promise<void> => {
        try {
            const { imageBase64, section } = req.body;

            if (!imageBase64) {
                res.status(400).json({ message: "La imagen en Base64 es requerida." });
                return;
            }

            const galleryRepository = AppDataSource.getRepository(Gallery);

            // Normalizamos la sección si fue proporcionada, o usamos 'misc' por defecto
            const normalizedSection = section && typeof section === 'string'
                ? section.toLowerCase().trim()
                : 'misc';

            // CORREGIDO: Se removió por completo la referencia a description
            const newImage = galleryRepository.create({ 
                section: normalizedSection, 
                imageBase64 
            });
            await galleryRepository.save(newImage);

            res.status(201).json({ message: "Imagen subida a la galería con éxito.", image: newImage });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error al subir la imagen." });
        }
    },

    // 5. Eliminar imagen de la galería (Solo Admin)
    deleteImage: async (req: Request, res: Response): Promise<void> => {
        try {
            const id = req.params.id as string;
            const galleryRepository = AppDataSource.getRepository(Gallery);
            
            const image = await galleryRepository.findOne({ where: { id } });
            if (!image) {
                res.status(404).json({ message: "Imagen no encontrada." });
                return;
            }

            await galleryRepository.remove(image);
            res.status(200).json({ message: "Imagen eliminada correctamente." });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error al eliminar la imagen." });
        }
    }
};