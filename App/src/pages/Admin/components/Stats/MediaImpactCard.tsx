import React from "react";
import { SurveyStats } from "../../../../types/admin";

// --- ICONOS SVG PERSONALIZADOS ---
const IgIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="url(#ig-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
    <defs><linearGradient id="ig-grad" x1="2" y1="2" x2="22" y2="22"><stop offset="0%" stopColor="#f09433"/><stop offset="25%" stopColor="#e6683c"/><stop offset="50%" stopColor="#dc2743"/><stop offset="75%" stopColor="#cc2366"/><stop offset="100%" stopColor="#bc1888"/></linearGradient></defs>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);
const TkIcon = () => (<svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0 text-black"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"></path></svg>);
const FbIcon = () => (<svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0 text-blue-600"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>);
const PrIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0 text-yellow-500"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path></svg>);

interface MediaImpactCardProps {
  surveyStats: SurveyStats;
  totalVotes: number;
  getPercentage: (votes: number) => number;
}

export default function MediaImpactCard({ surveyStats, totalVotes, getPercentage }: MediaImpactCardProps) {
  const socialData = [
    { name: 'Instagram', votes: surveyStats.instagram, icon: <IgIcon/>, bgBar: 'bg-gradient-to-r from-purple-500 to-pink-500' },
    { name: 'TikTok', votes: surveyStats.tiktok, icon: <TkIcon/>, bgBar: 'bg-[#0D1E3B]' },
    { name: 'Facebook', votes: surveyStats.facebook, icon: <FbIcon/>, bgBar: 'bg-blue-600' },
    { name: 'Propaganda / Impresa', votes: surveyStats.propaganda, icon: <PrIcon/>, bgBar: 'bg-yellow-500' },
  ];

  return (
    <div className="bg-white rounded-[2rem] p-5 xl:p-8 shadow-sm border border-[#203565]/10 flex flex-col relative overflow-hidden h-full">
      <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row xl:items-center justify-between gap-3 border-b border-[#F4F0E8] pb-4 mb-4 shrink-0 relative z-10">
        <h2 className="font-black uppercase tracking-wider text-[#0D1E3B] flex items-center gap-2 text-sm xl:text-base">
          <svg className="w-5 h-5 text-[#C5A28C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
          </svg>
          Impacto
        </h2>
        <div className="bg-[#0D1E3B] text-white px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm flex items-center justify-center gap-2 w-max">
          Total: <span className="text-[#C5A28C] text-xs">{totalVotes}</span>
        </div>
      </div>
      
      <p className="text-[9px] xl:text-[10px] text-[#203565]/60 uppercase font-black tracking-widest mb-4 shrink-0">¿Cómo se enteraron?</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 relative z-10 flex-1 content-start">
        {socialData.map((item, idx) => (
          <div key={idx} className="bg-[#F4F0E8]/40 border border-[#203565]/5 rounded-2xl p-3 xl:p-4 hover:shadow-md hover:bg-white transition-all duration-300 hover:scale-[1.02] cursor-default flex flex-col justify-center">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {item.icon}
                <span className="text-[9px] font-black uppercase text-[#203565] tracking-widest truncate">{item.name}</span>
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-1.5">
              <span className="text-lg xl:text-xl font-black text-[#0D1E3B] leading-none">{getPercentage(item.votes)}%</span>
              <span className="text-[8px] font-bold text-[#C5A28C] uppercase tracking-wider">{item.votes} Votos</span>
            </div>
            <div className="w-full bg-[#E5CCB3]/30 rounded-full h-1.5 overflow-hidden mt-1">
              <div className={`${item.bgBar} h-full rounded-full transition-all duration-1000 ease-out`} style={{ width: `${getPercentage(item.votes)}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}