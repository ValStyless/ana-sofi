import { useState } from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal"; 
import ContentViewer from "./ContentViewer";
import ProfileImage from "./ProfileImage";

export default function SobreMi() {
  const ref = useScrollReveal<HTMLElement>();
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    /* CAMBIO DE FONDO: Ahora el lienzo principal es el tono claro #F4F0E8 */
    <section 
      id="sobre-mi" 
      ref={ref} 
      className="relative py-28 md:py-36 bg-[#F4F0E8] overflow-hidden min-h-screen flex items-center justify-center font-lato selection:bg-[#0D1E3B] selection:text-[#F4F0E8]"
    >
      {/* INGENIERÍA DE TRANSICIÓN CROMÁTICA 100% CÁLIDA */}
      <style>{`
        @keyframes networkGrid {
          0% { background-position: 0px 0px; }
          100% { background-position: 60px 60px; }
        }
        @keyframes pulseNode {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.3); }
        }
        
        /* Ondas de luz ambiental exclusivamente cálidas (Oro y Beige) */
        @keyframes warmLuxuryShift {
          0% {
            background: radial-gradient(circle at 15% 20%, rgba(197, 162, 140, 0.25) 0%, transparent 50%),
                        radial-gradient(circle at 85% 85%, rgba(229, 204, 179, 0.35) 0%, transparent 60%);
          }
          50% {
            background: radial-gradient(circle at 80% 25%, rgba(229, 204, 179, 0.4) 0%, transparent 55%),
                        radial-gradient(circle at 25% 75%, rgba(197, 162, 140, 0.2) 0%, transparent 50%);
          }
          100% {
            background: radial-gradient(circle at 15% 20%, rgba(197, 162, 140, 0.25) 0%, transparent 50%),
                        radial-gradient(circle at 85% 85%, rgba(229, 204, 179, 0.35) 0%, transparent 60%);
          }
        }

        /* Rejilla técnica adaptada a tonos cobrizos suaves */
        .bg-animated-grid {
          background-image: linear-gradient(rgba(197, 162, 140, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(197, 162, 140, 0.1) 1px, transparent 1px);
          background-size: 65px 65px;
          animation: networkGrid 30s linear infinite;
        }

        .bg-fluid-glow {
          animation: warmLuxuryShift 12s ease-in-out infinite;
        }
      `}</style>

      {/* CANVAS DE FONDO LUMINOSO */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Rejilla estructural fina */}
        <div className="absolute inset-0 bg-animated-grid" />
        
        {/* Capa de movimiento líquido de oro y beige */}
        <div className="absolute inset-0 bg-fluid-glow" />
        
        {/* Micro-Nodos de enfoque */}
        <div className="absolute top-[25%] left-[10%] w-1.5 h-1.5 bg-[#C5A28C] rounded-full animate-[pulseNode_5s_infinite]" />
        <div className="absolute bottom-[20%] right-[15%] w-2 h-2 bg-[#E5CCB3] rounded-full animate-[pulseNode_4s_infinite_1s]" />

        {/* Viñeta perimetral clara para suavizar los bordes con el fondo #F4F0E8 */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F0E8] via-transparent to-[#F4F0E8] opacity-90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 w-full">

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <ContentViewer activeTab={activeTab} setActiveTab={setActiveTab} />
          <ProfileImage />
        </div>
      </div>
    </section>
  );
}