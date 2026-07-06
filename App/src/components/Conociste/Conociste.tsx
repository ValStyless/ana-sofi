"use client";

import { useScrollReveal } from "../../hooks/useScrollReveal"; 
import { useSurvey } from "../../hooks/useSurvey";
import ConocisteHeader from "./ConocisteHeader";
import SuccessMessage from "./SuccessMessage";
import SurveyOption from "./SurveyOption";
import { OPTIONS_DATA } from "./data";

export default function Conociste() {
  const ref = useScrollReveal<HTMLElement>();
  
  const { answered, showSuccess, handleOptionClick } = useSurvey();

  return (
    <section ref={ref} className="relative py-24 bg-white overflow-hidden border-y border-[#F4F0E8] font-lato">
      {/* Fondo estético sutil */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(13,30,59,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(13,30,59,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10 fade-up">
        
        <ConocisteHeader />

        {showSuccess && <SuccessMessage />}

        {/* Opciones interactivas de canales */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-14">
          {OPTIONS_DATA.map((option) => (
            <SurveyOption 
              key={option.id}
              option={option}
              answered={answered}
              onClick={handleOptionClick}
            />
          ))}
        </div>

      </div>

      <style>{`
        @keyframes reveal {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}