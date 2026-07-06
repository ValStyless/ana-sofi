import React from "react";
import { CausaType } from "./data";

interface CausaCardProps {
  causa: CausaType;
  index: number;
}

export default function CausaCard({ causa, index }: CausaCardProps) {
  return (
    <div 
      className={`fade-up relative group cursor-pointer ${causa.layout} transition-all duration-500 ease-out hover:z-50`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Contenedor Interno de la Tarjeta */}
      <div className="relative bg-[#0D1E3B]/60 backdrop-blur-xl border border-[#203565] p-6 md:p-8 transform transition-all duration-500 group-hover:-translate-y-4 group-hover:scale-[1.03] group-hover:bg-[#203565]/40 group-hover:border-[#C5A28C] group-hover:shadow-[0_20px_40px_-10px_rgba(197,162,140,0.2)]">
        
        {/* Esquinas angulares de enfoque en Hover */}
        <span className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-transparent group-hover:border-[#C5A28C] transition-colors duration-300" />
        <span className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-transparent group-hover:border-[#C5A28C] transition-colors duration-300" />

        {/* Línea de escaneo láser digital */}
        <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C5A28C] to-transparent opacity-0 group-hover:opacity-100 -translate-y-full group-hover:translate-y-[400px] transition-all duration-[1.5s] ease-linear pointer-events-none z-20 will-change-transform" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
          
          {/* Contenedor del Icono y animaciones de rotación */}
          <div className="shrink-0 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#203565] flex items-center justify-center text-[#E5CCB3] group-hover:border-[#C5A28C] group-hover:text-[#F4F0E8] transition-colors duration-500 relative">
              <div aria-hidden="true" className="absolute inset-[-4px] border border-[#203565] rounded-full border-t-transparent group-hover:border-[#C5A28C] group-hover:animate-[spin_2s_linear_infinite]" />
              <div className="transform group-hover:scale-110 transition-transform duration-500">
                {causa.icon}
              </div>
            </div>
            <div aria-hidden="true" className="w-px h-10 bg-[#203565] group-hover:bg-[#C5A28C] mt-2 transition-colors duration-500 hidden md:block" />
          </div>

          {/* Cuerpo de Información */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[8px] tracking-widest text-[#C5A28C] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-[#C5A28C] rounded-full animate-ping" />
              </span>
            </div>

            <h3 className="text-2xl md:text-3xl text-[#F4F0E8] font-lato uppercase tracking-tight mb-4 group-hover:text-[#C5A28C] transition-colors duration-300">
              {causa.title}
            </h3>
            
            <p className="text-[#E5CCB3]/80 text-sm md:text-base leading-relaxed text-justify">
              {causa.desc}
            </p>

            {/* Barra de progreso de carga HUD en la parte inferior */}
            <div aria-hidden="true" className="w-full h-1 bg-[#0D1E3B] mt-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 bottom-0 w-0 bg-[#C5A28C] group-hover:w-full transition-all duration-1000 ease-out" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}