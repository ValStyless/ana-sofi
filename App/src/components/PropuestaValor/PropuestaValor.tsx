import { useState } from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { useSectionImage } from "../../hooks/useSectionImage"; 
import ImagePanel from "./ImagePanel";
import AccordionItem from "./AccordionItem";
import { IMAGENES_RAYAS, ICONS_PILARES, PILARES_DATA } from "./data";

export default function PropuestaValor() {
  const ref = useScrollReveal<HTMLElement>();
  const [activeIndex, setActiveIndex] = useState(0);

  // LÓGICA DINÁMICA: Pedimos las 3 imágenes por separado
  const img1 = useSectionImage("propuesta_1", IMAGENES_RAYAS[0]); // Propósito
  const img2 = useSectionImage("propuesta_2", IMAGENES_RAYAS[1]); // Misión
  const img3 = useSectionImage("propuesta_3", IMAGENES_RAYAS[2]); // Visión

  // ¡ESTA ES LA LÍNEA QUE FALTABA! Agrupamos las imágenes
  const dynamicImages = [img1, img2, img3];

  return (
    <section 
      id="propuesta-valor" 
      ref={ref} 
      className="relative py-20 md:py-24 bg-[#FAFAFA] overflow-hidden min-h-screen font-lato selection:bg-[#C5A28C] selection:text-[#0D1E3B] flex items-center justify-center"
    >
      {/* Malla e Inyecciones CSS de Fondo */}
      <style>{`
        .bg-light-grid {
          background-image: linear-gradient(rgba(13, 30, 59, 0.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(13, 30, 59, 0.04) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>
      <div aria-hidden="true" className="absolute inset-0 bg-light-grid pointer-events-none z-0" />

      {/* Marcas HUD de Calibración */}
      <div aria-hidden="true" className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-[#0D1E3B]/10 z-0" />
      <div aria-hidden="true" className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-[#0D1E3B]/10 z-0" />

      <div className="max-w-5xl w-full mx-auto px-6 relative z-10 fade-up">
        <div className="relative flex flex-col-reverse md:flex-row items-center gap-8 md:gap-0">
          
          {/* =========================================
              PANEL IZQUIERDO: Visor Dinámico de Imágenes
              ========================================= */}
          <ImagePanel 
            activeIndex={activeIndex} 
            imagenes={dynamicImages} // <-- Pasamos el arreglo que creamos arriba
            iconos={ICONS_PILARES} 
            pilares={PILARES_DATA} 
          />

          {/* =========================================
              PANEL DERECHO: Acordeón Interactivo
              ========================================= */}
          <div className="w-full md:w-[65%] ml-auto bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#0D1E3B]/10 p-6 md:p-10 md:pl-[35%] lg:pl-40 relative z-10">
            <div className="mb-8 border-b border-[#0D1E3B]/10 pb-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0D1E3B] uppercase tracking-tighter leading-tight">
                Compromiso <br/>
                <span className="text-[#C5A28C]">& Estrategia</span>
              </h2>
            </div>

            {/* Render de Módulos */}
            <div className="flex flex-col">
              {PILARES_DATA.map((pilar, idx) => (
                <AccordionItem 
                  key={idx}
                  pilar={pilar}
                  isActive={activeIndex === idx}
                  onClick={() => setActiveIndex(idx)}
                  icono={ICONS_PILARES[pilar.iconIndex]}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}