import React from "react";
import { PROFILE_SECTIONS } from "./data";

interface ContentViewerProps {
  activeTab: number;
  setActiveTab: (index: number) => void;
}

export default function ContentViewer({ activeTab, setActiveTab }: ContentViewerProps) {
  const current = PROFILE_SECTIONS[activeTab];

  return (
    <div className="lg:col-span-5 flex flex-col gap-8 relative font-lato z-10">
      
      <style>{`
        @keyframes textUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes borderDraw {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
        .anim-delay-1 { animation: textUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .anim-delay-2 { animation: textUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards; opacity: 0; }
        .anim-delay-3 { animation: textUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards; opacity: 0; }
        .anim-draw { animation: borderDraw 0.6s ease-out forwards; transform-origin: left; }
      `}</style>
      
      {/* PANEL PRINCIPAL: Cristal esmerilado cálido con texto oscuro de alta legibilidad */}
      <div className="relative bg-[#E5CCB3]/30 backdrop-blur-xl border border-[#C5A28C]/40 rounded-3xl p-8 md:p-10 shadow-[0_30px_60px_-15px_rgba(197,162,140,0.3)] flex flex-col justify-center overflow-hidden min-h-[320px]">
        
        <div key={`laser-${activeTab}`} className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C5A28C] to-transparent anim-draw" />

        <div key={activeTab} className="relative space-y-4">
          
          <div className="flex items-center gap-2.5 anim-delay-1">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A28C] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C5A28C]"></span>
            </span>
            <span className="text-[#C5A28C] text-[10px] font-black tracking-[0.25em] uppercase">
              {current.tag}
            </span>
          </div>
          
          {/* Títulos mutados a tu azul oscuro corporativo */}
          <h2 className="text-[#0D1E3B] text-3xl font-black uppercase tracking-tight mt-2 leading-none anim-delay-2">
            {current.title}
          </h2>
          
          <h4 className="text-[#203565] text-xs font-bold uppercase tracking-widest mt-1 anim-delay-2">
            {current.subtitle}
          </h4>
          
          <div className="w-16 h-[1px] bg-[#C5A28C]/50 mt-4" />
          
          <p className="text-[#0D1E3B] text-sm md:text-base leading-relaxed border-l border-[#C5A28C] pl-5 text-justify font-medium anim-delay-3">
            {current.content}
          </p>
        </div>

        <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-[#C5A28C]/40 pointer-events-none" />
      </div>

      {/* BOTONES SELECTORES EN REVERSO DE CONTRASTE */}
      <div className="grid grid-cols-2 gap-3">
        {PROFILE_SECTIONS.map((section, idx) => (
          <button
            key={section.id}
            onClick={() => setActiveTab(idx)}
            className={`group relative py-4 px-3 rounded-xl font-black text-[10px] tracking-[0.2em] uppercase transition-all duration-300 border overflow-hidden ${
              activeTab === idx 
                ? "bg-[#0D1E3B] text-[#F4F0E8] border-[#0D1E3B] shadow-lg shadow-[#0D1E3B]/10 scale-[1.01]" 
                : "bg-[#E5CCB3]/20 backdrop-blur-md text-[#0D1E3B]/70 border-[#C5A28C]/30 hover:border-[#0D1E3B] hover:text-[#0D1E3B]"
            }`}
          >
            <span className="truncate block relative z-10">{section.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}