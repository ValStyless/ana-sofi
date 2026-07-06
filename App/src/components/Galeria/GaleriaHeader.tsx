import React from "react";

export default function GaleriaHeader() {
  return (
    <div className="flex flex-col items-center text-center mb-10 md:mb-16 z-20 fade-up relative px-4 font-lato">
      
      <div className="flex items-center gap-3 mb-5">
        <span className="w-8 h-[2px] bg-[#C5A28C]" />
        <h4 className="text-[#C5A28C] tracking-[0.25em] text-[10px] md:text-xs font-black uppercase">
          Galería de Impacto
        </h4>
        <span className="w-8 h-[2px] bg-[#C5A28C]" />
      </div>

      <h2 className="font-black text-[#0D1E3B] leading-none tracking-tighter text-4xl sm:text-5xl md:text-6xl uppercase">
        Actividades
      </h2>
      
      <p className="mt-5 text-[#203565]/80 font-medium text-sm md:text-base lg:text-lg max-w-lg leading-relaxed">
        Momentos clave de nuestro compromiso, sumando esfuerzos y trabajo cercano con la comunidad de Toluca.
      </p>

    </div>
  );
}