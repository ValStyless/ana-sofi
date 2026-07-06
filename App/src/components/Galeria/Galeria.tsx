import { useScrollReveal } from "../../hooks/useScrollReveal"; 
import { useSectionImage } from "../../hooks/useSectionImage"; 
import GaleriaHeader from "./GaleriaHeader";
import GaleriaItem from "./GaleriaItem"; 
import { GALLERY_ITEMS } from "./data";

export default function Galeria() {
  const ref = useScrollReveal<HTMLElement>();

  // Consumo síncrono/asíncrono de los 6 slots dinámicos de tu API
  const img1 = useSectionImage("actividad_1", GALLERY_ITEMS[0].fallbackSrc);
  const img2 = useSectionImage("actividad_2", GALLERY_ITEMS[1].fallbackSrc);
  const img3 = useSectionImage("actividad_3", GALLERY_ITEMS[2].fallbackSrc);
  const img4 = useSectionImage("actividad_4", GALLERY_ITEMS[3].fallbackSrc);
  const img5 = useSectionImage("actividad_5", GALLERY_ITEMS[4].fallbackSrc);
  const img6 = useSectionImage("actividad_6", GALLERY_ITEMS[5].fallbackSrc);

  const dynamicImages = [img1, img2, img3, img4, img5, img6];

  return (
    <section 
      id="galeria" 
      ref={ref} 
      className="relative py-20 md:py-32 bg-[#F4F0E8] overflow-hidden flex flex-col justify-center min-h-screen font-lato selection:bg-[#0D1E3B] selection:text-white"
    >
      {/* Fondo de líneas técnicas */}
      <div aria-hidden="true" className="absolute inset-0 z-0 opacity-30 pointer-events-none bg-[linear-gradient(to_right,#E5CCB3_1px,transparent_1px),linear-gradient(to_bottom,#E5CCB3_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div aria-hidden="true" className="absolute top-0 right-0 w-1/3 h-full bg-[#E5CCB3]/20 skew-x-12 translate-x-20 pointer-events-none" />

      {/* Títulos */}
      <GaleriaHeader />

      {/* Grid Bento de 4 Columnas */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 auto-rows-[140px] md:auto-rows-[180px] grid-flow-dense">
          {GALLERY_ITEMS.map((item, index) => (
            <GaleriaItem 
              key={item.id} 
              item={item} 
              activeSrc={dynamicImages[index]} 
            />
          ))}
        </div>

      </div>
    </section>
  );
}