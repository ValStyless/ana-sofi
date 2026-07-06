import { buildApiUrl } from "../config/api";

const API_URL = buildApiUrl("/gallery");

// Recupera los tokens guardados en tu sistema de inicio de sesión
const getAuthHeaders = () => {
  const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
  return {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  };
};

export const fetchImagesBySection = async (section: string) => {
  // Si section está vacío, le pide todo al backend para que el visor clasifique los slots.
  const url = section ? `${API_URL}?section=${section}` : API_URL;
  const response = await fetch(url);
  
  if (!response.ok) throw new Error("Error al obtener las imágenes de la base de datos");
  return response.json();
};

export const uploadNewImage = async (section: string, imageBase64: string) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeaders(),
    // Se removió la propiedad description para alinearse con el nuevo controlador
    body: JSON.stringify({ section, imageBase64 }),
  });
  
  if (!response.ok) throw new Error(`Error al subir la imagen en el slot: ${section}`);
  return response.json();
};

export const deleteImageById = async (id: string) => {
  const response = await fetch(`${API_URL}/${id}`, { 
    method: "DELETE",
    headers: getAuthHeaders() 
  });
  
  if (!response.ok) throw new Error("Error al eliminar la imagen");
  return response.json();
};