// src/context/I18nContext.tsx
import { createContext, useEffect, useState, useContext, type ReactNode } from "react";
import { translations, type Dict } from "../i18n/translations";

export interface I18nCtx {
  lang: string;
  t: Dict;
}

export const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  // Simplificado al extremo: ya no se requiere togglear a inglés según especificación
  const [lang] = useState<"es">("es");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <Ctx.Provider value={{ lang, t: translations[lang] }}>
      {children}
    </Ctx.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}