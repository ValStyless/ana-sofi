import { Request, Response } from "express";
import { AppDataSource } from "../data-source"; // O donde tengas tu conexión a la BD
import { SurveyResponse, SurveyChannel } from "../entities/SurveyResponse";

export const surveyController = {
    registerVote: async (req: Request, res: Response) => {
        try {
            const { channel } = req.body;
            
            if (!channel) {
                return res.status(400).json({ message: "Falta enviar el canal." });
            }

            const surveyRepository = AppDataSource.getRepository(SurveyResponse);
            
            // Creamos el nuevo registro
            const newVote = surveyRepository.create({ 
                channel: channel as SurveyChannel 
            });
            
            // Lo guardamos en la base de datos
            await surveyRepository.save(newVote);

            return res.status(200).json({ message: "¡Voto registrado con éxito!" });
        } catch (error) {
            console.error("Error al guardar la encuesta:", error);
            return res.status(500).json({ message: "Error interno del servidor." });
        }
    }
};