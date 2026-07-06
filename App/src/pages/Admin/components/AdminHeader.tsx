import React from "react";
import { useNavigate } from "react-router-dom";

interface AdminHeaderProps {
  setShowLogoutOpen: (val: boolean) => void;
  setShowProposalsModal: (val: boolean) => void;
  setShowGalleryModal?: (val: boolean) => void;
}

export default function AdminHeader({ setShowLogoutOpen, setShowProposalsModal, setShowGalleryModal }: AdminHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="bg-[#0D1E3B] text-white p-4 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-0 shadow-xl sticky top-0 z-50">
      
      {/* Título de la Cabecera */}
      <div className="flex flex-col items-start gap-1">
        <h1 className="text-sm md:text-base font-black tracking-[0.2em] uppercase">
          Centro de Control
        </h1>
        <span className="bg-[#C5A28C] text-[#0D1E3B] px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest shadow-sm">
          Administrador
        </span>
      </div>

      {/* Contenedor de Botones (100% del ancho en celular, auto en PC) */}
      <div className="flex items-center justify-between md:justify-end gap-2 md:gap-3 w-full md:w-auto">
        
        {/* BOTÓN FORO */}
        <button 
          onClick={() => navigate('/foro')} 
          className="flex flex-1 md:flex-none items-center justify-center gap-1.5 bg-[#C5A28C] hover:bg-white text-[#0D1E3B] px-2 md:px-4 py-2.5 rounded-xl text-[9px] md:text-[10px] font-lato font-bold tracking-widest uppercase transition-all duration-300 shadow-sm active:scale-95 border border-[#C5A28C] hover:border-transparent"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
          </svg>
          <span className="truncate">Foro</span>
        </button>
        
        {/* BOTÓN PROPUESTAS */}
        <button 
          onClick={() => setShowProposalsModal(true)} 
          className="flex flex-1 md:flex-none items-center justify-center gap-1.5 bg-[#F4F0E8]/10 hover:bg-white text-white hover:text-[#0D1E3B] px-2 md:px-4 py-2.5 rounded-xl text-[9px] md:text-[10px] font-lato font-bold tracking-widest uppercase transition-all duration-300 shadow-sm active:scale-95 border border-white/20 hover:border-transparent"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.012 1.244l.256.512a2.25 2.25 0 002.013 1.244h3.218a2.25 2.25 0 002.013-1.244l.256-.512a2.25 2.25 0 012.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 00-2.15-1.588H6.911a2.25 2.25 0 00-2.15 1.588L2.35 13.177a2.25 2.25 0 00-.1.661z" />
          </svg>
          <span className="truncate">Propuestas</span>
        </button>

        {/* BOTÓN DE GALERÍA (IMÁGENES) - AHORA IGUAL A LOS DEMÁS */}
        <button 
          onClick={() => setShowGalleryModal && setShowGalleryModal(true)} 
          className="flex flex-1 md:flex-none items-center justify-center gap-1.5 bg-white text-[#0D1E3B] px-2 md:px-4 py-2.5 rounded-xl text-[9px] md:text-[10px] font-lato font-bold tracking-widest uppercase transition-all duration-300 shadow-sm active:scale-95 border border-white hover:bg-[#E5CCB3] hover:border-[#E5CCB3]"
        >
          <svg className="w-3.5 h-3.5 shrink-0 text-[#C5A28C] group-hover:text-[#0D1E3B] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="truncate">Imágenes</span>
        </button>

        {/* Separador vertical sutil (Solo se muestra en computadora) */}
        <div className="hidden md:block w-px h-6 bg-white/20 mx-1"></div>

        {/* BOTÓN SALIR */}
        <button 
          onClick={() => setShowLogoutOpen(true)}
          className="flex flex-1 md:flex-none items-center justify-center gap-1.5 bg-[#0D1E3B] hover:bg-red-600 text-white px-2 md:px-4 py-2.5 rounded-xl text-[9px] md:text-[10px] font-lato font-bold tracking-widest uppercase transition-all duration-300 shadow-sm active:scale-95 border border-white/20 hover:border-transparent"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
          </svg>
          <span className="truncate">Salir</span>
        </button>

      </div>
    </header>
  );
}