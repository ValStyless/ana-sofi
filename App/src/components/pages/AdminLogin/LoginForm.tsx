import React, { useState } from "react";

interface LoginFormProps {
  status: "idle" | "loading" | "error";
  onSubmit: (email: string, password: string) => void;
}

export default function LoginForm({ status, onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(email, password);
  };

  return (
    <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
      <div className="relative">
        <label className="block text-[#E5CCB3]/70 font-lato text-[9px] tracking-[0.2em] uppercase mb-1.5 pl-1">
          Correo Electrónico Admin
        </label>
        <input 
          type="email" 
          value={email}
          onChange={e => setEmail(e.target.value)}
          required 
          className="w-full bg-[#203565]/30 border border-[#203565] rounded-md px-4 py-3.5 text-xs text-[#F4F0E8] focus:outline-none focus:border-[#C5A28C] focus:bg-[#203565]/60 transition-all shadow-inner"
          placeholder="admin@campana.politica" 
        />
      </div>

      <div className="relative">
        <label className="block text-[#E5CCB3]/70 font-lato text-[9px] tracking-[0.2em] uppercase mb-1.5 pl-1">
          Clave de Encriptación
        </label>
        <input 
          type="password" 
          value={password}
          onChange={e => setPassword(e.target.value)}
          required 
          className="w-full bg-[#203565]/30 border border-[#203565] rounded-md px-4 py-3.5 text-xs text-[#F4F0E8] focus:outline-none focus:border-[#C5A28C] focus:bg-[#203565]/60 transition-all shadow-inner"
          placeholder="••••••••••••" 
        />
      </div>

      <button 
        type="submit" 
        disabled={status === "loading"}
        className="w-full mt-4 bg-[#C5A28C] text-[#0D1E3B] font-black text-xs tracking-[0.25em] uppercase py-4 rounded-lg hover:bg-white transition-all duration-300 flex justify-center items-center gap-2 border border-[#C5A28C] shadow-lg disabled:opacity-40"
      >
        {status === "loading" ? "Procesando..." : "Sincronizar Panel"}
      </button>
    </form>
  );
}