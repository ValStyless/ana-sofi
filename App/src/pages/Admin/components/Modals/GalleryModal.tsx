import React, { useState, useEffect } from "react";
import { useGallery } from "../../../../hooks/useGallery";

import GalleryUploader from "./GalleryUploader";
import GalleryViewer from "./GalleryViewer";
import GalleryDeleteModal from "./GalleryDeleteModal";

interface GalleryModalProps {
  showModal: boolean;
  setShowModal: (show: boolean) => void;
}

export default function GalleryModal({ showModal, setShowModal }: GalleryModalProps) {
  const { images, isLoading, loadImages, uploadImage, deleteImage } = useGallery();
  
  const [selectedSection, setSelectedSection] = useState("hero");
  const [imageToDelete, setImageToDelete] = useState<string | null>(null);

  const sections = [
    { id: "hero", name: "Principal (Hero)" },
    { id: "sobre_mi", name: "Sobre Mí" },
    { id: "mis_valores", name: "Mis Valores (6 Fotos)" },
    { id: "galeria", name: "Galería de Actividades (6 Fotos)" },
    { id: "propuestas", name: "Compromiso & Estrategia (3 Fotos)" },
    { id: "albeh_alliance", name: "Albeh Alliance" }
  ];

  // --- CONTROL DE TECLADO Y SCROLL ---
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
      
      // Si es una sección compuesta, traemos todas las imágenes para agruparlas del lado derecho
      const isComposite = ["propuestas", "mis_valores", "galeria"].includes(selectedSection);
      loadImages(isComposite ? "" : selectedSection);
      
      setImageToDelete(null);
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowModal(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => { 
      document.body.style.overflow = 'unset'; 
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showModal, selectedSection, loadImages, setShowModal]);

  if (!showModal) return null;

  const confirmDelete = async () => {
    if (imageToDelete) {
      const isComposite = ["propuestas", "mis_valores", "galeria"].includes(selectedSection);
      await deleteImage(imageToDelete, isComposite ? "" : selectedSection);
      setImageToDelete(null);
    }
  };

  return (
    <>
      {/* CAMBIO CLAVE: z-[40] y pt-[140px] / pt-[90px] para respetar el menú superior */}
      <div className="fixed inset-0 bg-[#0D1E3B]/80 backdrop-blur-md z-[40] isolate flex flex-col items-center justify-start md:justify-center px-3 pb-3 pt-[140px] md:pt-[90px] md:px-6 animate-in fade-in duration-300 font-lato">
        
        {/* FONDO OSCURO INTERACTIVO: Cierra el modal al hacer clic afuera */}
        <div 
          onClick={() => setShowModal(false)}
          className="absolute inset-0 z-0 cursor-pointer pointer-events-auto" 
        />

        {/* Contenedor del Modal Adaptativo */}
        <div className="bg-[#F4F0E8] rounded-[2rem] w-full max-w-5xl h-full md:h-auto md:max-h-[85vh] flex flex-col z-10 shadow-2xl overflow-hidden border border-[#E5CCB3] relative">
          
          {/* =========================================================
              NUEVO BOTÓN CERRAR SUPERIOR DERECHO (ROJO CUADRADO)
              ========================================================= */}
          <button 
            onClick={() => setShowModal(false)}
            className="absolute top-4 right-4 md:top-5 md:right-5 bg-red-600 hover:bg-red-500 text-white rounded-xl w-9 h-9 md:w-10 md:h-10 flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.4)] border border-red-400/50 transition-all active:scale-90 z-50 group"
            title="Cerrar panel"
          >
            <svg 
              className="w-4 h-4 md:w-5 md:h-5 group-hover:rotate-90 transition-transform duration-300" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Header del Modal */}
          <div className="bg-white px-6 py-4 border-b border-[#E5CCB3] flex justify-between items-center shrink-0 pr-16 md:pr-20 relative z-10">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#0D1E3B] text-[#C5A28C] flex items-center justify-center shrink-0 shadow-inner">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg md:text-xl font-black text-[#0D1E3B] uppercase tracking-wide truncate">Gestor de Imágenes</h2>
                <p className="text-[10px] md:text-xs text-[#203565] font-black tracking-widest uppercase mt-0.5">Panel Clasificado</p>
              </div>
            </div>
          </div>

          {/* Cuerpo y Ensamblaje de Componentes */}
          <div className="p-4 md:p-6 overflow-y-auto flex-1 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#C5A28C]/50 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-[#C5A28C]/80">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              
              <GalleryUploader 
                selectedSection={selectedSection}
                setSelectedSection={setSelectedSection}
                sections={sections}
                uploadImage={uploadImage}
                isLoading={isLoading}
              />

              <GalleryViewer 
                images={images}
                isLoading={isLoading}
                selectedSection={selectedSection}
                sections={sections}
                onDeleteRequest={setImageToDelete}
              />

            </div>
          </div>
        </div>
      </div>

      <GalleryDeleteModal 
        isOpen={!!imageToDelete} 
        onClose={() => setImageToDelete(null)} 
        onConfirm={confirmDelete} 
      />
    </>
  );
}