"use client";

import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { buildApiUrl } from "../config/api";

export default function LoginPage() {
  const navigate = useNavigate(); 
  
  const [mode, setMode] = useState<"login" | "register">("login");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const formRef = useRef<HTMLFormElement>(null);
  const errorTimeoutRef = useRef<number | null>(null);

  const parseApiError = async (res: Response) => {
    try {
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await res.json();
        return data?.message || `Error ${res.status}: ${res.statusText}`;
      }

      const text = await res.text();
      const cleanText = text.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
      if (cleanText) return cleanText.length > 200 ? `${cleanText.slice(0, 200)}...` : cleanText;
      return `Error ${res.status}: ${res.statusText}`;
    } catch (e) {
      // Fallback in case parsing itself fails
      return "Ocurrió un error al procesar la respuesta del servidor.";
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const formData = new FormData(e.currentTarget);
    
    try {
      const payload = mode === "login"
        ? {
            email: formData.get("email") as string,
            password: formData.get("password") as string,
          }
        : {
            username: formData.get("username") as string,
            email: formData.get("email") as string,
            password: formData.get("password") as string,
            age: Number(formData.get("age")),
            state: formData.get("state") as string, 
          };

      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      
      const res = await fetch(buildApiUrl(endpoint), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(await parseApiError(res));
      }

      const data = await res.json();
      if (mode === "login") {
        localStorage.setItem("vaktorn_token", data.token);
        localStorage.setItem("vaktorn_user", JSON.stringify(data.user));
        setStatus("success");
        setMessage("¡Acceso concedido! Redirigiendo...");
        setTimeout(() => { navigate("/"); }, 1500);
      } else {
        setStatus("success");
        setMessage("¡Cuenta creada con éxito! Ahora inicia sesión.");
        setTimeout(() => {
          formRef.current?.reset();
          setMode("login");
          setStatus("idle");
          setMessage("");
        }, 2500);
      }
    } catch (error: any) {
      setStatus("error");
      
      // FILTRO ESTRICTO: Interceptamos errores de red y "Failed to fetch"
      const errorString = (error?.message || "").toLowerCase();
      
      let friendlyMessage = "Ocurrió un error inesperado.";
      
      if (errorString.includes("failed to fetch") || errorString.includes("network error") || error instanceof TypeError) {
         friendlyMessage = "Servidor no disponible. Por favor, intenta de nuevo en unos minutos.";
      } else {
         friendlyMessage = error.message; 
      }

      setMessage(friendlyMessage);
      
      if (errorTimeoutRef.current) window.clearTimeout(errorTimeoutRef.current);
      errorTimeoutRef.current = window.setTimeout(() => {
        setStatus("idle");
        setMessage("");
      }, 5000);
    }
  };

  return (
    <main className="relative min-h-screen bg-[#0D1E3B] flex items-center justify-center p-6 font-mono selection:bg-[#C5A28C] selection:text-[#0D1E3B] overflow-hidden">
      
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#C5A28C_1px,transparent_1px),linear-gradient(to_bottom,#C5A28C_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#203565] blur-[120px] rounded-full opacity-50 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#C5A28C] blur-[150px] rounded-full opacity-10 pointer-events-none" />

      {/* Botón regresar al Inicio */}
      <Link to="/" className="absolute top-8 left-8 text-[#C5A28C] text-xs font-lato tracking-widest uppercase hover:text-[#F4F0E8] transition-colors z-20 flex items-center gap-2">
        <span className="text-lg">←</span> Volver al inicio
      </Link>

      {/* Contenedor principal ... */}
      <div className="relative z-10 w-full max-w-md">
        <div className="relative bg-[#0D1E3B]/80 backdrop-blur-2xl border border-[#203565] shadow-[0_0_50px_rgba(32,53,101,0.5)] p-8 md:p-10 rounded-2xl group">
          <span className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-[#C5A28C] transition-all duration-500 group-hover:w-8 group-hover:h-8" />
          <span className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-[#C5A28C] transition-all duration-500 group-hover:w-8 group-hover:h-8" />
          <span className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-[#C5A28C] transition-all duration-500 group-hover:w-8 group-hover:h-8" />
          <span className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-[#C5A28C] transition-all duration-500 group-hover:w-8 group-hover:h-8" />

          <div className="text-center mb-8">
            <h1 className="text-2xl font-black text-[#F4F0E8] uppercase tracking-wider">
              {mode === "login" ? "Acceso al Sistema" : "Nuevo Registro"}
            </h1>
            <p className="text-[#C5A28C] text-[10px] tracking-[0.3em] uppercase mt-2">
              {mode === "login" ? "Ingresa tus credenciales" : "Únete a la plataforma"}
            </p>
          </div>

          {message && (
            <div className={`mb-6 p-3 text-xs tracking-wide border-l-2 font-lato uppercase ${status === "error" ? "bg-red-900/20 text-red-400 border-red-500" : "bg-[#C5A28C]/10 text-[#C5A28C] border-[#C5A28C]"}`}>
              {status === "error" ? "⚠ ERROR: " : "✓ "}{message}
            </div>
          )}

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
            {mode === "register" && (
              <div className="animate-[reveal_0.3s_ease-out] space-y-5">
                <div className="relative">
                  <label className="block text-[#E5CCB3] text-[9px] tracking-[0.2em] uppercase mb-1">Nombre de Usuario</label>
                  <input type="text" name="username" required className="w-full bg-[#203565]/20 border border-[#203565] rounded-md px-4 py-3 text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C5A28C] focus:bg-[#203565]/40 transition-all" placeholder="Ej: ciudadano_123" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="block text-[#E5CCB3] text-[9px] tracking-[0.2em] uppercase mb-1">Edad</label>
                    <input type="number" name="age" required min="18" max="100" className="w-full bg-[#203565]/20 border border-[#203565] rounded-md px-4 py-3 text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C5A28C] focus:bg-[#203565]/40 transition-all" placeholder="18+" />
                  </div>
                  <div className="relative">
                    <label className="block text-[#E5CCB3] text-[9px] tracking-[0.2em] uppercase mb-1">Estado</label>
                    <input type="text" name="state" required className="w-full bg-[#203565]/20 border border-[#203565] rounded-md px-4 py-3 text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C5A28C] focus:bg-[#203565]/40 transition-all" placeholder="Edomex" />
                  </div>
                </div>
              </div>
            )}

            <div className="relative">
              <label className="block text-[#E5CCB3] text-[9px] tracking-[0.2em] uppercase mb-1">Correo Electrónico</label>
              <input type="email" name="email" required className="w-full bg-[#203565]/20 border border-[#203565] rounded-md px-4 py-3 text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C5A28C] focus:bg-[#203565]/40 transition-all" placeholder="correo@ejemplo.com" />
            </div>

            <div className="relative">
              <label className="block text-[#E5CCB3] text-[9px] tracking-[0.2em] uppercase mb-1">Contraseña</label>
              <input type="password" name="password" required className="w-full bg-[#203565]/20 border border-[#203565] rounded-md px-4 py-3 text-sm text-[#F4F0E8] focus:outline-none focus:border-[#C5A28C] focus:bg-[#203565]/40 transition-all" placeholder="••••••••" />
            </div>

            <button 
              type="submit" 
              disabled={status === "loading"}
              className="w-full mt-4 bg-[#C5A28C] text-[#0D1E3B] font-lato text-xs tracking-[0.2em] uppercase py-4 rounded-md hover:bg-[#F4F0E8] hover:shadow-[0_0_20px_rgba(197,162,140,0.4)] transition-all duration-300 flex justify-center items-center gap-2"
            >
              {status === "loading" ? <span className="animate-pulse">PROCESANDO...</span> : mode === "login" ? "AUTENTICAR" : "REGISTRAR"}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-[#203565] text-center">
            <p className="text-[#E5CCB3] text-xs">
              {mode === "login" ? "¿No tienes credenciales?" : "¿Ya tienes una cuenta?"}
            </p>
            <button 
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setStatus("idle");
                setMessage("");
              }}
              className="mt-2 text-[#C5A28C] text-xs font-lato tracking-[0.1em] uppercase hover:text-[#F4F0E8] hover:underline underline-offset-4 transition-all"
            >
              {mode === "login" ? "[ SOLICITAR ACCESO AQUÍ ]" : "[ INICIAR SESIÓN ]"}
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes reveal { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </main>
  );
}