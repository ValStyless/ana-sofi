import React from "react";
import { useForumManager } from "../../hooks/useForumManager";

// Importación de las piezas UI
import ForumHeader from "./components/ForumHeader";
import ThreadList from "./components/ThreadList/ThreadList";
import ThreadCreate from "./components/ThreadCreate";
import ThreadDetail from "./components/ThreadDetail/ThreadDetail";
import ReplyFooter from "./components/ThreadDetail/ReplyFooter";
import ForumModals from "./components/Modals/ForumModals";
import UserProfileModal from "./components/Modals/UserProfileModal";

export default function ForumPage() {
  const manager = useForumManager();

  if (!manager.currentUser) return null;

  return (
    <div className="min-h-screen bg-[#F4F0E8] font-lato flex flex-col text-[#0D1E3B] antialiased">
      
      {/* HEADER DEL FORO */}
      <ForumHeader 
        view={manager.view}
        currentUser={manager.currentUser}
        isAdmin={manager.isAdmin}
        setShowRules={manager.setShowRules}
        setShowLogoutOpen={manager.setShowLogoutOpen}
        openProfileModal={manager.openProfileModal}
      />

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
        <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#0D1E3B_1px,transparent_1px),linear-gradient(to_bottom,#0D1E3B_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        <div className="max-w-4xl mx-auto relative z-10 animate-fade-in">
          
          {/* VISTA 1: LISTA DE HILOS */}
          {manager.view === "list" && (
            <ThreadList {...manager} />
          )}

          {/* VISTA 2: FORMULARIO CREAR TEMA */}
          {manager.view === "create" && (
            <ThreadCreate {...manager} />
          )}

            {/* VISTA 3: SALA DE DEBATE (HILO Y COMENTARIOS) */}
                    {manager.view === "thread" && manager.activeThread && (
                        <ThreadDetail 
                        {...manager} 
                        activeThread={manager.activeThread} 
                        />
                    )}

        </div>
      </main>

      {/* ÁREA DE INPUT FIJO (RESPONDER AL TEMA) */}
      {manager.view === "thread" && (
        <ReplyFooter {...manager} />
      )}

      {/* RENDERIZADO CENTRALIZADO DE MODALES */}
      <ForumModals {...manager} />

      {/* MODAL PERFIL DE USUARIO */}
      <UserProfileModal {...manager} />

      {/* TOAST DE NOTIFICACIONES REFORMADO EN ARMONÍA CON TU DISEÑO */}
      {manager.notification && (
        <div className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl border flex items-center gap-3 shadow-xl animate-[reveal_0.3s_ease-out] font-lato ${
          manager.notificationType === 'success'
            ? 'bg-[#C5A28C]/10 border-[#C5A28C] text-[#0D1E3B]'
            : 'bg-[#F4F0E8] border-[#C5A28C]/30 text-[#0D1E3B]'
        }`}>
          <span className="text-[#C5A28C] font-black text-sm shrink-0">
            {manager.notificationType === 'success' ? '✓' : '⚠'}
          </span>
          <p className="text-xs font-bold uppercase tracking-wider whitespace-pre-line">
            {manager.notification}
          </p>
        </div>
      )}

    </div>
  );
}