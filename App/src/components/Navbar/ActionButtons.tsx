import React from "react";
import { translation } from "./data";

interface ActionButtonsProps {
  onOpenLogin: () => void;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ActionButtons({ onOpenLogin, open, setOpen }: ActionButtonsProps) {
  return (
    <div className="flex items-center gap-2 sm:gap-3 md:gap-4 z-10">
      
      {/* BOTÓN "INICIAR SESIÓN" (Visible en escritorio / tablet) */}
      <button
        onClick={onOpenLogin}
        className="hidden sm:inline-flex items-center justify-center text-center tracking-[0.15em] sm:tracking-[0.2em] text-[9px] sm:text-[10px] font-lato font-lato px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-transparent border border-[#C5A28C] text-[#C5A28C] transition-all duration-300 cursor-pointer shadow-lg hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:scale-105 sm:hover:scale-110 active:scale-95"
      >
        INICIAR SESIÓN
      </button>

      {/* BOTÓN CTA "QUIERO ESCUCHARTE" */}
      <a href="#contacto" className="inline-flex items-center justify-center text-center tracking-[0.15em] sm:tracking-[0.2em] text-[9px] sm:text-[10px] font-lato font-lato px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-[#203565] text-[#F4F0E8] border border-[#E5CCB3]/10 transition-all duration-300 cursor-pointer shadow-lg hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:scale-105 sm:hover:scale-110 active:scale-95">
        {translation.nav.cta}
      </a>

      {/* BOTÓN HAMBURGUESA (Móvil) */}
      <button 
        onClick={() => setOpen(!open)} 
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 grid place-items-center rounded-xl bg-[#203565] text-[#F4F0E8] border border-[#E5CCB3]/10 transition-all duration-300 shadow-lg hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:scale-110"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d={open ? "M6 6l12 12M6 18L18 6" : "M3 6h18M3 12h18M3 18h18"}/>
        </svg>
      </button>

    </div>
  );
}