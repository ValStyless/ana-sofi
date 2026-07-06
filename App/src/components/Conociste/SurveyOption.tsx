import React from "react";
import { SurveyOptionType } from "./data";

interface SurveyOptionProps {
  option: SurveyOptionType;
  answered: boolean;
  onClick: (channelId: string) => void;
}

export default function SurveyOption({ option, answered, onClick }: SurveyOptionProps) {
  return (
    <button
      onClick={() => onClick(option.id)}
      disabled={answered}
      className={`group flex flex-col items-center outline-none transition-all duration-300
        ${answered 
          ? "opacity-40 cursor-not-allowed scale-95" 
          : "hover:-translate-y-2 cursor-pointer"
        }`}
    >
      {/* Contenedor circular del icono */}
      <div className={`relative w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center transition-all duration-500 shadow-sm
        ${answered 
          ? "bg-[#F4F0E8] border-2 border-[#E5CCB3] text-[#203565]" 
          : "bg-white border-2 border-[#203565]/20 text-[#203565] group-hover:bg-[#0D1E3B] group-hover:border-[#0D1E3B] group-hover:text-[#F4F0E8] group-hover:shadow-[0_15px_30px_rgba(13,30,59,0.2)]"
        }`}
      >
        {/* Anillo de enfoque HUD */}
        {!answered && (
          <div aria-hidden="true" className="absolute inset-[-6px] rounded-full border border-[#C5A28C] opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 pointer-events-none" />
        )}
        
        <div className="transform transition-transform duration-300 group-hover:scale-110">
          {option.icon}
        </div>
      </div>

      {/* Etiqueta textual del canal */}
      <span className={`mt-5 text-xs md:text-sm font-lato tracking-widest uppercase transition-colors duration-300
        ${answered ? "text-[#203565]/60" : "text-[#0D1E3B] group-hover:text-[#C5A28C]"}
      `}>
        {option.label}
      </span>
    </button>
  );
}