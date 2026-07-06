import act1 from "../../assets/actividad_1.webp";
import act2 from "../../assets/actividad_2.webp";
import act3 from "../../assets/actividad_3.webp";
import anaSobreMi from "../../assets/ana-sobre_mi.webp";

export interface GalleryItem {
  id: number;
  fallbackSrc: string;
  className: string;
  delay: string;
  slotId: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  // 1. Imagen Destacada Superior Izquierda: Ocupa 2 columnas y 2 filas (Cuadrado Grande)
  { id: 1, fallbackSrc: act2, delay: "0ms", className: "col-span-2 row-span-2", slotId: "actividad_1" }, 
  
  // 2. Imagen Vertical: Ocupa 1 columna y 2 filas (Rectángulo Alto al centro)
  { id: 2, fallbackSrc: anaSobreMi, delay: "100ms", className: "col-span-1 row-span-2", slotId: "actividad_2" }, 
  
  // 3. Imagen Cuadrada Pequeña Superior Derecha
  { id: 3, fallbackSrc: act1, delay: "200ms", className: "col-span-1 row-span-1", slotId: "actividad_3" }, 
  
  // 4. Imagen Cuadrada Pequeña Inferior Derecha (Debajo de la anterior)
  { id: 4, fallbackSrc: act3, delay: "300ms", className: "col-span-1 row-span-1", slotId: "actividad_4" }, 
  
  // 5. Imagen Cuadrada Inferior Izquierda: ¡Ocupa 2 columnas y 2 filas! (Cuadrado Grande)
  { id: 5, fallbackSrc: act1, delay: "400ms", className: "col-span-2 row-span-2", slotId: "actividad_5" },
  
  // 6. Imagen Cuadrada Inferior Derecha: ¡Ocupa 2 columnas y 2 filas! (Cuadrado Grande)
  { id: 6, fallbackSrc: act3, delay: "500ms", className: "col-span-2 row-span-2", slotId: "actividad_6" }
];