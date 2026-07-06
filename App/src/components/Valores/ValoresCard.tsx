import React from "react";
import { ValorType } from "./data";

interface ValorCardProps {
  item: ValorType;
  index: number;
  dynamicImg: string; // <--- Declaramos la nueva propiedad tipada
}

export default function ValorCard({ item, index, dynamicImg }: ValorCardProps) {
  return (
    <div
      className="fade-up relative w-full h-[400px] group cursor-pointer"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* === NÚCLEO OCULTO === */}
      <div className="absolute inset-2 bg-[#0D1E3B] rounded-xl shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 z-0">
        <span className="text-[#203565] text-8xl font-black tracking-tighter">
          {item.label}
        </span>
      </div>

      {/* === PIEZA SUPERIOR (Imagen) === */}
      <div className="absolute top-0 left-0 w-full h-[260px] bg-[#C5A28C] z-10 transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-6 group-hover:-translate-x-3 [clip-path:polygon(0_0,100%_0,100%_180px,0_100%)] drop-shadow-xl">
        <div className="absolute inset-0 bg-[#203565] [clip-path:polygon(0_0,100%_0,100%_175px,0_255px)]">
          <img 
            src={dynamicImg} // <--- Ahora lee la imagen dinámica (Base64 u original)
            alt={item.title}
            className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-700 ease-out" 
          />
        </div>
      </div>

      {/* === PIEZA INFERIOR (Texto) === */}
      <div className="absolute bottom-0 right-0 w-full h-[220px] bg-white z-10 transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-6 group-hover:translate-x-3 [clip-path:polygon(0_80px,100%_0,100%_100%,0_100%)] drop-shadow-2xl flex flex-col justify-end p-6 md:p-8 border-b-4 border-r-4 border-[#0D1E3B]">
        
        <div aria-hidden="true" className="absolute top-10 right-6 flex gap-1 transform -rotate-[16deg]">
          <span className="w-6 h-1.5 bg-[#E5CCB3]" />
          <span className="w-2 h-1.5 bg-[#C5A28C]" />
        </div>

        <div>
          <h3 className="text-2xl md:text-3xl font-black text-[#0D1E3B] uppercase leading-none group-hover:text-[#C5A28C] transition-colors duration-300">
            {item.title}
          </h3>
        </div>
      </div>
    </div>
  );
}