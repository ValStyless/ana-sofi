"use client";

import { useNavigate } from "react-router-dom";
import LoginHeader from "./LoginHeader";
import LoginAlert from "./LoginAlert";
import LoginForm from "./LoginForm";
import { useAdminAuth } from "../../../hooks/useAdminAuth";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { status, message, login } = useAdminAuth();

  // Envuelve la llamada para mantener la firma esperada por LoginForm
  const handleAdminLogin = async (email: string, password: string) => {
    try {
      await login(email, password);
      navigate("/admin/dashboard");
    } catch (err) {
      // el hook ya actualiza estado y message
    }
  };
  return (
    <main className="relative min-h-screen bg-[#0D1E3B] flex items-center justify-center p-6 font-mono selection:bg-[#C5A28C] selection:text-[#0D1E3B]">
      
      {/* Fondo técnico HUD agresivo */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#C5A28C_1px,transparent_1px),linear-gradient(to_bottom,#C5A28C_1px,transparent_1px)] bg-[size:30px_30px]" />
      
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#203565] blur-[120px] rounded-full opacity-50 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#C5A28C] blur-[150px] rounded-full opacity-10 pointer-events-none" />

      {/* Contenedor central de la Consola de Mando */}
      <div className="relative z-10 w-full max-w-sm animate-[reveal_0.3s_ease-out]">
        
        <div className="relative bg-[#0D1E3B]/80 backdrop-blur-2xl border-2 border-[#203565] shadow-[0_0_60px_rgba(32,53,101,0.7)] p-8 rounded-2xl group overflow-hidden">
          
          {/* Esquinas Técnicas Doradas */}
          <span className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-[#C5A28C]" />
          <span className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-[#C5A28C]" />

          <LoginHeader />
          
          <LoginAlert status={status} message={message} />
          
          <LoginForm status={status} onSubmit={handleAdminLogin} />

          <div className="relative z-10 mt-6 pt-5 border-t border-[#203565]/50 text-center">
            <p className="text-[9px] text-[#203565] uppercase tracking-widest leading-relaxed">
              Sistema de monitoreo VAKTORN v1.0. <br/> Acceso restringido. Uso interno.
            </p>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes reveal { 
          from { opacity: 0; transform: translateY(10px); } 
          to { opacity: 1; transform: translateY(0); } 
        }
      `}</style>
    </main>
  );
}