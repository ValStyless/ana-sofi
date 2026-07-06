import React from "react";

interface AdminModalsProps {
  showLogoutOpen: boolean; setShowLogoutOpen: (val: boolean) => void; handleLogout: () => void;
  showDeleteModal: boolean; setShowDeleteModal: (val: boolean) => void;
  deletingUserId: string | null; setDeletingUserId: (val: string | null) => void; deleteUser: (id: string) => void;
}

export default function AdminModals(props: AdminModalsProps) {
  const { showLogoutOpen, setShowLogoutOpen, handleLogout, showDeleteModal, setShowDeleteModal, deletingUserId, setDeletingUserId, deleteUser } = props;

  return (
    <>
      {showLogoutOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 font-mono">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl">
            <div className="bg-[#0D1E3B] p-5 text-center">
              <div className="w-12 h-12 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" /></svg>
              </div>
              <h3 className="text-white font-black uppercase tracking-widest text-sm">Cerrar Sesión</h3>
            </div>
            <div className="p-6 text-center">
              <p className="text-[#203565] text-xs font-lato uppercase tracking-wider mb-6">¿Estás seguro que deseas salir del panel?</p>
              <div className="flex gap-3">
                <button onClick={() => setShowLogoutOpen(false)} className="flex-1 bg-[#F4F0E8] hover:bg-[#E5CCB3] text-[#0D1E3B] py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors">Cancelar</button>
                <button onClick={handleLogout} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors shadow-lg">Sí, Salir</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal && deletingUserId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 font-mono">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl">
            <div className="bg-[#0D1E3B] p-5 text-center">
              <div className="w-12 h-12 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M10 3h4a1 1 0 011 1v1H9V4a1 1 0 011-1z" /></svg>
              </div>
              <h3 className="text-white font-black uppercase tracking-widest text-sm">Eliminar Usuario</h3>
            </div>
            <div className="p-6 text-center">
              <p className="text-[#203565] text-xs font-lato uppercase tracking-wider mb-6">¿Deseas eliminar este usuario? Esta acción es irreversible.</p>
              <div className="flex gap-3">
                <button onClick={() => { setShowDeleteModal(false); setDeletingUserId(null); }} className="flex-1 bg-[#F4F0E8] hover:bg-[#E5CCB3] text-[#0D1E3B] py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors">Cancelar</button>
                <button onClick={() => deleteUser(deletingUserId)} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors shadow-lg">Sí, eliminar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}