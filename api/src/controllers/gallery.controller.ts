import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Gallery } from "../entities/Gallery";

export const uploadImage = async (req: Request, res: Response) => {
  try {
    const { section, imageBase64 } = req.body;

    // Validación básica de entrada
    if (!section || !imageBase64) {
      return res.status(400).json({ message: "La sección y la imagen son obligatorias." });
    }

    const galleryRepo = AppDataSource.getRepository(Gallery);
    const normalizedSection = section.toLowerCase().trim();
    
    // =========================================================
    // PROTOCOLO DE SLOTS FIJOS (REEMPLAZO OBLIGATORIO)
    // =========================================================
    const fixedSections = [
      'hero', 
      'sobre_mi', 
      'albeh_alliance',
      // Propuesta de Valor (3 slots)
      'propuesta_1', 
      'propuesta_2', 
      'propuesta_3', 
      // Mis Valores (6 slots fijos)
      'valor_1',
      'valor_2',
      'valor_3',
      'valor_4',
      'valor_5',
      'valor_6',
      // Galería de Actividades (6 slots fijos actualizados)
      'actividad_1',
      'actividad_2',
      'actividad_3',
      'actividad_4',
      'actividad_5',
      'actividad_6'
    ];

    // Si la sección coincide con un slot fijo, interceptamos para REEMPLAZAR
    if (fixedSections.includes(normalizedSection)) {
      const existingImage = await galleryRepo.findOne({ where: { section: normalizedSection } });

      if (existingImage) {
        // El slot ya está ocupado: actualizamos sus datos para no duplicar filas
        existingImage.imageBase64 = imageBase64;
        await galleryRepo.save(existingImage);
        return res.status(200).json({ message: "Slot de imagen actualizado con éxito", image: existingImage });
      }
    }

    // Si el slot está vacío, creamos el registro por primera vez
    const newImage = galleryRepo.create({
      section: normalizedSection,
      imageBase64
    });

    await galleryRepo.save(newImage);
    return res.status(201).json({ message: "Imagen guardada con éxito en el slot", image: newImage });

  } catch (error) {
    console.error("Error en uploadImage:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const getImagesBySection = async (req: Request, res: Response) => {
  try {
    const section = req.query.section as string;
    const galleryRepo = AppDataSource.getRepository(Gallery);

    if (!section) {
      // Si el frontend no especifica sección, mandamos todo
      const allImages = await galleryRepo.find({ order: { createdAt: "DESC" } });
      return res.status(200).json(allImages);
    }

    // Filtramos estrictamente por el slot solicitado en minúsculas
    const images = await galleryRepo.find({
      where: { section: section.toLowerCase().trim() },
      order: { createdAt: "DESC" }
    });

    return res.status(200).json(images);
  } catch (error) {
    console.error("Error en getImagesBySection:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const deleteImage = async (req: Request, res: Response) => {
  try {
    const idParam = req.params.id;
    const id = Array.isArray(idParam) ? idParam[0] : idParam;
    if (!id) return res.status(400).json({ message: 'Id de imagen requerido' });
    const galleryRepo = AppDataSource.getRepository(Gallery);

    const image = await galleryRepo.findOne({ where: { id } });
    if (!image) {
      return res.status(404).json({ message: "Imagen no encontrada" });
    }

    await galleryRepo.remove(image);
    return res.status(200).json({ message: "Imagen eliminada correctamente" });
  } catch (error) {
    console.error("Error en deleteImage:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};