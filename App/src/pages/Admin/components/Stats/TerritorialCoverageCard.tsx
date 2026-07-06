import React from "react";

interface TerritorialCoverageCardProps {
  totalZone: number;
  topZone: { zone: string; count: number } | null;
  bgStyle: React.CSSProperties;
  setShowZoneModal: (val: boolean) => void;
}

export default function TerritorialCoverageCard({ totalZone, topZone, bgStyle, setShowZoneModal }: TerritorialCoverageCardProps) {
  return (
    <div 
      onClick={() => setShowZoneModal(true)}
      className="bg-gradient-to-br from-[#0D1E3B] via-[#112854] to-[#0D1E3B] text-white rounded-[2rem] p-5 xl:p-8 shadow-lg flex flex-col relative overflow-hidden border border-white/10 group cursor-pointer hover:scale-[1.01] hover:shadow-[0_20px_40px_rgba(13,30,59,0.3)] transition-all duration-300 items-center justify-center min-h-[300px] h-full"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A28C] opacity-[0.04] blur-3xl rounded-full pointer-events-none group-hover:opacity-[0.07] transition-opacity" />
      <div className="absolute top-4 right-4 lg:hidden xl:block bg-white/10 text-[8px] font-black tracking-widest px-3 py-1.5 rounded-xl uppercase border border-white/5 group-hover:bg-[#C5A28C] group-hover:text-[#0D1E3B] transition-colors">
        Ver Mapa ↗
      </div>

      <div className="text-center mb-6 z-10 shrink-0">
        <h3 className="font-black uppercase tracking-widest text-white text-sm xl:text-base flex items-center justify-center gap-2">
          <svg className="w-5 h-5 text-[#C5A28C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
          Cobertura Territorial
        </h3>
        <p className="text-[9px] text-white/40 uppercase tracking-widest font-bold mt-1">Clic para desglose detallado</p>
      </div>

      <div className="flex flex-col items-center justify-center gap-6 z-10 flex-1">
        <div className="relative w-40 h-40 xl:w-48 xl:h-48 shrink-0 rounded-full shadow-[0_0_50px_rgba(197,162,140,0.1)] group-hover:shadow-[0_0_60px_rgba(197,162,140,0.25)] transition-shadow duration-500" style={bgStyle}>
          <div className="absolute inset-[15px] xl:inset-[18px] bg-gradient-to-br from-[#0D1E3B] to-[#12264a] rounded-full flex flex-col items-center justify-center shadow-[inset_0_5px_15px_rgba(0,0,0,0.8)] border border-white/5">
            <span className="text-[9px] uppercase font-black tracking-widest text-[#C5A28C] mb-1">Registros</span>
            <span className="text-4xl xl:text-5xl font-black text-white leading-none tracking-tighter drop-shadow-md">{totalZone}</span>
          </div>
        </div>

        {topZone && (
          <div className="flex items-center gap-2 bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-500/20 px-4 py-2 rounded-xl text-[9px] xl:text-[10px] font-black tracking-widest text-green-400 uppercase shadow-inner text-center">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shrink-0"></span>
            Líder: <span className="truncate max-w-[120px]">{topZone.zone}</span> ({topZone.count})
          </div>
        )}
      </div>
    </div>
  );
}