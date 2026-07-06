import React, { useEffect } from "react";

interface AgeUsersModalProps {
  logic: any; // Objeto del hook
}

export default function AgeUsersModal({ logic }: AgeUsersModalProps) {
  const { activeAgeModal, setActiveAgeModal, agePage, setAgePage, ageLimit, ageUsersTotal, ageUsers, ageLoading } = logic;

  // --- CONTROL DE SCROLL DEL FONDO Y TECLA ESCAPE (COMPUTADORA) ---
  useEffect(() => {
    if (activeAgeModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cerrar modal al presionar la tecla Escape en desktop
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // Limpieza al desmontar o cerrar
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeAgeModal]);

  if (!activeAgeModal) return null;

  // Función exclusiva para cerrar (asegura que la página vuelva a 1)
  const handleClose = () => {
    setActiveAgeModal(null);
    setAgePage(1);
  };

  return (
    /* CAMBIO CLAVE: z-[40] y pt-[140px] / pt-[90px] para respetar el menú superior */
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[40] isolate flex flex-col items-center justify-start md:justify-center px-3 pb-3 pt-[140px] md:pt-[90px] md:px-6 animate-in fade-in duration-300 font-mono">
      
      {/* FONDO OSCURO INTERACTIVO: Cierra el modal al hacer clic afuera */}
      <div 
        onClick={handleClose}
        className="absolute inset-0 z-0 cursor-pointer pointer-events-auto" 
      />
      
      {/* Contenedor del Modal Adaptativo */}
      <div className="bg-white rounded-[2rem] w-full max-w-lg h-full md:h-auto md:max-h-[80vh] flex flex-col z-10 shadow-2xl animate-in slide-in-from-top-4 duration-300 border border-[#203565]/10 overflow-hidden relative">
        
        {/* =========================================================
            NUEVO BOTÓN CERRAR SUPERIOR DERECHO (ROJO CUADRADO)
            ========================================================= */}
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 md:top-5 md:right-5 bg-red-600 hover:bg-red-500 text-white rounded-xl w-9 h-9 md:w-10 md:h-10 flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.4)] border border-red-400/50 transition-all active:scale-90 z-50 group"
          title="Cerrar panel"
        >
          <svg 
            className="w-4 h-4 md:w-5 md:h-5 group-hover:rotate-90 transition-transform duration-300" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor" 
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* --- CABECERA (FIJA) --- */}
        <div className="flex items-center justify-between p-5 md:p-6 border-b border-[#F4F0E8] shrink-0 bg-white relative z-10 pr-16 md:pr-20">
          <h3 className="font-black text-sm md:text-lg text-[#0D1E3B] uppercase tracking-widest truncate">
            {activeAgeModal === 'jovenes' ? 'Jóvenes (18-29)' : activeAgeModal === 'adultos' ? 'Adultos (30-59)' : 'Ancianos (60+)'}
          </h3>
        </div>

        {/* --- TABLA (CON SCROLL INTERNO) --- */}
        <div className="overflow-y-auto flex-1 custom-modal-scroll bg-[#F4F0E8]/10">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 shadow-sm">
              <tr className="text-[9px] md:text-[10px] text-[#C5A28C] uppercase tracking-widest bg-[#0D1E3B]">
                <th className="py-3 px-5 font-black">Usuario</th>
                <th className="py-3 px-5 font-black w-20 md:w-24 text-center">Edad</th>
              </tr>
            </thead>
            <tbody className="text-xs text-[#0D1E3B] font-bold">
              {ageLoading ? (
                <tr>
                  <td colSpan={2} className="py-12 px-5 text-center text-[#203565]/50 animate-pulse uppercase tracking-widest text-[10px]">
                    Cargando base de datos...
                  </td>
                </tr>
              ) : (!ageUsers || ageUsers.length === 0) ? (
                <tr>
                  <td colSpan={2} className="py-12 px-5 text-center text-[#203565]/50 uppercase tracking-widest text-[10px]">
                    No hay usuarios en este rango.
                  </td>
                </tr>
              ) : (
                ageUsers.map((u: any, idx: number) => {
                  const displayName = u.fullName || u.username || u.email || 'Usuario';
                  const displayAgeVal = typeof u.age === 'number' ? u.age : Number(u.age) || '—';
                  return (
                    <tr key={u.id || displayName} className={`border-b border-[#F4F0E8] hover:bg-[#F4F0E8]/80 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-[#F4F0E8]/30'}`}>
                      <td className="py-3.5 md:py-4 px-5 truncate max-w-[150px] sm:max-w-[200px]">{displayName}</td>
                      <td className="py-3.5 md:py-4 px-5 text-center font-black text-[#C5A28C]">{displayAgeVal}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* --- PIE DE PAGINACIÓN (FIJO) --- */}
        <div className="p-4 md:p-5 border-t border-[#F4F0E8] shrink-0 bg-white">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#F4F0E8]/50 p-3 rounded-xl border border-[#203565]/5">
            <div className="text-[10px] text-[#203565] font-black uppercase tracking-widest text-center sm:text-left">
              Total: {ageUsersTotal ?? '-'}
            </div>
            
            <div className="flex items-center justify-center gap-2 w-full sm:w-auto">
              <button 
                onClick={() => setAgePage((p: number) => Math.max(1, p - 1))} 
                disabled={agePage <= 1} 
                className="flex-1 sm:flex-none px-4 py-3 md:py-2.5 bg-white text-[#0D1E3B] rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest disabled:opacity-50 shadow-sm border border-[#203565]/10 active:scale-95 transition-all text-center min-h-[42px] sm:min-h-[unset]"
              >
                Anterior
              </button>
              
              <div className="text-[10px] font-black text-[#C5A28C] bg-white px-3 py-2.5 md:py-2 rounded-lg shadow-inner border border-[#203565]/5 shrink-0">
                Pág {agePage}
              </div>
              
              <button 
                onClick={() => setAgePage((p: number) => p + 1)} 
                disabled={ageUsersTotal !== null && agePage * ageLimit >= (ageUsersTotal || 0)} 
                className="flex-1 sm:flex-none px-4 py-3 md:py-2.5 bg-[#0D1E3B] text-white rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest disabled:opacity-50 shadow-sm active:scale-95 transition-all text-center min-h-[42px] sm:min-h-[unset]"
              >
                Siguiente
              </button>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .custom-modal-scroll::-webkit-scrollbar { width: 5px; }
        .custom-modal-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-modal-scroll::-webkit-scrollbar-thumb { background: rgba(197, 162, 140, 0.4); border-radius: 10px; }
        .custom-modal-scroll::-webkit-scrollbar-thumb:hover { background: rgba(197, 162, 140, 0.8); }
      `}</style>
    </div>
  );
}