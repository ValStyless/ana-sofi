import React from "react";

export default function ConocisteHeader() {
  return (
    <div className="flex flex-col items-center mb-10 text-center">
      <div className="inline-flex items-center gap-2 bg-[#F4F0E8] px-3 py-1 rounded-sm mb-4">
        <span className="text-[9px] tracking-widest text-[#0D1E3B] uppercase font-lato">
          Encuesta Rápida
        </span>
      </div>
      <h2 className="text-3xl md:text-4xl font-black text-[#0D1E3B] uppercase tracking-tight">
        ¿CÓMO LLEGASTE <span className="text-[#C5A28C]">HASTA AQUÍ?</span>
      </h2>
      <p className="text-[#203565] mt-2 text-xs md:text-sm tracking-widest uppercase">
        Ayúdame a conectar mejor contigo y con más personas.
      </p>
    </div>
  );
}