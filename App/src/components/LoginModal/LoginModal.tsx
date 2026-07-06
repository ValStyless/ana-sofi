"use client";

import { useAuthModal } from "../../hooks/useAuthModal"; 
import AuthHeader from "./AuthHeader";
import AuthAlert from "./AuthAlert";
import AuthForm from "./AuthForm";
import AuthToggler from "./AuthToggler";

interface LoginModalProps {
  onClose: () => void;
}

export default function LoginModal({ onClose }: LoginModalProps) {
  const {
    mode, setMode, status, message, age, setAge, setStatus, setMessage, formRef, incrementAge, decrementAge, handleSubmit,
  } = useAuthModal(onClose);

  const handleToggleMode = () => {
    setMode(mode === "login" ? "register" : "login");
    setStatus("idle");
    setMessage("");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0D1E3B]/60 backdrop-blur-sm font-lato selection:bg-[#C5A28C] selection:text-[#0D1E3B]">
      <div className="relative z-10 w-full max-w-md animate-[reveal_0.3s_ease-out]">
        <div className="relative bg-white border border-[#203565]/20 shadow-[0_20px_50px_rgba(13,30,59,0.2)] p-8 md:p-10 rounded-2xl group overflow-hidden">
          
          {/* Fondo de rejilla y Esquinas */}
          <div aria-hidden="true" className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#0D1E3B_1px,transparent_1px),linear-gradient(to_bottom,#0D1E3B_1px,transparent_1px)] bg-[size:30px_30px]" />
          <span aria-hidden="true" className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-[#C5A28C] transition-all duration-500 group-hover:w-8 group-hover:h-8" />
          <span aria-hidden="true" className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-[#C5A28C] transition-all duration-500 group-hover:w-8 group-hover:h-8" />

          {/* Botón cerrar */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center text-[#203565]/50 hover:text-[#0D1E3B] hover:bg-[#F4F0E8] rounded-full transition-all"
            aria-label="Cerrar modal"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          <AuthHeader mode={mode} />
          
          <AuthAlert status={status} message={message} />
          
          <AuthForm 
            mode={mode}
            status={status}
            age={age}
            setAge={setAge}
            incrementAge={incrementAge}
            decrementAge={decrementAge}
            formRef={formRef}
            handleSubmit={handleSubmit}
          />

          <AuthToggler mode={mode} onToggle={handleToggleMode} />

        </div>
      </div>
      
      {/* Estilos CSS Inyectados */}
      <style>{`
        @keyframes reveal { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        
        input[type=number]::-webkit-inner-spin-button, 
        input[type=number]::-webkit-outer-spin-button { 
          -webkit-appearance: none; 
          margin: 0; 
        }
        input[type=number] {
          -moz-appearance: textfield;
        }

        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #F4F0E8; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #C5A28C; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #0D1E3B; }
      `}</style>
    </div>
  );
}