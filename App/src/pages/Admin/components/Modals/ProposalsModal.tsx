import React, { useEffect } from "react";
import { Proposal } from "../../../../types/admin";

interface ProposalsModalProps {
  showProposalsModal: boolean;
  setShowProposalsModal: (val: boolean) => void;
  proposals: Proposal[];
  proposalsLoading: boolean;
  proposalsOffset: number;
  proposalsHasMore: boolean;
  proposalsContainerRef: React.RefObject<HTMLDivElement>;
  proposalsFilter: "all" | "unread" | "reviewed";
  setProposalsFilter: (val: "all" | "unread" | "reviewed") => void;
  proposalsQuery: string;
  setProposalsQuery: (val: string) => void;
  proposalsCounts: { unread: number; reviewed: number; total: number };
  expandedProposalId: string | null;
  setExpandedProposalId: (val: string | null) => void;
  toggleProposalStatus: (id: string, current: Proposal["status"]) => void;
  fetchProposals: (offset?: number, status?: string, q?: string) => void;
  updatingProposalId: string | null;
  proposalToDelete: string | null;
  setProposalToDelete: (val: string | null) => void;
  isDeletingProposal: boolean;
  deleteProposal: () => void;
}

export default function ProposalsModal(props: ProposalsModalProps) {
  const {
    showProposalsModal, setShowProposalsModal, proposals, proposalsLoading,
    proposalsOffset, proposalsHasMore, proposalsContainerRef, proposalsFilter,
    setProposalsFilter, proposalsQuery, setProposalsQuery, proposalsCounts,
    expandedProposalId, setExpandedProposalId, toggleProposalStatus, fetchProposals,
    updatingProposalId, proposalToDelete, setProposalToDelete, isDeletingProposal, deleteProposal
  } = props;

  // --- CONTROL DE TECLADO Y SCROLL ---
  useEffect(() => {
    if (showProposalsModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowProposalsModal(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => { 
      document.body.style.overflow = 'unset'; 
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showProposalsModal, setShowProposalsModal]);

  if (!showProposalsModal) return null;

  return (
    <>
      {/* FONDO Y AISLAMIENTO */}
      <div className="fixed inset-0 bg-[#0D1E3B]/80 backdrop-blur-md z-[40] isolate flex flex-col items-center justify-start md:justify-center px-3 pb-3 pt-[140px] md:pt-[90px] md:px-6 font-mono animate-in fade-in duration-300">
        
        {/* FONDO INTERACTIVO */}
        <div 
          onClick={() => setShowProposalsModal(false)}
          className="absolute inset-0 z-0 cursor-pointer pointer-events-auto" 
        />

        {/* CONTENEDOR DEL MODAL */}
        <div className="bg-[#F4F0E8] w-full max-w-5xl h-full md:h-auto md:max-h-[85vh] rounded-[2rem] shadow-2xl flex flex-col overflow-hidden scale-100 animate-in zoom-in-95 duration-300 border border-white/10 relative z-10">
          
          {/* =========================================================
              GRUPO DE CONTROLES FLOTANTES: Sincronizar + Cerrar
              ========================================================= */}
          <div className="absolute top-4 right-4 md:top-5 md:right-5 flex items-center gap-2 md:gap-3 z-50">
            
            {/* BOTÓN SINCRONIZAR */}
            <button 
              onClick={() => { if (!proposalsLoading) fetchProposals(0, proposalsFilter, proposalsQuery); }}
              disabled={proposalsLoading}
              className={`w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-xl transition-all shadow-[0_0_15px_rgba(0,0,0,0.15)] border active:scale-90 ${
                proposalsLoading 
                  ? 'bg-white/5 border-white/10 text-white/40 cursor-wait' 
                  : 'bg-white/10 border-white/20 text-white hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:border-[#C5A28C]'
              }`}
              title="Sincronizar Bandeja"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 md:w-4.5 ${proposalsLoading ? 'animate-spin' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 12a8 8 0 10-15.66 2" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 8v4h-4" />
              </svg>
            </button>

            {/* BOTÓN CERRAR */}
            <button 
              onClick={() => setShowProposalsModal(false)}
              className="bg-red-600 hover:bg-red-500 text-white rounded-xl w-9 h-9 md:w-10 md:h-10 flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.4)] border border-red-400/50 transition-all active:scale-90 group"
              title="Cerrar panel"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

          </div>

          {/* MODAL SECUNDARIO DE CONFIRMACIÓN DE ELIMINACIÓN */}
          {proposalToDelete && (
            <div className="absolute inset-0 bg-[#0D1E3B]/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4 animate-in fade-in duration-200">
              <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
                <div className="bg-[#0D1E3B] p-5 text-center relative">
                  <div className="w-12 h-12 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M10 3h4a1 1 0 011 1v1H9V4a1 1 0 011-1z" /></svg>
                  </div>
                  <h3 className="text-white font-black uppercase tracking-widest text-sm">Eliminar Propuesta</h3>
                </div>
                <div className="p-6 text-center">
                  <p className="text-[#203565] text-xs font-lato uppercase tracking-wider mb-6">
                    ¿Estás seguro de eliminar este mensaje? La acción no se puede deshacer.
                  </p>
                  <div className="flex gap-3">
                    <button onClick={() => setProposalToDelete(null)} disabled={isDeletingProposal} className="flex-1 bg-[#F4F0E8] hover:bg-[#E5CCB3] text-[#0D1E3B] py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors disabled:opacity-50">Cancelar</button>
                    <button onClick={deleteProposal} disabled={isDeletingProposal} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors shadow-lg flex justify-center items-center gap-2 disabled:opacity-50">
                      {isDeletingProposal ? <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg> : 'Sí, eliminar'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CABECERA */}
          {/* CAMBIO CLAVE: Agregué pr-28 md:pr-36 para que el título no choque con el nuevo grupo de 2 botones */}
          <div className="bg-[#0D1E3B] p-5 md:p-6 text-white shrink-0 relative overflow-hidden pr-28 md:pr-36">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A28C]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-10 h-10 bg-[#C5A28C] rounded-xl flex items-center justify-center text-[#0D1E3B] shadow-lg shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
              </div>
              <div className="min-w-0">
                <h2 className="font-black uppercase tracking-widest text-lg md:text-xl truncate">Buzón Ciudadano</h2>
                <div className="flex flex-wrap items-center gap-2 text-[10px] mt-1 font-lato">
                  <span className="bg-white/10 px-2.5 py-0.5 rounded-md backdrop-blur-sm">{proposalsCounts.total ?? proposals.length} Total</span>
                  <span className="bg-green-500/20 text-green-300 px-2.5 py-0.5 rounded-md backdrop-blur-sm shadow-inner transition-all">Revisadas: {proposalsCounts.reviewed}</span>
                  <span className="bg-red-500/20 text-red-300 px-2.5 py-0.5 rounded-md backdrop-blur-sm shadow-inner transition-all">Pendientes: {proposalsCounts.unread}</span>
                </div>
              </div>
            </div>
          </div>

          {/* BARRA DE HERRAMIENTAS */}
          <div className="bg-white border-b border-[#203565]/10 px-6 py-4 shrink-0 flex flex-col sm:flex-row gap-3 shadow-sm z-10">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="w-4 h-4 text-[#203565]/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
              </div>
              <input value={proposalsQuery} onChange={(e) => setProposalsQuery(e.target.value)} placeholder="Buscar por nombre, correo o palabra clave..." className="w-full pl-10 pr-4 py-2.5 bg-[#F4F0E8]/50 border border-[#203565]/10 rounded-xl text-xs font-lato text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] focus:bg-white transition-all" />
            </div>
            <div>
              <label htmlFor="proposals-filter-select" className="sr-only">Filtrar propuestas</label>
              <select id="proposals-filter-select" value={proposalsFilter} onChange={(e) => setProposalsFilter(e.target.value as any)} className="w-full sm:w-48 bg-[#0D1E3B] text-white px-4 py-2.5 rounded-xl text-xs font-lato uppercase tracking-widest focus:outline-none cursor-pointer hover:bg-[#203565] transition-colors appearance-none text-center">
                <option value="all">Todas</option>
                <option value="reviewed">Leídas</option>
                <option value="unread">Pendientes</option>
              </select>
            </div>
          </div>

          {/* LISTA DE PROPUESTAS */}
          <div className="flex-1 overflow-hidden relative bg-[#F4F0E8]/50">
            {(proposalsLoading && proposalsOffset === 0) ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <svg className="w-8 h-8 text-[#C5A28C] animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  <span className="text-[#203565] font-lato text-xs uppercase tracking-widest animate-pulse">Sincronizando Bandeja...</span>
                </div>
              </div>
            ) : (
              <div ref={proposalsContainerRef} className="h-full overflow-y-auto p-4 md:p-6 space-y-4 custom-scrollbar">
                
                {proposals.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-20 text-center opacity-60">
                    <svg className="w-16 h-16 text-[#203565] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                    <h3 className="font-black text-[#0D1E3B] uppercase tracking-widest text-sm">Bandeja Vacía</h3>
                    <p className="text-xs text-[#203565] mt-1 font-lato">No hay propuestas que coincidan con tu búsqueda.</p>
                  </div>
                )}

                {proposals.map((p) => {
                  const isUnread = p.status === 'unread';
                  const isExpanded = expandedProposalId === p.id;
                  const isUpdating = updatingProposalId === p.id;
                  
                  return (
                    <div key={p.id} className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${isUnread ? 'border-l-4 border-l-red-500 border-t-[#203565]/10 border-r-[#203565]/10 border-b-[#203565]/10 shadow-md' : 'border-[#203565]/10 shadow-sm opacity-80 hover:opacity-100'}`}>
                      
                      <div className="p-5 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className={`font-black uppercase tracking-wide truncate ${isUnread ? 'text-[#0D1E3B]' : 'text-[#203565]'}`}>
                              {p.fullName}
                            </h3>
                            {isUnread ? (
                              <span className="shrink-0 px-2 py-0.5 bg-red-100 text-red-700 text-[8px] font-black rounded-full uppercase tracking-widest animate-pulse border border-red-200">Nuevo</span>
                            ) : (
                              <span className="shrink-0 px-2 py-0.5 bg-[#F4F0E8] text-[#203565]/60 text-[8px] font-black rounded-full uppercase tracking-widest">Revisado</span>
                            )}
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-lato text-[#203565]/70">
                            <div className="flex items-center gap-1">
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                              {p.email}
                            </div>
                            <div className="flex items-center gap-1">
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                              {p.phone || 'N/D'}
                            </div>
                            <div className="flex items-center gap-1 text-[#C5A28C]">
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                              {new Date(p.createdAt).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
                          
                          <button 
                            onClick={() => toggleProposalStatus(p.id, p.status)} 
                            disabled={isUpdating}
                            className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border disabled:opacity-50 disabled:cursor-wait ${
                              isUnread 
                                ? 'bg-[#0D1E3B] border-[#0D1E3B] text-white hover:bg-[#203565] shadow-sm' 
                                : 'bg-white border-[#203565]/20 text-[#203565] hover:bg-green-50 hover:text-green-700 hover:border-green-200'
                            }`}
                          >
                            {isUpdating ? (
                              <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                            ) : isUnread ? (
                              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                            ) : (
                              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" /></svg>
                            )}
                            {isUpdating ? 'Actualizando...' : isUnread ? 'Marcar Leída' : 'Marcar Pendiente'}
                          </button>

                          <button 
                            onClick={() => setExpandedProposalId(isExpanded ? null : p.id)} 
                            className={`w-10 h-10 md:w-auto md:px-4 md:py-2.5 flex items-center justify-center gap-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isExpanded ? 'bg-[#203565] text-white' : 'bg-[#C5A28C] text-[#0D1E3B] hover:bg-[#0D1E3B] hover:text-white shadow-sm'}`}
                          >
                            <span className="hidden md:block">{isExpanded ? 'Cerrar' : 'Leer'}</span>
                            <svg className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                          </button>

                          <button
                            onClick={() => setProposalToDelete(p.id)}
                            className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-colors border border-red-100 shrink-0"
                            title="Eliminar propuesta"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M10 3h4a1 1 0 011 1v1H9V4a1 1 0 011-1z" /></svg>
                          </button>
                        </div>
                      </div>

                      <div className={`transition-all duration-300 ease-in-out origin-top ${isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="p-5 pt-0">
                          <div className="bg-[#F4F0E8]/50 p-5 rounded-xl border border-[#203565]/5">
                            <div className="flex gap-2 items-start">
                              <svg className="w-5 h-5 text-[#C5A28C] shrink-0 rotate-180 mt-0.5 opacity-50" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                              <p className="text-xs md:text-sm text-[#0D1E3B] leading-relaxed whitespace-pre-wrap font-sans">
                                {p.message}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })}

                {proposalsLoading && proposalsOffset > 0 && proposalsHasMore && (
                  <div className="flex justify-center py-4">
                    <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-[#203565]/10 flex items-center gap-2">
                      <svg className="w-4 h-4 text-[#C5A28C] animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                      <span className="text-[10px] font-lato text-[#203565] uppercase tracking-widest">Cargando más...</span>
                    </div>
                  </div>
                )}

                {!proposalsHasMore && proposals.length > 0 && (
                  <div className="text-center py-6">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#203565]/40 border-b border-[#203565]/20 pb-1">Fin de la bandeja</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #C5A28C; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #0D1E3B; }
      `}</style>
    </>
  );
}