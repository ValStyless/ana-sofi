import { useEffect, useState, useRef } from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal"; 
import { useSectionImage } from "../../hooks/useSectionImage"; // <--- Importamos tu gancho dinámico
import ValoresHeader from "./ValoresHeader";
import ValorCard from "./ValoresCard";
import { VALORES_LIST } from "./data";

export default function Valores() {
  const revealRef = useScrollReveal<HTMLElement>();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [, setIsSectionVisible] = useState(false);

  // Solicitamos asíncronamente las 6 imágenes utilizando los fallbacks estáticos locales
  const img1 = useSectionImage("valor_1", VALORES_LIST[0].img);
  const img2 = useSectionImage("valor_2", VALORES_LIST[1].img);
  const img3 = useSectionImage("valor_3", VALORES_LIST[2].img);
  const img4 = useSectionImage("valor_4", VALORES_LIST[3].img);
  const img5 = useSectionImage("valor_5", VALORES_LIST[4].img);
  const img6 = useSectionImage("valor_6", VALORES_LIST[5].img);

  // Agrupamos en una matriz ordenada
  const dynamicImages = [img1, img2, img3, img4, img5, img6];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionVisible(entry.isIntersecting);
      },
      { rootMargin: "100px 0px 100px 0px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const setRefs = (node: HTMLElement | null) => {
    revealRef.current = node;
    (sectionRef as any).current = node;
  };

  return (
    <section
      id="valores"
      ref={setRefs}
      className="relative py-24 md:py-32 bg-[#F4F0E8] overflow-hidden font-lato"
    >
      <div aria-hidden="true" className="absolute inset-0 z-0 opacity-40 pointer-events-none bg-[linear-gradient(to_right,#E5CCB3_1px,transparent_1px),linear-gradient(to_bottom,#E5CCB3_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <ValoresHeader />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-10 lg:gap-x-14">
          {VALORES_LIST.map((item, index) => (
            <ValorCard 
              key={item.id} 
              item={item} 
              index={index} 
              dynamicImg={dynamicImages[index]} // <--- Pasamos la imagen de la BD
            />
          ))}
        </div>
      </div>
    </section>
  );
}