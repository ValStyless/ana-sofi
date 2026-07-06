import React from "react";

export default function LoginHeader() {
  return (
    <div className="text-center mb-8 relative z-10">
      <h1 className="text-xl font-black text-[#F4F0E8] uppercase tracking-[0.25em] border-b border-[#203565] pb-3 mb-3">
        Consola de Mando
      </h1>
      <p className="text-[#C5A28C] text-[9px] tracking-[0.4em] uppercase mt-2 font-lato">
        Autenticación de Nivel 3 Obligatoria
      </p>
    </div>
  );
}