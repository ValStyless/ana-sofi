import React from "react";

// Interfaz para el tipado de TypeScript
export interface CausaType {
  sysId: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  layout: string;
}

// =========================================
// OPTIMIZACIÓN: SVGs Estáticos
// =========================================
export const ICONS = {
  violeta: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="9" r="6" />
      <path d="M12 15v7M9 19h6" />
    </svg>
  ),
  seguridad: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2 4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5zM9 12l2 2 4-4" />
    </svg>
  ),
  animal: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="14" r="4" />
      <circle cx="6.5" cy="10.5" r="2" />
      <circle cx="10" cy="5.5" r="2" />
      <circle cx="14" cy="5.5" r="2" />
      <circle cx="17.5" cy="10.5" r="2" />
    </svg>
  ),
  oportunidades: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 16.5c-1.5 1.26-2.5 3.19-2.5 5.5s3 1 5.5-.5L10.5 19M12 12c2.5-2.5 6-3 8.5-5.5s-1-6-3.5-3.5S14.5 9.5 12 12ZM9 15l3-3M9 19c-1.5 1.5-3.5 1-4.5 0s-1.5-3 0-4.5Z" />
    </svg>
  )
};

// =========================================
// OPTIMIZACIÓN: Estructura de Datos de Causas
// =========================================
export const CAUSAS_LIST: CausaType[] = [
  { 
    sysId: "SYS.01",
    title: "Espacios Violeta", 
    desc: "Creación de entornos protegidos y redes de apoyo integral para garantizar la integridad y el desarrollo pleno de las mujeres.",
    icon: ICONS.violeta,
    layout: "w-full md:w-[60%] self-start z-10",
  },
  { 
    sysId: "SYS.02",
    title: "Toluca Segura", 
    desc: "Implementación de estrategias comunitarias y preventivas para recuperar la tranquilidad en nuestras calles y colonias.",
    icon: ICONS.seguridad,
    layout: "w-full md:w-[50%] self-end md:-mt-24 z-20",
  },
  { 
    sysId: "SYS.03",
    title: "Defensa Animal", 
    desc: "Promoción de leyes, campañas de esterilización y rescate para garantizar el respeto y la vida digna de todos los animales.",
    icon: ICONS.animal,
    layout: "w-full md:w-[55%] self-start md:ml-12 md:-mt-16 z-30",
  },
  { 
    sysId: "SYS.04",
    title: "Oportunidades Reales", 
    desc: "Impulso a programas educativos y de emprendimiento para que los jóvenes construyan un futuro sólido y prometedor.",
    icon: ICONS.oportunidades,
    layout: "w-full md:w-[65%] self-end md:-mt-24 z-40 md:mr-8",
  },
];