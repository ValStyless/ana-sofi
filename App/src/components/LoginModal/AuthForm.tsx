import React from "react";
import ZoneSelector from "./ZoneSelector";

interface AuthFormProps {
  mode: "login" | "register";
  status: "idle" | "loading" | "error" | "success" | string;
  age: number;
  setAge: (age: number) => void;
  incrementAge: () => void;
  decrementAge: () => void;
  formRef: React.RefObject<HTMLFormElement>;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export default function AuthForm({
  mode, status, age, setAge, incrementAge, decrementAge, formRef, handleSubmit
}: AuthFormProps) {
  return (
    /* CLAVE AQUÍ: Se agrega noValidate para bloquear los globos del navegador */
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative z-10 space-y-5">
      {mode === "register" && (
        <div className="animate-[reveal_0.3s_ease-out] space-y-5">
          <div className="relative">
            <label className="block text-[#203565] font-lato text-[9px] tracking-[0.2em] uppercase mb-1">Nombre de Usuario</label>
            <input type="text" name="username" required className="w-full bg-[#F4F0E8]/50 border border-[#203565]/20 rounded-md px-4 py-3 text-sm text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] focus:bg-white transition-all shadow-sm" placeholder="Ej: Juan Pérez" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <label className="block text-[#203565] font-lato text-[9px] tracking-[0.2em] uppercase mb-1">Edad</label>
              <div className="relative flex items-center w-full bg-[#F4F0E8]/50 border border-[#203565]/20 rounded-md transition-all shadow-sm focus-within:bg-white focus-within:border-[#C5A28C]">
                <button type="button" onClick={decrementAge} className="px-3 h-full text-[#203565] hover:text-[#0D1E3B] hover:bg-[#C5A28C]/20 transition-colors font-lato border-r border-[#203565]/10">-</button>
                <input 
                  type="number" 
                  name="age" 
                  required 
                  min="18" 
                  max="100" 
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full text-center bg-transparent py-3 text-sm text-[#0D1E3B] focus:outline-none hide-arrows" 
                />
                <button type="button" onClick={incrementAge} className="px-3 h-full text-[#203565] hover:text-[#0D1E3B] hover:bg-[#C5A28C]/20 transition-colors font-lato border-l border-[#203565]/10">+</button>
              </div>
            </div>
            
            <ZoneSelector />
          </div>
        </div>
      )}

      <div className="relative">
        <label className="block text-[#203565] font-lato text-[9px] tracking-[0.2em] uppercase mb-1">Correo Electrónico</label>
        <input type="email" name="email" required className="w-full bg-[#F4F0E8]/50 border border-[#203565]/20 rounded-md px-4 py-3 text-sm text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] focus:bg-white transition-all shadow-sm" placeholder="correo@ejemplo.com" />
      </div>

      <div className="relative">
        <label className="block text-[#203565] font-lato text-[9px] tracking-[0.2em] uppercase mb-1">Contraseña</label>
        <input type="password" name="password" required className="w-full bg-[#F4F0E8]/50 border border-[#203565]/20 rounded-md px-4 py-3 text-sm text-[#0D1E3B] focus:outline-none focus:border-[#C5A28C] focus:bg-white transition-all shadow-sm" placeholder="••••••••" />
      </div>

      <button 
        type="submit" 
        disabled={status === "loading"}
        className="w-full mt-4 bg-[#0D1E3B] text-[#F4F0E8] font-lato text-xs tracking-[0.2em] uppercase py-4 rounded-md hover:bg-[#203565] hover:shadow-lg transition-all duration-300 flex justify-center items-center gap-2 border border-[#0D1E3B]"
      >
        {status === "loading" ? <span className="animate-pulse text-[#C5A28C]">PROCESANDO...</span> : mode === "login" ? "INGRESAR" : "REGISTRAR"}
      </button>
    </form>
  );
}