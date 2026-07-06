import React from "react";

interface AuthHeaderProps {
  mode: "login" | "register";
}

export default function AuthHeader({ mode }: AuthHeaderProps) {
  return (
    <div className="text-center mb-8 relative z-10">
      <h1 className="text-2xl font-black text-[#0D1E3B] uppercase tracking-wider">
        {mode === "login" ? "Acceso al Sistema" : "Nuevo Registro"}
      </h1>
      <p className="text-[#203565] text-[10px] tracking-[0.3em] uppercase mt-2 font-lato">
        {mode === "login" ? "Ingresa tus credenciales" : "Únete a la plataforma"}
      </p>
    </div>
  );
}