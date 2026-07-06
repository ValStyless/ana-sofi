import React, { useState } from "react";
import { ZONAS_TOLUCA } from "./data";

export default function ZoneSelector() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState("");

  return (
    <div className="relative">
      <label className="block text-[#203565] font-lato text-[9px] tracking-[0.2em] uppercase mb-1">
        Zona de Toluca
      </label>
      
      {/* Input oculto para que el formulario principal pueda leer el dato */}
      <input type="hidden" name="zone" value={selectedZone} required />

      <div 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="w-full bg-[#F4F0E8]/50 border border-[#203565]/20 rounded-md px-4 py-3 text-sm text-[#0D1E3B] hover:bg-white hover:border-[#C5A28C] transition-all shadow-sm cursor-pointer flex justify-between items-center"
      >
        <span className={`truncate pr-2 ${selectedZone ? "text-[#0D1E3B]" : "text-gray-400"}`}>
          {selectedZone || "Elige tu Zona"}
        </span>
        <svg className={`w-4 h-4 text-[#203565] transition-transform duration-300 shrink-0 ${isDropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {isDropdownOpen && (
        <>
          {/* Capa invisible para cerrar el menú si se hace clic afuera */}
          <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)}></div>
          
          <div className="absolute z-50 mt-2 w-full bg-white border border-[#203565]/10 rounded-xl shadow-[0_10px_25px_rgba(13,30,59,0.15)] max-h-48 overflow-y-auto custom-scrollbar animate-[reveal_0.2s_ease-out]">
            {ZONAS_TOLUCA.map((zona) => (
              <div 
                key={zona}
                onClick={() => {
                  setSelectedZone(zona);
                  setIsDropdownOpen(false);
                }}
                className={`px-4 py-3 text-[11px] uppercase tracking-wider cursor-pointer transition-colors duration-200 border-b border-[#F4F0E8] last:border-0
                  ${selectedZone === zona 
                    ? "bg-[#0D1E3B] text-white font-lato" 
                    : "text-[#203565] hover:bg-[#F4F0E8] hover:text-[#C5A28C] font-lato"
                  }
                `}
              >
                {zona}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}