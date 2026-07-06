import React from "react";

interface GalleryDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function GalleryDeleteModal({ isOpen, onClose, onConfirm }: GalleryDeleteModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0D1E3B]/90 backdrop-blur-md animate-fade-in font-lato">
      <div className="bg-white max-w-sm w-full rounded-3xl p-6 shadow-2xl border border-[#E5CCB3] text-center transform scale-100 animate-fade-in">
        <div className="mx-auto w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-xl font-black text-[#0D1E3B] uppercase tracking-wide mb-2">¿Eliminar Imagen?</h3>
        <p className="text-sm text-[#203565] mb-8 font-medium">Esta acción no se puede deshacer. ¿Estás seguro?</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={onClose} className="flex-1 py-3.5 px-4 bg-[#F4F0E8] text-[#203565] rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-[#E5CCB3] transition-colors">
            No, cancelar
          </button>
          <button onClick={onConfirm} className="flex-1 py-3.5 px-4 bg-red-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20">
            Sí, eliminar
          </button>
        </div>
      </div>
    </div>
  );
}