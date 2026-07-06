import { useContext } from "react";
import { Ctx, type I18nCtx } from "./I18nContext";

export function useI18n(): I18nCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

export default useI18n;
