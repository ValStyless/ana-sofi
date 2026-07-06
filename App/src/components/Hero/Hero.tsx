import React from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { useSectionImage } from "../../hooks/useSectionImage"; 
import Panel from "../ui/Panel";
import MediaCard from "../ui/MediaCard";
import HeroContent from "./HeroContent";

// Imagen de respaldo
import anaSobreMiFallback from "../../assets/ana-sobre_mi.webp";

export default function Hero() {
  const ref = useScrollReveal<HTMLElement>();
  
  const heroImage = useSectionImage("hero", anaSobreMiFallback);

  return (
    <section id="inicio" ref={ref} className="relative pt-24 md:pt-32 pb-20 md:pb-28 bg-white overflow-hidden">
      {/* Fondo Texturizado */}
      <div aria-hidden="true" className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#0D1E3B_1px,transparent_1px),linear-gradient(to_bottom,#0D1E3B_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-10">
        <Panel>
          {/* Esquinas Decorativas */}
          <div aria-hidden="true">
            <span className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-[#C5A28C]" />
            <span className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-[#C5A28C]" />
            <span className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-[#C5A28C]" />
            <span className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-[#C5A28C]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
            
            {/* PANEL IZQUIERDO: Contenido y Botones */}
            <HeroContent />

            {/* PANEL DERECHO: Tarjeta Multimedia */}
            <div className="lg:col-span-6 fade-up flex justify-center lg:justify-end" style={{ transitionDelay: "180ms" }}>
              {/* Pasamos la imagen que nos resolvió el Hook */}
              <MediaCard src={heroImage} alt="Fotografía de Ana Sofia Ramírez" />
            </div>
            
          </div>
        </Panel>
      </div>
    </section>
  );
}