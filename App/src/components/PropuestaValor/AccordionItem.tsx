import React from "react";

interface AccordionItemProps {
  pilar: any;
  isActive: boolean;
  onClick: () => void;
  icono: React.ReactNode;
}

function AccordionItem({ pilar, isActive, onClick, icono }: AccordionItemProps) {
  return (
    <div 
      onClick={onClick}
      className={`group border-b border-[#0D1E3B]/10 cursor-pointer transition-colors duration-500 last:border-0 ${isActive ? 'bg-[#F4F0E8]/40' : 'hover:bg-[#F4F0E8]/20'} -mx-6 px-6 py-3 md:-mx-10 md:px-10`}
    >
      <div className="flex items-center justify-between py-3">
        <div className="flex items-center gap-4">
          <span className={`text-xl md:text-2xl font-black transition-colors duration-500 ${isActive ? 'text-[#C5A28C]' : 'text-[#0D1E3B]/20 group-hover:text-[#0D1E3B]/40'}`}>
            {pilar.number}
          </span>
          <div>
            <span className={`block text-[9px] tracking-widest uppercase mb-1 transition-colors duration-500 ${isActive ? 'text-[#C5A28C]' : 'text-gray-400'}`}>
              {pilar.tag}
            </span>
            <h3 className={`font-black text-lg md:text-xl uppercase tracking-tight transition-colors duration-500 ${isActive ? 'text-[#0D1E3B]' : 'text-[#0D1E3B]/60 group-hover:text-[#0D1E3B]'}`}>
              {pilar.title}
            </h3>
          </div>
        </div>
        
        {/* Botón de estado +/- */}
        <div className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-500 shrink-0 ${isActive ? 'border-[#C5A28C] bg-[#C5A28C] text-white rotate-45' : 'border-[#0D1E3B]/20 text-[#0D1E3B]/40 group-hover:border-[#0D1E3B]/60 group-hover:text-[#0D1E3B]/60'}`}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </div>
      </div>

      {/* Contenedor colapsable animado mediante CSS Grid */}
      <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <div 
            className="pb-4 pt-2 flex flex-col md:flex-row gap-4 items-start transition-all duration-500 transform"
            style={{ 
              opacity: isActive ? 1 : 0,
              transform: isActive ? 'translateY(0)' : 'translateY(10px)'
            }}
          >
            <div aria-hidden className="w-10 h-10 bg-white border border-[#C5A28C]/30 shadow-sm flex items-center justify-center text-[#C5A28C] shrink-0 rounded-full">
              {icono}
            </div>
            <p className="text-[#0D1E3B]/70 text-xs md:text-sm leading-relaxed text-justify font-medium mt-1">
              {pilar.desc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export { AccordionItem };
export default AccordionItem;