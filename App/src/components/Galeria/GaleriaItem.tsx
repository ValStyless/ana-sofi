import React from "react";
import { GalleryItem } from "./data";

interface GaleriaItemProps {
  item: GalleryItem;
  activeSrc: string; // Recibe el Base64 o el fallback local
}

export default function GaleriaItem({ item, activeSrc }: GaleriaItemProps) {
  return (
    <figure 
      className={`relative overflow-hidden rounded-[1.8rem] md:rounded-[2.5rem] shadow-md hover:shadow-xl group bg-[#0D1E3B] cursor-pointer transition-all duration-500 ${item.className}`}
      style={{ animationDelay: item.delay }}
    >
      {/* Capa de color que unifica el tono de la fotografía al estilo Bento */}
      <div className="absolute inset-0 bg-[#0D1E3B]/10 group-hover:bg-transparent transition-colors duration-700 z-10 pointer-events-none" />
      
      {/* Borde interior brillante en hover */}
      <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 rounded-[1.8rem] md:rounded-[2.5rem] transition-colors duration-500 z-20 pointer-events-none" />

      <img 
        src={activeSrc} 
        alt="Actividad comunitaria Toluca" 
        className="w-full h-full object-cover transform scale-100 group-hover:scale-103 transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] grayscale-[10%] group-hover:grayscale-0" 
        loading="lazy" 
      />
    </figure>
  );
}