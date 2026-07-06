import React from "react";
import { useNavigate } from "react-router-dom";
import { getInitials } from "../../../utils/helpers";

interface ForumHeaderProps {
  view: "list" | "thread" | "create";
  currentUser: any;
  isAdmin: boolean;
  setShowRules: (val: boolean) => void;
  setShowLogoutOpen: (val: boolean) => void;
  openProfileModal: () => void;
}

export default function ForumHeader({ view, currentUser, isAdmin, setShowRules, setShowLogoutOpen, openProfileModal }: ForumHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="bg-white p-3 md:py-4 md:px-10 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-0 shadow-md z-20 border-b border-[#203565]/10 sticky top-0">
      
      {/* --- SECCIÓN SUPERIOR (Móvil) / IZQUIERDA (PC) --- */}
      <div className="flex items-center justify-between w-full md:w-auto gap-2">
        <h1 className="text-xs sm:text-sm md:text-base font-black tracking-[0.15em] md:tracking-[0.2em] uppercase text-[#0D1E3B] truncate">
          {view === "list" ? "Foro Ciudadano" : view === "create" ? "Nuevo Tema" : "Hebra del Foro"}
        </h1>
        <button 
          onClick={() => setShowRules(true)}
          className="bg-[#0D1E3B] text-[#F4F0E8] hover:bg-[#C5A28C] hover:text-[#0D1E3B] px-3 md:px-4 py-2 rounded-xl text-[9px] md:text-[10px] font-black tracking-widest uppercase transition-all duration-300 border border-[#203565] shadow-sm flex items-center gap-1.5 active:scale-95 shrink-0"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 text-[#C5A28C] group-hover:text-[#0D1E3B]">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
          <span className="hidden sm:inline">Ver Reglas</span>
          <span className="sm:hidden">Reglas</span>
        </button>
      </div>
      
      {/* --- SECCIÓN INFERIOR (Móvil) / DERECHA (PC) --- */}
      <div className="flex items-center justify-between md:justify-end gap-2 w-full md:w-auto">
        
        {/* BOTÓN DE PERFIL (En móvil solo muestra el círculo) */}
        <button 
          onClick={openProfileModal}
          className="flex flex-1 md:flex-none justify-center md:justify-start items-center gap-2 md:gap-3 bg-[#F4F0E8]/50 hover:bg-[#E5CCB3]/50 px-2 md:px-3 py-1.5 rounded-xl border border-[#203565]/5 transition-colors text-left active:scale-95"
          title="Gestionar mi cuenta"
        >
          <div className={`w-7 h-7 ${isAdmin ? 'bg-[#C5A28C] text-[#0D1E3B]' : 'bg-[#0D1E3B] text-[#F4F0E8]'} rounded-full flex items-center justify-center text-[10px] font-lato font-bold border border-[#C5A28C] shrink-0`}>
            {getInitials(currentUser.username)}
          </div>
          <div className="hidden md:block">
            <p className="text-[8px] text-[#203565]/60 tracking-widest uppercase">{isAdmin ? "Administrador" : "Ciudadano"}</p>
            <p className="text-xs font-lato font-bold uppercase text-[#0D1E3B] truncate max-w-[120px]">{currentUser.username}</p>
          </div>
        </button>
        
        {/* BOTÓN PANEL (Solo Administradores) */}
        {isAdmin && (
          <button 
            onClick={() => navigate("/admin")}
            className="flex flex-1 md:flex-none justify-center items-center gap-1.5 bg-[#C5A28C] hover:bg-[#0D1E3B] text-[#0D1E3B] hover:text-[#F4F0E8] px-2 md:px-4 py-2 md:py-2.5 rounded-xl text-[9px] md:text-[10px] font-lato font-bold tracking-widest uppercase transition-all duration-300 shadow-sm active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 shrink-0">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
            Panel
          </button>
        )}
        
        {/* BOTÓN SALIR */}
        <button 
          onClick={() => setShowLogoutOpen(true)}
          className="flex flex-1 md:flex-none justify-center items-center gap-1.5 bg-[#0D1E3B] hover:bg-red-600 text-white px-2 md:px-4 py-2 md:py-2.5 rounded-xl text-[9px] md:text-[10px] font-lato font-bold tracking-widest uppercase transition-all duration-300 shadow-sm active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5 shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
          </svg>
          Salir
        </button>

      </div>
    </header>
  );
}