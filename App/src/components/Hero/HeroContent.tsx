import React from "react";
import Button from "../ui/Button";

export default function HeroContent() {
  return (
    <div className="lg:col-span-6 fade-up flex flex-col items-start">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-[10px] tracking-[0.3em] text-[#203565] font-lato uppercase font-lato">
          Liderazgo Joven, Compromiso Real
        </span>
        <span aria-hidden="true" className="w-2 h-2 bg-[#C5A28C] shadow-[0_0_8px_rgba(197,162,140,0.6)] animate-pulse" />
      </div>

   <h1 className="font-lato font-lato text-[#0D1E3B] leading-[0.95] tracking-tighter text-5xl sm:text-6xl md:text-[4.25rem] lg:text-[4.5rem] xl:text-[5rem] uppercase break-words">
  Ana Sofia
  <span className="block italic text-[#C5A28C] font-serif font-normal uppercase tracking-normal my-2">
    Ramírez
  </span>
</h1>

      <div aria-hidden="true" className="mt-8 mb-8 flex gap-1 h-1.5 w-full max-w-[220px] opacity-80">
        <div className="w-full bg-[#C5A28C]" />
        <div className="w-4 bg-[#0D1E3B]" />
        <div className="w-2 bg-[#203565]" />
        <div className="w-8 bg-[#0D1E3B]" />
        <div className="w-1 bg-[#C5A28C]" />
      </div>

      <p className="text-sm md:text-base leading-[1.6] text-[#203565] max-w-md font-lato font-medium text-justify">
        Una nueva generación comprometida con la seguridad, la participación ciudadana, el bienestar animal y la construcción de espacios seguros para todas las personas en Toluca.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Button className="flex items-center gap-2" as="a" href="#sobre-mi"> 
          <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[#C5A28C] inline-block" />
          Conoce mi historia
        </Button>
        <Button variant="secondary" as="a" href="#causas">
          Causas
        </Button>
      </div>
    </div>
  );
}