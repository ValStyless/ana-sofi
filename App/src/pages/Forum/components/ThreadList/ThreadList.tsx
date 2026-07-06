import React, { Dispatch, SetStateAction } from "react";
import ThreadCard from "./ThreadCard";
import { ForumThread } from "../../../../types/forum";

interface ThreadListProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  activeTab: "all" | "mine" | "admin";
  setActiveTab: (val: "all" | "mine" | "admin") => void;
  setView: Dispatch<SetStateAction<"list" | "thread" | "create">>;
  loading: boolean;
  loadingMore: boolean;
  threads: ForumThread[];
  listRef: React.RefObject<HTMLDivElement>;
  fetchThreadById: (id: string) => void;
  setThreadToDelete: (id: string) => void;
  currentUser: any;
  isAdmin: boolean;
}

export default function ThreadList(props: ThreadListProps) {
  const { 
    searchQuery, setSearchQuery, activeTab, setActiveTab, setView, 
    loading, loadingMore, threads, listRef, fetchThreadById, 
    setThreadToDelete, currentUser, isAdmin 
  } = props;

  return (
    <>
      <div className="bg-white p-4 rounded-2xl border border-[#203565]/10 shadow-sm mb-6 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-[#203565]/40">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="BUSCAR PROPUESTAS O PALABRAS CLAVE..."
            className="w-full bg-[#F4F0E8]/50 border border-[#203565]/10 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-[#C5A28C] focus:bg-white transition-all font-lato uppercase tracking-wider text-[#0D1E3B]"
          />
        </div>
        
        <div className="flex gap-1 bg-[#F4F0E8]/80 p-1 rounded-xl border border-[#203565]/5">
          <button onClick={() => setActiveTab("all")} className={`px-3 py-1.5 rounded-lg text-[9px] font-lato uppercase tracking-wider transition-all ${activeTab === "all" ? "bg-[#0D1E3B] text-white shadow" : "text-[#203565] hover:bg-white/50"}`}>Todos</button>
          <button onClick={() => setActiveTab("mine")} className={`px-3 py-1.5 rounded-lg text-[9px] font-lato uppercase tracking-wider transition-all ${activeTab === "mine" ? "bg-[#0D1E3B] text-white shadow" : "text-[#203565] hover:bg-white/50"}`}>Mis Temas</button>
          <button onClick={() => setActiveTab("admin")} className={`px-3 py-1.5 rounded-lg text-[9px] font-lato uppercase tracking-wider transition-all ${activeTab === "admin" ? "bg-[#0D1E3B] text-white shadow" : "text-[#203565] hover:bg-white/50"}`}>Campaña</button>
        </div>

        <button 
          onClick={() => setView("create")}
          className="w-full md:w-auto bg-[#C5A28C] text-[#0D1E3B] px-5 py-2.5 rounded-xl text-xs tracking-widest font-black uppercase hover:bg-[#0D1E3B] hover:text-white transition-all duration-300 shadow-md transform hover:-translate-y-0.5 active:translate-y-0 flex justify-center items-center gap-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
          Crear Tema
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-[#203565] font-lato tracking-widest animate-pulse">SINCRO-SISTEMA ACTIVO...</div>
      ) : threads.length === 0 ? (
        <div className="text-center py-16 bg-white border border-[#203565]/10 rounded-2xl shadow-sm">
          <h3 className="font-black uppercase tracking-wider text-sm text-[#0D1E3B]">No se encontraron temas</h3>
          <p className="text-xs mt-1 text-[#203565]/70 uppercase">Prueba cambiando los criterios de búsqueda.</p>
        </div>
      ) : (
        <>
          <div ref={listRef} className="space-y-4">
            {threads.map(thread => (
              <ThreadCard 
                key={thread.id} 
                thread={thread} 
                currentUser={currentUser} 
                isAdmin={isAdmin} 
                onFetchThread={fetchThreadById} 
                onDeleteThread={setThreadToDelete} 
              />
            ))}
          </div>
          {loadingMore && (
            <div className="text-center py-4 text-sm text-[#203565]/70 font-lato">Cargando más temas...</div>
          )}
        </>
      )}
    </>
  );
}