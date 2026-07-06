import React from 'react';
import { useAdminDashboard } from '../../hooks/useAdminDashboard';
import AdminHeader from './components/AdminHeader';
import SurveyStatsCard from './components/SurveyStatsCard';
import UsersTable from './components/UsersTable';
import AdminModals from './components/Modals/AdminModals';
import ProposalsModal from './components/Modals/ProposalsModal'; // <-- 1. Importamos el nuevo modal
import GalleryModal from './components/Modals/GalleryModal'; 

export default function AdminDashboard() {
  const manager = useAdminDashboard();

  if (manager.loading) {
    return (
      <div className="min-h-screen bg-[#F4F0E8] flex items-center justify-center font-mono">
        <p className="text-[#203565] font-lato tracking-widest animate-pulse">CARGANDO PANEL CLASIFICADO...</p>
      </div>
    );
  }

  if (manager.error) {
    return (
      <div className="min-h-screen bg-[#F4F0E8] flex flex-col items-center justify-center font-mono p-4 text-center">
        <div className="bg-red-50 text-red-600 border border-red-200 p-6 rounded-2xl max-w-md shadow-xl">
          <svg className="w-10 h-10 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          <h2 className="font-black tracking-widest uppercase mb-2">Acceso Restringido</h2>
          <p className="text-xs uppercase">{manager.error}</p>
          <button onClick={() => manager.navigate('/')} className="mt-6 bg-red-600 text-white px-6 py-2 rounded-xl text-xs font-lato uppercase tracking-widest hover:bg-red-700">Volver al Inicio</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F0E8] font-mono text-[#0D1E3B] antialiased">
      <AdminHeader setShowLogoutOpen={manager.setShowLogoutOpen} setShowProposalsModal={manager.setShowProposalsModal} setShowGalleryModal={manager.setShowGalleryModal} />

      <main className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 md:space-y-8 animate-fade-in relative z-10">
        <SurveyStatsCard {...manager} />
        
        <UsersTable {...manager} />
      </main>

      <AdminModals {...manager} />

      {/* 2. RENDERIZAMOS EL MODAL DE PROPUESTAS */}
      <ProposalsModal {...manager} />

      {/* 3. RENDERIZAMOS EL MODAL DE LA GALERÍA */}
      <GalleryModal showModal={manager.showGalleryModal} setShowModal={manager.setShowGalleryModal} />
    </div>
  );
}