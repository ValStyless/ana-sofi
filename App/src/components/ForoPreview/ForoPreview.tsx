"use client";

import { useForumPreview } from "../../hooks/useForumPreview"; 
import ThreadCard from "./ThreadCard";
import ForoCTA from "./ForoCTA";
import { ThreadType } from "./types";

interface ForoPreviewProps {
  onOpenLogin: () => void;
}

export default function ForoPreview({ onOpenLogin }: ForoPreviewProps) {
  const { threads, loading } = useForumPreview();

  return (
    <section id="foro-preview" className="py-24 bg-white font-lato relative overflow-hidden text-[#0D1E3B]">
      {/* Fondo técnico decorativo */}
      <div aria-hidden="true" className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#0D1E3B_1px,transparent_1px),linear-gradient(to_bottom,#0D1E3B_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 animate-[reveal_0.5s_ease-out]">
        
        {/* Encabezado */}
        <div className="text-center mb-16">
          <span className="text-[#C5A28C] text-[10px] tracking-[0.4em] uppercase font-black block mb-2">
            Comunidad Activa
          </span>
          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-wider">
            Foro de Discusión
          </h2>
          <div aria-hidden="true" className="w-12 h-[3px] bg-[#C5A28C] mx-auto mt-4" />
          <p className="text-xs text-[#203565]/80 mt-4 max-w-md mx-auto uppercase tracking-wide font-lato">
            Lee los debates y propuestas de la ciudadanía sobre el futuro de nuestra región.
          </p>
        </div>

        {/* Gestor de Estados: Carga, Vacío o Contenido */}
        {loading ? (
          <div className="text-center py-12 animate-pulse font-lato tracking-widest text-xs uppercase text-[#203565]">
            Sincronizando hilos de discusión del servidor...
          </div>
        ) : threads.length === 0 ? (
          <div className="text-center py-12 border border-[#203565]/10 rounded-2xl bg-[#F4F0E8]/30">
            <p className="text-xs uppercase font-lato text-[#203565]">
              No hay hilos de discusión abiertos en este momento.
            </p>
          </div>
        ) : (
          <div className="space-y-4 mb-14">
            {threads.map((thread: ThreadType) => (
              <ThreadCard 
                key={thread.id} 
                thread={thread} 
                onClick={onOpenLogin} 
              />
            ))}
          </div>
        )}

        {/* CTA final */}
        <ForoCTA onOpenLogin={onOpenLogin} />
        
      </div>

      <style>{`
        @keyframes reveal { 
          from { opacity: 0; transform: translateY(10px); } 
          to { opacity: 1; transform: translateY(0); } 
        }
      `}</style>
    </section>
  );
}