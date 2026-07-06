import { useState, useCallback } from "react";
import * as galleryService from "../services/galleryService";

export function useGallery() {
  const [images, setImages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadImages = useCallback(async (section: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await galleryService.fetchImagesBySection(section);
      setImages(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const uploadImage = async (section: string, base64: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await galleryService.uploadNewImage(section, base64);
      // Al terminar de subir, recargamos la vista actual para renderizar el cambio de inmediato
      await loadImages(section);
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteImage = async (id: string, currentSection: string) => {
    setIsLoading(true);
    try {
      await galleryService.deleteImageById(id);
      await loadImages(currentSection);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return { images, isLoading, error, loadImages, uploadImage, deleteImage };
}