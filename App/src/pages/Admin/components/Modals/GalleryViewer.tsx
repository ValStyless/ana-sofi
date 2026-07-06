import React from "react";

interface GalleryViewerProps {
  images: any[];
  isLoading: boolean;
  selectedSection: string;
  sections: { id: string; name: string }[];
  onDeleteRequest: (id: string) => void;
}

export default function GalleryViewer({ images, isLoading, selectedSection, sections, onDeleteRequest }: GalleryViewerProps) {
  const currentSectionName = sections.find(s => s.id === selectedSection)?.name;

  // Función sutil para mapear nombres de cintillas inferiores
  const getSlotLabel = (sectionKey: string) => {
    if (sectionKey.startsWith("propuesta_")) {
      const num = sectionKey.split("_")[1];
      return num === "1" ? "1. Propósito" : num === "2" ? "2. Misión" : "3. Visión";
    }
    if (sectionKey.startsWith("valor_")) {
      return `Valor ${sectionKey.split("_")[1]}`;
    }
    if (sectionKey.startsWith("actividad_")) {
      return `Actividad ${sectionKey.split("_")[1]}`;
    }
    return sectionKey.toUpperCase();
  };

  // Filtrado inteligente según el agrupador activo
  const filteredImages = images.filter((img) => {
    if (selectedSection === "propuestas") return img.section.startsWith("propuesta_");
    if (selectedSection === "mis_valores") return img.section.startsWith("valor_");
    if (selectedSection === "galeria") return img.section.startsWith("actividad_");
    return img.section === selectedSection;
  });

  return (
    <div className="lg:col-span-2 bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-[#E5CCB3] h-[70vh] overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#C5A28C]/40 [&::-webkit-scrollbar-thumb]:rounded-full">
      <h3 className="font-black uppercase tracking-widest text-xs text-[#203565] mb-6">
        Imágenes en: <span className="text-[#C5A28C] border-b border-[#C5A28C] pb-1">{currentSectionName}</span>
      </h3>

      {isLoading && !images.length ? (
        <div className="flex justify-center items-center h-40 text-[#C5A28C] animate-pulse font-bold tracking-widest text-sm">CARGANDO...</div>
      ) : filteredImages.length === 0 ? (
        <div className="flex justify-center items-center h-40 bg-[#F4F0E8] rounded-xl border border-dashed border-[#E5CCB3] text-[#203565]/60 text-xs font-bold tracking-widest uppercase">
          No hay imágenes en esta sección
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {filteredImages.map((img) => (
            <div key={img.id} className="relative group rounded-xl overflow-hidden border border-[#E5CCB3] shadow-sm bg-[#0D1E3B] flex flex-col">
              <img src={img.imageBase64} alt={img.section} className="w-full h-28 md:h-32 object-cover transition-opacity duration-300 md:group-hover:opacity-40" />
              
              {/* Cintilla inferior descriptiva para slots */}
              <div className="absolute bottom-0 left-0 right-0 bg-[#0D1E3B]/80 text-white text-[9px] font-black uppercase tracking-widest p-1.5 text-center backdrop-blur-sm z-20">
                {getSlotLabel(img.section)}
              </div>

              <div className="absolute top-2 right-2 md:hidden z-30">
                <button
                  onClick={() => onDeleteRequest(img.id)}
                  title="Eliminar imagen"
                  aria-label="Eliminar imagen"
                  className="bg-red-600/90 text-white p-2 rounded-full shadow-md active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>

              <div className="absolute inset-0 hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity flex-col items-center justify-center z-30">
                <button
                  onClick={() => onDeleteRequest(img.id)}
                  title="Eliminar imagen"
                  aria-label="Eliminar imagen"
                  className="bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-full shadow-lg transition-transform hover:scale-110"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}