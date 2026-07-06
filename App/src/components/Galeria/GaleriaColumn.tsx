import React from "react";

interface ImageTile {
  src: string;
  h?: string; // altura/clase
  main?: boolean;
}

interface GaleriaColumnType {
  style: string;
  delay?: string | number;
  items: ImageTile[];
}

interface GaleriaColumnProps {
  col: GaleriaColumnType;
}

export default function GaleriaColumn({ col }: GaleriaColumnProps) {
  // Aseguramos que transitionDelay sea una cadena (p. ej. "200ms")
  const transitionDelay = col.delay === undefined
    ? undefined
    : typeof col.delay === "number"
      ? `${col.delay}ms`
      : String(col.delay);

  return (
    <div className={col.style} style={{ transitionDelay }}>
      {col.items.map((img: ImageTile, i: number) => (
        <figure 
          key={i} 
          className={`${img.h || ''} ${img.main ? 'border-2 border-white/50' : 'rounded-3xl border border-[#E5CCB3]/30'} overflow-hidden group shadow-lg`}
        >
          <img 
            src={img.src} 
            alt="Actividad comunitaria" 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
            loading="lazy" 
          />
        </figure>
      ))}
    </div>
  );
}