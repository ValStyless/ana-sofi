import React from "react";

export default function ValoresHeader() {
  return (
    <div className="flex flex-col md:flex-row items-center md:items-end justify-between max-w-5xl mx-auto mb-28 gap-10">
      
      {/* Título Desfasado */}
      <div className="relative w-full md:w-auto text-center md:text-left">
        <span aria-hidden="true" className="absolute -top-12 md:-top-16 left-1/2 md:-left-8 -translate-x-1/2 md:translate-x-0 text-7xl md:text-9xl font-black text-[#E5CCB3] opacity-40 select-none tracking-tighter">
          MIS
        </span>
        <h2 className="relative z-10 font-lato text-[#0D1E3B] text-5xl md:text-7xl uppercase leading-none tracking-tight">
          Mis <br className="hidden md:block" /> 
          <span className="text-[#C5A28C]">Valores</span>
        </h2>
      </div>

      {/* Caja de Datos Técnicos (Frase Célebre) */}
      <div className="bg-white border-r-4 border-[#C5A28C] p-5 shadow-xl max-w-sm w-full relative">
        <p className="text-sm text-[#0D1E3B] font-medium leading-relaxed text-justify">
          "Los valores no son simplemente palabras; los valores son lo que vivimos.
          Son las causas por las que estamos dispuestos a sufrir y sacrificarnos."
        </p>
        <p className="text-xs text-[#203565] font-lato uppercase tracking-widest mt-3 text-right">
          — Nelson Mandela
        </p>
      </div>
      
    </div>
  );
}