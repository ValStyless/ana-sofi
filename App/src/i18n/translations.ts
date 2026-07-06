// src/i18n/translations.ts
export const translations = {
  es: {
    nav: {
      causas: "CAUSAS",
      valores: "MIS VALORES",
      galeria: "GALERÍA",
      propuesta: "SOBRE MÍ",
      contacto: "QUIERO ESCUCHARTE",
      cta: "QUIERO ESCUCHARTE",
      
    }
  }
} as const;

export type Lang = "es"; // Modificado de forma limpia tras remover código muerto
export type Dict = typeof translations["es"];