import React from "react";

interface ForoCTAProps {
  onOpenLogin: () => void;
}

export default function ForoCTA({ onOpenLogin }: ForoCTAProps) {
  return (
    <div className="bg-gradient-to-br from-[#0D1E3B] to-[#1a2f4c] text-white p-8 md:p-12 rounded-2xl text-center shadow-xl border border-[#203565] relative group overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[#0D1E3B]/20">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,162,140,0.1)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      <span aria-hidden="true" className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-[#C5A28C] transition-all duration-300 group-hover:w-6 group-hover:h-6" />
      <span aria-hidden="true" className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-[#C5A28C] transition-all duration-300 group-hover:w-6 group-hover:h-6" />

      <div className="relative z-10 max-w-xl mx-auto">
        <h3 className="text-lg md:text-xl font-black uppercase tracking-widest mb-3 text-[#F4F0E8]">
          ¿Quieres proponer un tema o responder?
        </h3>
        <p className="text-xs text-[#E5CCB3] uppercase tracking-wide leading-relaxed mb-8 font-medium">
          Para interactuar, debatir ideas, votar propuestas o reportar anomalías necesitas formar parte verificada de la plataforma ciudadana.
        </p>
        <button
          onClick={onOpenLogin}
          className="bg-[#C5A28C] text-[#0D1E3B] font-black text-xs tracking-[0.2em] uppercase px-8 py-4 rounded-xl hover:bg-white hover:text-[#0D1E3B] transition-all duration-300 transform active:scale-95 shadow-lg hover:shadow-[0_0_30px_rgba(197,162,140,0.3)]"
        >
          Registrarse o Iniciar Sesión
        </button>
      </div>
    </div>
  );
}