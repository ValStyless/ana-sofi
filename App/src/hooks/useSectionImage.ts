import { useState, useEffect } from "react";
import { buildApiUrl } from "../config/api";

export function useSectionImage(section: string, fallbackImage: string) {
  const [image, setImage] = useState<string>(fallbackImage);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const res = await fetch(buildApiUrl(`gallery?section=${section}`));
        
        if (res.ok) {
          const data = await res.json();
          
          if (Array.isArray(data) && data.length > 0 && data[0].imageBase64) {
            setImage(data[0].imageBase64);
          }
        }
      } catch (error) {
        // Error silencioso en producción
      }
    };

    fetchImage();
  }, [section]);

  return image;
}