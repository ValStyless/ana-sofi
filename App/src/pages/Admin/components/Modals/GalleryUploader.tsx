import React, { useState, useRef } from "react";

interface GalleryUploaderProps {
  selectedSection: string;
  setSelectedSection: (sec: string) => void;
  sections: { id: string; name: string }[];
  uploadImage: (section: string, base64: string) => Promise<boolean>;
  isLoading: boolean;
}

export default function GalleryUploader({ selectedSection, setSelectedSection, sections, uploadImage, isLoading }: GalleryUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!preview) return;
    const success = await uploadImage(selectedSection, preview);
    if (success) {
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } else {
      alert("Error al subir la imagen");
    }
  };

  // Reutilizamos el uploader modular para cualquier slot dinámico
  const SubSectionUploader = ({ title, subSectionId }: { title: string, subSectionId: string }) => {
    const [localPreview, setLocalPreview] = useState<string | null>(null);

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onloadend = () => setLocalPreview(reader.result as string);
      reader.readAsDataURL(file);
    };

    const onUpload = async () => {
      if (localPreview) {
        const success = await uploadImage(subSectionId, localPreview);
        if (success) setLocalPreview(null);
        else alert(`Error al subir la imagen de ${title}`);
      }
    };

    return (
      <div className="border border-[#E5CCB3] rounded-xl p-3 bg-[#F4F0E8]/50">
        <label className="block mb-2 text-[10px] font-black uppercase tracking-widest text-[#203565]">{title}</label>
        <div className="border-2 border-dashed border-[#C5A28C]/50 rounded-lg p-2 text-center mb-3 hover:bg-white transition-colors cursor-pointer relative overflow-hidden group h-24 flex items-center justify-center">
          <input
            type="file"
            accept="image/*"
            onChange={onFileChange}
            aria-label={`Seleccionar imagen para ${title}`}
            title={`Seleccionar imagen para ${title}`}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          {!localPreview ? (
            <span className="text-[10px] font-bold text-[#203565] uppercase tracking-wide">Seleccionar</span>
          ) : (
            <img src={localPreview} alt="Preview" className="h-full w-full object-cover rounded-md shadow-sm" />
          )}
        </div>
        <button onClick={onUpload} disabled={!localPreview || isLoading} className="w-full bg-[#0D1E3B] text-[#E5CCB3] font-black uppercase tracking-widest text-[10px] py-2 rounded-lg hover:bg-[#203565] disabled:opacity-50 transition-colors">
          Subir
        </button>
      </div>
    );
  };

  return (
    <div className="lg:col-span-1 bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-[#E5CCB3] h-[70vh] overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#C5A28C]/40 [&::-webkit-scrollbar-thumb]:rounded-full">
      <label htmlFor="gallery-section-select" className="block mb-2 text-[10px] font-black uppercase tracking-widest text-[#203565]">1. Selecciona la Sección</label>
      <select
        id="gallery-section-select"
        value={selectedSection}
        onChange={(e) => {
          setSelectedSection(e.target.value);
          setPreview(null);
        }}
        className="w-full mb-6 p-3 bg-[#F4F0E8] border border-[#E5CCB3] rounded-xl focus:outline-none focus:border-[#C5A28C] text-sm font-bold text-[#0D1E3B] cursor-pointer"
      >
        {sections.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>

      {/* RENDERIZADO CONDICIONAL DE BLOQUES */}
      {selectedSection === "propuestas" && (
        <div className="flex flex-col gap-4">
          <SubSectionUploader title="Propuesta 1 (Propósito)" subSectionId="propuesta_1" />
          <SubSectionUploader title="Propuesta 2 (Misión)" subSectionId="propuesta_2" />
          <SubSectionUploader title="Propuesta 3 (Visión)" subSectionId="propuesta_3" />
        </div>
      )}

      {selectedSection === "mis_valores" && (
        <div className="flex flex-col gap-4">
          <SubSectionUploader title="Valor 1" subSectionId="valor_1" />
          <SubSectionUploader title="Valor 2" subSectionId="valor_2" />
          <SubSectionUploader title="Valor 3" subSectionId="valor_3" />
          <SubSectionUploader title="Valor 4" subSectionId="valor_4" />
          <SubSectionUploader title="Valor 5" subSectionId="valor_5" />
          <SubSectionUploader title="Valor 6" subSectionId="valor_6" />
        </div>
      )}

      {selectedSection === "galeria" && (
        <div className="flex flex-col gap-4">
          <SubSectionUploader title="Actividad 1" subSectionId="actividad_1" />
          <SubSectionUploader title="Actividad 2" subSectionId="actividad_2" />
          <SubSectionUploader title="Actividad 3" subSectionId="actividad_3" />
          <SubSectionUploader title="Actividad 4" subSectionId="actividad_4" />
          <SubSectionUploader title="Actividad 5" subSectionId="actividad_5" />
          <SubSectionUploader title="Actividad 6" subSectionId="actividad_6" />
        </div>
      )}

      {/* Layout simple para las de una sola imagen */}
      {["hero", "sobre_mi", "albeh_alliance"].includes(selectedSection) && (
        <>
          <label className="block mb-2 text-[10px] font-black uppercase tracking-widest text-[#203565]">2. Archivo de Imagen</label>
          <div className="border-2 border-dashed border-[#C5A28C]/50 rounded-xl p-4 text-center mb-6 hover:bg-[#F4F0E8]/50 transition-colors cursor-pointer relative overflow-hidden group">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              ref={fileInputRef}
              aria-label="Selecciona una imagen para subir"
              title="Selecciona una imagen para subir"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            {!preview ? (
              <div className="py-6 md:py-8">
                <svg className="w-8 h-8 mx-auto mb-2 text-[#C5A28C] group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                <span className="text-xs font-bold text-[#203565] uppercase tracking-wide">Clic para seleccionar</span>
              </div>
            ) : (
              <img src={preview} alt="Preview" className="max-h-32 md:max-h-40 w-full object-cover rounded-lg shadow-sm" />
            )}
          </div>
          <button onClick={handleUpload} disabled={!preview || isLoading} className="w-full bg-[#0D1E3B] text-[#E5CCB3] font-black uppercase tracking-widest text-xs py-4 rounded-xl hover:bg-[#203565] transition-colors disabled:opacity-50 flex justify-center items-center gap-2 shadow-md shadow-[#0D1E3B]/20">
            {isLoading ? "Procesando..." : "Subir Imagen"}
          </button>
        </>
      )}
    </div>
  );
}