import React from "react";

interface AuthTogglerProps {
  mode: "login" | "register";
  onToggle: () => void;
}

export default function AuthToggler({ mode, onToggle }: AuthTogglerProps) {
  return (
    <div className="relative z-10 mt-8 pt-6 border-t border-[#203565]/10 text-center">
      <p className="text-[#203565] text-xs font-lato">
        {mode === "login" ? "¿No tienes una cuenta?" : "¿Ya tienes una cuenta?"}
      </p>
      <button 
        type="button"
        onClick={onToggle}
        className="mt-2 text-[#C5A28C] text-xs font-black tracking-[0.1em] uppercase hover:text-[#0D1E3B] hover:underline underline-offset-4 transition-all"
      >
        {mode === "login" ? "[ CREAR CUENTA ]" : "[ INICIAR SESIÓN ]"}
      </button>
    </div>
  );
}