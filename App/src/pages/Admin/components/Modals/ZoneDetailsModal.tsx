import React, { useEffect } from "react";

interface ZoneDetailsModalProps {
  logic: any;
}

export default function ZoneDetailsModal({ logic }: ZoneDetailsModalProps) {
  const { showZoneDetails, setShowZoneModal, totalZone, topZone, bgStyle, sortedZones, getColorForZone } = logic;

  // --- CONTROL DE TECLADO Y SCROLL ---
  useEffect(() => {
    if (showZoneDetails) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowZoneModal(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showZoneDetails]);

  if (!showZoneDetails) return null;

  return (
    <div className="fixed inset-0 bg-[#0D1E3B]/95 backdrop-blur-md z-[40] isolate flex flex-col items-center justify-start md:justify-center px-3 pb-3 pt-[140px] md:pt-[90px] md:px-6 animate-in fade-in duration-300 font-mono">
      
      {/* CAPA DE FONDO INTERACTIVA */}
      <div 
        onClick={() => setShowZoneModal(false)} 
        className="absolute inset-0 z-0 cursor-pointer pointer-events-auto" 
      />

      {/* Contenedor del Modal */}
      <div className="bg-gradient-to-br from-[#0D1E3B] via-[#112854] to-[#0D1E3B] text-white rounded-[2rem] w-full max-w-5xl h-full md:h-auto md:max-h-[85vh] p-4 sm:p-8 flex flex-col overflow-hidden shadow-2xl border border-white/10 scale-100 animate-in zoom-in-95 duration-300 relative z-10">
        
        {/* =========================================================
            NUEVO BOTÓN CERRAR SUPERIOR DERECHO (ROJO Y BLANCO PREMIUM)
                      ========================================================= */}
          <button 
                    onClick={() => setShowZoneModal(false)} 
                    /* CAMBIO CLAVE: Se reemplazó 'rounded-full' por 'rounded-xl' para un cuadrado elegante */
                    className="absolute top-4 right-4 md:top-6 md:right-6 bg-red-600 hover:bg-red-500 text-white rounded-xl w-9 h-9 md:w-11 md:h-11 flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.4)] border border-red-400/50 transition-all active:scale-90 z-50 group"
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

        {/* Encabezado Compacto */}
        <div className="border-b border-white/10 pb-3 mb-4 shrink-0 pr-14 md:pr-24">
          <h3 className="font-black uppercase tracking-wider text-white text-xs sm:text-sm md:text-xl flex items-center gap-2">
            <svg className="w-4 h-4 md:w-5 md:h-5 text-[#C5A28C] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            Cobertura Territorial
          </h3>
          <p className="text-[8px] md:text-[10px] text-[#C5A28C] font-black uppercase tracking-widest mt-0.5">Análisis de Densidad de Ciudadanos</p>
        </div>

        {/* CONTENIDO REDISEÑADO: Columna en móvil, fila en desktop */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-start lg:justify-center gap-4 md:gap-8 lg:gap-12 flex-1 overflow-hidden w-full">
          
          {/* CONTROL GRÁFICO */}
          <div className="flex flex-row lg:flex-col items-center justify-center gap-4 lg:gap-4 shrink-0 py-1 bg-white/5 lg:bg-transparent p-3 lg:p-0 rounded-2xl w-full lg:w-auto">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-52 md:h-52 rounded-full shadow-[0_0_30px_rgba(197,162,140,0.1)] shrink-0 flex-none aspect-square" style={bgStyle}>
              <div className="absolute inset-[10px] md:inset-[16px] bg-[#0D1E3B] rounded-full flex flex-col items-center justify-center shadow-[inset_0_3px_10px_rgba(0,0,0,0.8)] border border-white/5">
                <span className="text-[7px] md:text-[9px] uppercase font-black tracking-widest text-[#C5A28C]">Total</span>
                <span className="text-xl md:text-4xl font-black text-white leading-none tracking-tighter mt-0.5">{totalZone}</span>
              </div>
            </div>
            
            <div className="flex flex-col items-start lg:items-center gap-1">
              <span className="text-[8px] md:text-[10px] uppercase font-black tracking-widest text-white/50">Mayor Peso:</span>
              {topZone && (
                <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 px-2.5 py-1 md:py-1.5 rounded-lg text-[8px] md:text-[9px] font-black tracking-widest text-green-400 uppercase">
                  <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse shrink-0"></span>
                  <span className="truncate">{topZone.zone} ({topZone.count})</span>
                </div>
              )}
            </div>
          </div>

          {/* LISTADO DE ZONAS CON SCROLL */}
          <div className="w-full flex-1 overflow-y-auto pr-1 custom-dark-scrollbar grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2 items-start content-start max-h-[48vh] lg:max-h-[60vh] py-1">
            {sortedZones.map((e: any) => {
              const zoneColor = getColorForZone(e.zone);
              const percentage = totalZone > 0 ? ((e.count / totalZone) * 100).toFixed(1) : "0";
              return (
                <div key={e.zone} className="bg-white/5 p-2.5 rounded-xl border border-white/5 backdrop-blur-sm flex flex-col justify-center min-h-[54px]">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5 overflow-hidden">
                      <span style={{ background: zoneColor, boxShadow: `0 0 6px ${zoneColor}60` }} className="w-2 h-2 rounded-full shrink-0 border border-white/10" />
                      <span className="text-[9px] md:text-[10px] font-bold truncate text-white/95 tracking-wide uppercase">{e.zone}</span>
                    </div>
                    <div className="flex items-baseline gap-1 shrink-0">
                      <span className="text-[8px] text-white/50 font-bold">{percentage}%</span>
                      <span className="text-[10px] md:text-[11px] font-black text-[#C5A28C]">{e.count}</span>
                    </div>
                  </div>
                  <div className="w-full bg-black/40 rounded-full h-1 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${percentage}%`, backgroundColor: zoneColor }}></div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* Estilos scrollbar */}
      <style>{`
        .custom-dark-scrollbar::-webkit-scrollbar { width: 4px; } 
        .custom-dark-scrollbar::-webkit-scrollbar-track { background: transparent; } 
        .custom-dark-scrollbar::-webkit-scrollbar-thumb { background: rgba(197, 162, 140, 0.4); border-radius: 10px; } 
      `}</style>

    </div>
  );
}