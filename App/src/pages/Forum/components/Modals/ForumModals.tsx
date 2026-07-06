import React from "react";

interface ForumModalsProps {
  showRules: boolean;
  setShowRules: (val: boolean) => void;
  showLogoutConfirm: boolean;
  setShowLogoutOpen: (val: boolean) => void;
  handleLogoutConfirm: () => void;
  postToDelete: string | null;
  setPostToDelete: (val: string | null) => void;
  confirmDeletePost: () => void;
  threadToDelete: string | null;
  setThreadToDelete: (val: string | null) => void;
  confirmDeleteThread: () => void;
}

export default function ForumModals(props: ForumModalsProps) {
  const {
    showRules, setShowRules,
    showLogoutConfirm, setShowLogoutOpen, handleLogoutConfirm,
    postToDelete, setPostToDelete, confirmDeletePost,
    threadToDelete, setThreadToDelete, confirmDeleteThread
  } = props;

  return (
    <>
      {/* MODAL 1: REGLAS */}
      {showRules && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0D1E3B]/70 backdrop-blur-sm animate-fade-in">
          <div className="relative bg-white border border-[#203565]/10 shadow-2xl p-6 md:p-8 rounded-2xl max-w-md w-full scale-100 transition-all">
            <button onClick={() => setShowRules(false)} className="absolute top-4 right-4 text-[#203565]/40 hover:text-[#0D1E3B] p-1 rounded-full hover:bg-[#F4F0E8]">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <h2 className="text-lg font-black text-[#0D1E3B] uppercase tracking-wider mb-1">Reglas del Foro</h2>
            <p className="text-[9px] text-[#C5A28C] tracking-widest font-black uppercase mb-5">Código de Convivencia Democrática</p>
            <div className="space-y-3.5 text-xs text-[#0D1E3B] bg-[#F4F0E8]/30 p-4 rounded-xl border border-[#203565]/5">
              <p className="font-lato border-b border-[#203565]/5 pb-2">Queda estrictamente prohibido:</p>
              <div className="space-y-2.5">
                <div className="flex gap-2 items-start"><svg className="w-4 h-4 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg><span>Ofensas e insultos hacia cualquier persona.</span></div>
                <div className="flex gap-2 items-start"><svg className="w-4 h-4 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg><span>Contenido discriminatorio o de odio.</span></div>
                <div className="flex gap-2 items-start"><svg className="w-4 h-4 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg><span>Spam, propaganda externa o desviarse del tema.</span></div>
                <div className="flex gap-2 items-start"><svg className="w-4 h-4 text-red-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg><span>Suplantación de identidades.</span></div>
              </div>
            </div>
            <div className="mt-5 bg-red-50 border border-red-200 rounded-xl p-3.5 flex gap-3 items-start">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-red-500 shrink-0"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              <p className="text-[9px] font-black text-red-800 uppercase tracking-wide leading-relaxed">Moderación de Campaña: Los administradores removerán contenido inapropiado de forma inmediata.</p>
            </div>
            <button onClick={() => setShowRules(false)} className="w-full mt-5 bg-[#0D1E3B] text-white font-lato text-xs tracking-widest uppercase py-3.5 rounded-xl hover:bg-[#203565] transition-colors shadow">Entendido</button>
          </div>
        </div>
      )}

      {/* MODAL 2: CERRAR SESIÓN */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#0D1E3B]/60 backdrop-blur-sm">
          <div className="relative bg-white border border-[#203565]/10 p-6 md:p-8 rounded-2xl max-w-sm w-full shadow-2xl text-center group">
            <span className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-[#C5A28C]" />
            <span className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-[#C5A28C]" />
            <div className="w-12 h-12 rounded-full bg-[#F4F0E8] text-[#0D1E3B] flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" /></svg>
            </div>
            <h3 className="font-black text-[#0D1E3B] uppercase tracking-wider text-base">¿Desea cerrar sesión?</h3>
            <p className="text-[10px] text-[#203565]/70 mt-1 uppercase tracking-wider">Deberá autenticarse nuevamente para ingresar al foro.</p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button onClick={() => setShowLogoutOpen(false)} className="bg-[#F4F0E8] hover:bg-gray-200 text-[#0D1E3B] py-3 rounded-xl font-lato text-xs uppercase tracking-widest transition-all">No</button>
              <button onClick={handleLogoutConfirm} className="bg-[#0D1E3B] hover:bg-red-600 text-white py-3 rounded-xl font-lato text-xs uppercase tracking-widest transition-all shadow-md">Sí</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: ELIMINAR COMENTARIO */}
      {postToDelete && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#0D1E3B]/60 backdrop-blur-sm">
          <div className="relative bg-white border border-[#203565]/10 p-6 md:p-8 rounded-2xl max-w-sm w-full shadow-2xl text-center group">
            <span className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-[#C5A28C]" />
            <span className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-[#C5A28C]" />
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
            </div>
            
            <h3 className="font-black text-[#0D1E3B] uppercase tracking-wider text-base">¿Desea eliminar el comentario?</h3>
            <p className="text-[10px] text-red-600 font-lato mt-1 uppercase tracking-wider">Esta acción lo borrará de forma permanente en el servidor.</p>
            
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button onClick={() => setPostToDelete(null)} className="bg-[#F4F0E8] hover:bg-gray-200 text-[#0D1E3B] py-3 rounded-xl font-lato text-xs uppercase tracking-widest transition-all">
                Cancelar
              </button>
              <button onClick={confirmDeletePost} className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-lato text-xs uppercase tracking-widest transition-all shadow-md">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: ELIMINAR TEMA COMPLETO */}
      {threadToDelete && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#0D1E3B]/60 backdrop-blur-sm">
          <div className="relative bg-white border border-[#203565]/10 p-6 md:p-8 rounded-2xl max-w-sm w-full shadow-2xl text-center group">
            <span className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-[#C5A28C]" />
            <span className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-[#C5A28C]" />
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
            </div>
            <h3 className="font-black text-[#0D1E3B] uppercase tracking-wider text-base">¿Desea borrar este Tema?</h3>
            <p className="text-[10px] text-red-600 font-lato mt-1 uppercase tracking-wider">Se perderán todos los comentarios y no se puede deshacer.</p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button onClick={() => setThreadToDelete(null)} className="bg-[#F4F0E8] hover:bg-gray-200 text-[#0D1E3B] py-3 rounded-xl font-lato text-xs uppercase tracking-widest transition-all">Cancelar</button>
              <button onClick={confirmDeleteThread} className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-lato text-xs uppercase tracking-widest transition-all shadow-md">Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}