import React from "react";

// Recibimos las props necesarias
interface ImagePanelProps {
  activeIndex: number;
  imagenes: string[];
  iconos: React.ReactNode[];
  pilares: any[];
}

export default function ImagePanel({ activeIndex, imagenes, iconos, pilares }: ImagePanelProps) {
  return (
    <div className="w-full md:w-[45%] h-[350px] md:h-[500px] bg-[#0D1E3B] rounded-2xl shadow-[0_20px_50px_rgba(13,30,59,0.3)] p-5 relative z-20 md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2 overflow-hidden border border-[#203565]">
      <div className="absolute top-5 left-5 flex items-center gap-2 z-30">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A28C] animate-pulse" />
      </div>
      <div aria-hidden="true" className="absolute top-0 right-0 w-48 h-48 bg-[#C5A28C] blur-[80px] opacity-20 pointer-events-none" />

      {/* Contenedor de Carrusel/Transición */}
      <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#203565]/20 border border-[#203565]">
        {pilares.map((pilar, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div 
              key={idx}
              className={`absolute inset-0 p-5 md:p-6 flex items-center justify-center transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 z-0'}`}
            >
              <img 
                src={imagenes[idx]} 
                alt={pilar.title} 
                className="w-full h-full object-cover rounded-lg shadow-2xl border border-[#C5A28C]/20"
              />
              <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#203565] opacity-30 transform scale-[6] pointer-events-none -z-10">
                {iconos[pilar.iconIndex]}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// También exportar nombradamente para compatibilidad con importaciones específicas
export { ImagePanel };