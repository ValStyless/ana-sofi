"use client";

import { useLoadingScreen } from "../hooks/useLoadingScreen";

import logoImg from "../assets/logo.png";

type LoadingScreenProps = {
  visible?: boolean;
  faded?: boolean;
  showText?: boolean;
};

export default function LoadingScreen(props: LoadingScreenProps) {
  // Si el padre no pasa props, usamos el hook local
  const internal = useLoadingScreen();
  const visible = props.visible ?? internal.visible;
  const faded = props.faded ?? internal.faded;
  const showText = props.showText ?? internal.showText;

  // Si el tiempo de carga terminó y debe desmontarse, retornamos null
  if (!visible) return null;

  return (
    <div className={`fixed inset-0 z-[100] bg-[#F4F0E8] flex items-center justify-center transition-opacity duration-800 ${faded ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
      <div className="flex flex-col items-center gap-8">
        
        {/* Imagen del Logo */}
        <div className="animate-reveal">
          <img 
            src={logoImg} 
            alt="Logo Ana Sofia" 
            className="w-32 h-auto object-contain"
          />
        </div>

        {/* Nombre y Título */}
        <div className={`flex flex-col items-center gap-3 transition-all duration-700 ${showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <h1 className="font-serif text-5xl md:text-6xl text-[#0D1E3B] font-normal tracking-tight">
            Ana Sofi
          </h1>
          <div className="h-px w-32 bg-[#C5A28C]" />
          <p className="text-sm tracking-[0.3em] text-[#C5A28C] font-lato">
            LIDERAZGO JOVEN
          </p>
        </div>
      </div>

      {/* Estilos CSS inyectados para las animaciones */}
      <style>{`
        .animate-reveal {
          animation: reveal 1.5s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }
        @keyframes reveal {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}