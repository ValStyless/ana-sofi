import React, { useState } from 'react';
import { useSectionImage } from "../hooks/useSectionImage"; 

// Importamos tus imágenes estáticas como "respaldo"
import allianceImgFallback from "../assets/alianza-albeh.webp"; 
import albehLogo from "../assets/logo-albeh.png"; 

export default function AlbehAllianceSection() {
  const [activeTab, setActiveTab] = useState(0);

  const allianceImage = useSectionImage("albeh_alliance", allianceImgFallback);

  // TEXTOS ACTUALIZADOS: Títulos más ejecutivos y visión enfocada en Ana Sofi
  const impactData = [
    {
      title: "Sinergia Estratégica",
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
      desc: "La vocación de Ana Sofi encontró en Albeh Global el ecosistema digital ideal. Juntos, fusionamos liderazgo social y desarrollo tecnológico para crear plataformas que conectan y generan un impacto real."
    },
    {
      title: "Motor Tecnológico",
      icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      desc: "Creemos que detrás de cada gran propósito debe existir una infraestructura sólida. Al dotar a Ana Sofi de herramientas de alto nivel, demostramos cómo la tecnología es el motor perfecto para hacer realidad cualquier meta."
    },
    {
      title: "Socio de Innovación",
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      desc: "Así como esta colaboración rompe fronteras, Albeh Global abre sus puertas para convertirse en tu socio tecnológico. Estamos listos para diseñar la innovación que lleve tu marca, proyecto o negocio al futuro."
    }
  ];

  return (
    <section id="albeh-alliance" className="relative bg-[#F4F0E8] py-20 md:py-28 overflow-hidden font-lato selection:bg-[#203565] selection:text-white">
      
      {/* Elementos decorativos animados */}
      <div aria-hidden="true" className="absolute top-0 right-0 w-1/3 h-full bg-[#E5CCB3]/20 skew-x-12 translate-x-20 pointer-events-none animate-pulse duration-[3000ms]" />
      <div aria-hidden="true" className="absolute bottom-10 left-10 w-32 h-32 bg-[#C5A28C]/10 rounded-full blur-3xl pointer-events-none animate-bounce duration-[4000ms]" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row-reverse items-center lg:items-start gap-16 lg:gap-20">
        
        {/* --- LADO DERECHO: IMAGEN Y BOTÓN --- */}
        <div className="w-full lg:w-1/2 flex flex-col gap-12">
          
          <div className="w-full relative group cursor-pointer">
            <div className="absolute inset-0 border border-[#C5A28C]/60 rounded-[2rem] transform translate-x-2 translate-y-2 group-hover:translate-x-5 group-hover:translate-y-5 transition-transform duration-[1000ms] ease-out z-0" />
            
            <div className="relative w-full h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(13,30,59,0.15)] z-10 bg-[#0D1E3B]">
              <img 
                src={allianceImage} 
                alt="Ana Sofi en alianza con Albeh Global" 
                className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-[1500ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
              />
            </div>
            
            {/* Tarjetita flotante de Albeh */}
            <div className="absolute bottom-10 -left-4 md:-left-8 bg-white p-5 rounded-2xl shadow-xl z-20 border border-[#E5CCB3]/50 flex items-center gap-4 transform group-hover:-translate-y-3 transition-transform duration-[1000ms] ease-out font-lato">
              <img src={albehLogo} alt="Albeh Global Logo" className="h-10 md:h-12 w-auto object-contain" />
              <div className="h-10 w-[1px] bg-[#203565]/20" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black tracking-[0.25em] text-[#0D1E3B] uppercase">Sinergia</span>
                <span className="text-sm font-black text-[#C5A28C] uppercase tracking-wider">Digital</span>
              </div>
            </div>
          </div>

          {/* Botón */}
          <div className="flex justify-center w-full pt-2">
            <a 
              href="https://albehge.com/" 
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 bg-[#0D1E3B] text-[#E5CCB3] px-8 py-4 rounded-full font-black text-xs md:text-sm tracking-[0.15em] uppercase overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_10px_20px_rgba(13,30,59,0.2)] font-lato"
            >
              <span className="absolute inset-0 w-full h-full bg-[#203565] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100" />
              <span className="relative z-10">Descubre Albeh Global</span>
              <svg className="relative z-10 w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* --- LADO IZQUIERDO: TEXTO Y TABS INTERACTIVOS --- */}
        <div className="w-full lg:w-1/2 relative z-10 font-lato lg:pt-4">
          
          <div className="flex items-center gap-3 mb-6">
            <span className="w-12 h-[2px] bg-[#C5A28C]" />
            <h4 className="text-[#C5A28C] tracking-[0.3em] text-xs font-black uppercase">
              Alianza Estratégica
            </h4>
          </div>

          <h2 className="text-[#0D1E3B] text-4xl md:text-5xl lg:text-6xl font-black mb-4 uppercase tracking-tighter leading-none">
            Albeh Global
          </h2>
          <h3 className="text-[#203565] text-lg md:text-xl font-bold mb-8 tracking-wide">
            Tecnología que amplifica grandes visiones.
          </h3>

          <p className="text-[#0D1E3B]/80 text-sm md:text-base leading-relaxed mb-10 font-medium text-justify">
            Las grandes iniciativas requieren herramientas a su altura. A través de una sinergia estratégica con <strong className="text-[#0D1E3B] font-black">Albeh Global</strong>, la visión de Ana Sofi encuentra la plataforma tecnológica ideal para expandir su mensaje. Esta colaboración demuestra cómo la innovación digital es el aliado perfecto para impulsar el impacto de cualquier marca, negocio o proyecto.
          </p>

          <div className="mb-12 bg-white rounded-3xl p-2 border border-[#E5CCB3] shadow-sm">
            <div className="flex flex-wrap sm:flex-nowrap gap-2 mb-4">
              {impactData.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`flex-1 py-3 px-4 rounded-2xl text-xs font-black uppercase tracking-wider transition-all duration-300 font-lato ${
                    activeTab === idx 
                    ? "bg-[#0D1E3B] text-[#E5CCB3] shadow-md" 
                    : "bg-transparent text-[#203565] hover:bg-[#F4F0E8]"
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            <div className="p-4 md:p-6 bg-[#F4F0E8]/50 rounded-2xl min-h-[140px] flex gap-5 items-start transition-all duration-500 ease-in-out">
              <div className="shrink-0 h-12 w-12 rounded-full bg-[#0D1E3B] text-[#C5A28C] flex items-center justify-center shadow-inner">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={impactData[activeTab].icon} />
                </svg>
              </div>
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h5 className="text-[#0D1E3B] font-black uppercase tracking-wide mb-2 font-lato">
                  {impactData[activeTab].title}
                </h5>
                <p className="text-[#203565]/80 text-sm leading-relaxed font-medium text-justify font-lato">
                  {impactData[activeTab].desc}
                </p>
              </div>
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}