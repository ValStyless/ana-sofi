import React from "react";
import { ZONAS_TOLUCA } from "../../../../components/LoginModal/data";
import type { ProfileForm } from "../../../../hooks/useForumManager";

interface UserProfileModalProps {
  showProfileModal: boolean;
  setShowProfileModal: (val: boolean) => void;
  currentUser: any;
  profileForm: ProfileForm;
  setProfileForm: React.Dispatch<React.SetStateAction<ProfileForm>>;
  isUpdatingProfile: boolean;
  handleUpdateProfile: () => void;
  showDeleteAccountConfirm: boolean;
  setShowDeleteAccountConfirm: (val: boolean) => void;
  isDeletingAccount: boolean;
  handleDeleteAccount: () => void;
}

export default function UserProfileModal(props: UserProfileModalProps) {
  const {
    showProfileModal, setShowProfileModal, currentUser,
    profileForm, setProfileForm, isUpdatingProfile, handleUpdateProfile,
    showDeleteAccountConfirm, setShowDeleteAccountConfirm, isDeletingAccount, handleDeleteAccount
  } = props;

  if (!showProfileModal) return null;

  const ageValue = profileForm.age ?? null;
  const isAgeValid = typeof ageValue === 'number' && ageValue >= 18;

  return (
    <div className="fixed inset-0 bg-[#0D1E3B]/80 backdrop-blur-md z-[110] flex items-center justify-center p-4 font-mono animate-in fade-in duration-300">
      <div className="bg-white rounded-[2rem] w-full max-w-md overflow-hidden shadow-2xl scale-100 animate-in zoom-in-95 duration-300 relative border border-[#203565]/10">
        
        {showDeleteAccountConfirm ? (
          /* --- PANTALLA 2: CONFIRMAR ELIMINACIÓN --- */
          <div className="p-8 text-center relative">
            
            {/* BOTÓN CERRAR (OSCURO PARA FONDO BLANCO) */}
            <button onClick={() => setShowProfileModal(false)} className="absolute top-4 right-4 text-[#203565]/40 hover:text-[#0D1E3B] p-2 rounded-full hover:bg-[#F4F0E8] transition-colors z-20">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-red-100 mt-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
            <h2 className="text-xl font-black text-[#0D1E3B] uppercase tracking-wider mb-2">¿Peligro Inminente?</h2>
            <p className="text-sm text-[#203565]/70 mb-6 leading-relaxed">
              Estás a punto de eliminar tu cuenta permanentemente. Perderás acceso a tus foros y tu información será borrada de nuestra base de datos. <br/><br/><strong className="text-red-600">¿Estás completamente seguro?</strong>
            </p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={handleDeleteAccount} disabled={isDeletingAccount} 
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-md transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
              >
                {isDeletingAccount ? <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg> : 'Sí, Eliminar mi Cuenta'}
              </button>
              <button onClick={() => setShowDeleteAccountConfirm(false)} disabled={isDeletingAccount} className="w-full bg-[#F4F0E8] hover:bg-[#E5CCB3] text-[#0D1E3B] py-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-colors disabled:opacity-50">
                Cancelar y Volver
              </button>
            </div>
          </div>
        ) : (
          /* --- PANTALLA 1: EDITAR PERFIL --- */
          <>
            <div className="bg-[#0D1E3B] p-8 text-center relative overflow-hidden">
              
              {/* BOTÓN CERRAR (BLANCO PARA FONDO AZUL OSCURO) */}
              <button onClick={() => setShowProfileModal(false)} className="absolute top-4 right-4 text-white/50 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-20">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>

              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A28C]/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              <div className="w-16 h-16 bg-[#C5A28C] text-[#0D1E3B] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg text-2xl font-black relative z-10 mt-2">
                {currentUser?.username.substring(0, 2).toUpperCase()}
              </div>
              <h2 className="text-white font-black uppercase tracking-widest text-lg relative z-10">Tu Perfil</h2>
              <p className="text-[#C5A28C] text-[10px] uppercase font-lato tracking-widest relative z-10">{currentUser?.role === 'admin' ? 'Cuenta Oficial' : 'Cuenta Ciudadana'}</p>
            </div>

            <div className="p-6 md:p-8 space-y-5">
              <div>
                <label className="block text-[#203565] font-lato text-[10px] tracking-widest uppercase mb-1.5 ml-1">Nombre de Usuario</label>
                <input 
                  type="text" value={profileForm.username} onChange={(e) => setProfileForm({...profileForm, username: e.target.value})} 
                  className="w-full bg-[#F4F0E8]/50 border border-[#203565]/20 rounded-xl px-4 py-3 text-sm font-lato text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] focus:bg-white transition-all"
                />
              </div>
              <div>
                <label className="block text-[#203565] font-lato text-[10px] tracking-widest uppercase mb-1.5 ml-1">Correo Electrónico</label>
                <input 
                  type="email" value={profileForm.email} onChange={(e) => setProfileForm({...profileForm, email: e.target.value})} 
                  className="w-full bg-[#F4F0E8]/50 border border-[#203565]/20 rounded-xl px-4 py-3 text-sm font-lato text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-[#203565] font-lato text-[10px] tracking-widest uppercase mb-1.5 ml-1">Zona donde vives</label>
                <select
                  value={profileForm.zone ?? ''}
                  onChange={(e) => setProfileForm({ ...profileForm, zone: e.target.value || null })}
                  className="w-full bg-[#F4F0E8]/50 border border-[#203565]/20 rounded-xl px-4 py-3 text-sm font-lato text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] focus:bg-white transition-all"
                >
                  <option value="">Selecciona una zona</option>
                  {ZONAS_TOLUCA.map((z) => (
                    <option key={z} value={z}>{z}</option>
                  ))}
                </select>
              </div>

                <div>
                <label className="block text-[#203565] font-lato text-[10px] tracking-widest uppercase mb-1.5 ml-1">Edad</label>
                <input
                  type="number" min={18} value={profileForm.age ?? ''} onChange={(e) => setProfileForm({...profileForm, age: e.target.value ? Number(e.target.value) : null})}
                  className="w-full bg-[#F4F0E8]/50 border border-[#203565]/20 rounded-xl px-4 py-3 text-sm font-lato text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] focus:bg-white transition-all"
                />
                {!isAgeValid && (
                  <p className="text-sm text-red-600 mt-2">Debes tener al menos 18 años.</p>
                )}
              </div>

              <div className="pt-2">
                <button 
                  onClick={handleUpdateProfile} disabled={isUpdatingProfile || !isAgeValid}
                  className="w-full bg-[#0D1E3B] hover:bg-[#C5A28C] text-white hover:text-[#0D1E3B] py-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isUpdatingProfile ? <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg> : 'Guardar Cambios'}
                </button>
              </div>

              <div className="pt-4 mt-4 border-t border-[#F4F0E8] text-center">
                <button 
                  onClick={() => setShowDeleteAccountConfirm(true)}
                  className="text-[10px] text-red-500 hover:text-red-700 font-lato uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5 mx-auto"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
                  Eliminar mi cuenta
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}