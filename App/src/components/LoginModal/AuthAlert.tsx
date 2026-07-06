import React from "react";

interface AuthAlertProps {
  status: "idle" | "loading" | "success" | "error" | string;
  message: string;
}

export default function AuthAlert({ status, message }: AuthAlertProps) {
  // Si no hay mensaje o está cargando, no mostramos nada para mantener la limpieza
  if (!message || status === "loading") return null;

  // Renderizado armónico si la operación fue exitosa
  if (status === "success") {
    return (
      <div className="mb-6 p-3.5 rounded-xl bg-[#C5A28C]/10 border border-[#C5A28C] flex items-center gap-3 animate-[reveal_0.3s_ease-out] relative z-10 font-lato">
        <span className="text-[#0D1E3B] font-black text-sm shrink-0">✓</span>
        <p className="text-[#0D1E3B] text-xs font-bold uppercase tracking-wider">
          {message}
        </p>
      </div>
    );
  }

  {/* --- EL DISEÑO SOBRIO Y MINIMALISTA PARA EL ERROR --- */}
  return (
    <div className="mb-6 p-3.5 rounded-xl bg-[#F4F0E8] border border-[#C5A28C]/30 flex items-center gap-3 animate-[reveal_0.3s_ease-out] relative z-10 font-lato">
      {/* Testigo visual sobrio en color Oro */}
      <span className="text-[#C5A28C] font-black text-sm shrink-0 animate-pulse">⚠</span>
      
      {/* Mensaje en texto plano azul profundo, limpio y estructurado */}
      <p className="text-[#0D1E3B] text-xs font-bold uppercase tracking-wider leading-relaxed whitespace-pre-line">
        {message}
      </p>
    </div>
  );
}