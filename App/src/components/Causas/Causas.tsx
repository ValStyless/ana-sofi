import { useScrollReveal } from "../../hooks/useScrollReveal"; 
import CausaCard from "./CausaCard";
import { CAUSAS_LIST } from "./data";

export default function Causas() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section 
      id="causas" 
      ref={ref} 
      className="relative py-24 md:py-32 bg-[#0D1E3B] overflow-hidden flex flex-col items-center font-lato"
    >
      {/* Fondo técnico con mallas analíticas y aceleración de hardware */}
      <div aria-hidden="true" className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[linear-gradient(to_right,#203565_1px,transparent_1px),linear-gradient(to_bottom,#203565_1px,transparent_1px)] bg-[size:50px_50px] transform md:rotate-3 md:scale-110 origin-center will-change-transform" />
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-gradient-to-b from-[#0D1E3B] via-transparent to-[#0D1E3B] pointer-events-none" />

      {/* Línea de eje central decorativa */}
      <div aria-hidden="true" className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#203565] to-transparent z-0">
        <div className="w-1 h-32 bg-[#C5A28C] blur-sm absolute top-1/4 -left-[1.5px] animate-[ping_4s_linear_infinite]" />
      </div>

      <div className="relative z-10 max-w-6xl w-full px-6 sm:px-8">
        
        {/* Cabecera de la Sección */}
        <div className="mb-20 fade-up text-center flex flex-col items-center">
          <h2 className="font-lato text-[#F4F0E8] leading-none tracking-widest text-5xl md:text-7xl uppercase drop-shadow-[0_5px_15px_rgba(32,53,101,0.8)]">
            Causas <span className="text-[#C5A28C] border-b-4 border-[#C5A28C]">que nos unen </span>
          </h2>
        </div>

        {/* Listado asimétrico de causas */}
        <div className="flex flex-col gap-8 md:gap-0 relative">
          {CAUSAS_LIST.map((causa, index) => (
            <CausaCard key={causa.sysId} causa={causa} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}