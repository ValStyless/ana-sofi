import React from "react";

interface AgeDemographicsCardProps {
  ageStats: Record<string, number>;
  ageTotal: number;
  setActiveAgeModal: (val: 'jovenes' | 'adultos' | 'ancianos' | null) => void;
}

export default function AgeDemographicsCard({ ageStats, ageTotal, setActiveAgeModal }: AgeDemographicsCardProps) {
  return (
    <div className="bg-white rounded-[2rem] p-5 xl:p-8 shadow-sm border border-[#203565]/10 flex flex-col relative overflow-hidden h-full">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A28C]/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row xl:items-center justify-between gap-3 border-b border-[#F4F0E8] pb-4 mb-4 shrink-0 relative z-10">
        <h2 className="font-black uppercase tracking-wider text-[#0D1E3B] flex items-center gap-2 text-sm xl:text-base">
          <svg className="w-5 h-5 text-[#C5A28C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
          </svg>
          Edades
        </h2>
        <div className="bg-[#0D1E3B] text-white px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm flex items-center justify-center gap-2 w-max">
          Usrs: <span className="text-[#C5A28C] text-xs">{ageTotal}</span>
        </div>
      </div>
      
      <p className="text-[9px] xl:text-[10px] text-[#203565]/60 uppercase font-black tracking-widest mb-4 shrink-0 relative z-10">Distribución</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 relative z-10 flex-1 content-start">
        {Object.entries(ageStats).map(([label, count], i) => {
          const pct = ageTotal === 0 ? 0 : Math.round((count / ageTotal) * 1000) / 10;
          const ageColors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
          const barColor = ageColors[i % ageColors.length];
          const rangeKey = label.startsWith('Jóvenes') ? 'jovenes' : label.startsWith('Adultos') ? 'adultos' : 'ancianos';

          return (
            <div
              key={label}
              role="button"
              onClick={() => setActiveAgeModal(rangeKey as any)}
              className="bg-[#F4F0E8]/40 border border-[#203565]/5 rounded-2xl p-3 xl:p-4 hover:shadow-md hover:bg-white transition-all duration-300 hover:scale-[1.02] cursor-pointer flex flex-col justify-center"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span style={{ backgroundColor: barColor }} className="w-2.5 h-2.5 rounded-full shadow-sm" />
                  <span className="text-[9px] font-black text-[#203565] uppercase tracking-wider">{label}</span>
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-1.5">
                <span className="text-lg xl:text-xl font-black text-[#0D1E3B] leading-none">{pct}%</span>
                <span className="text-[8px] font-bold text-[#C5A28C] uppercase tracking-wider">{count} Usr</span>
              </div>
              <div className="w-full bg-[#E5CCB3]/30 rounded-full h-1.5 overflow-hidden mt-1">
                <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${pct}%`, backgroundColor: barColor }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}