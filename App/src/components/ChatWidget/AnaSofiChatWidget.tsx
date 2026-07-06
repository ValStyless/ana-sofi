import React from "react";
import { useChatLogic } from "../../hooks/useChatLogic";
import { ChatHeader, ChatMessageList, ChatInputArea } from "./../../components/ChatWidget/ChatUI";

export default function AnaSofiChatWidget() {
  const logic = useChatLogic();

  return (
    <div className={`fixed bottom-6 right-6 z-[100] font-sans transition-all duration-500 ease-out ${
      logic.isAppReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
    }`}>
      
      {/* Botón Flotante */}
      <button
        onClick={() => logic.setIsOpen(true)}
        className={`h-16 w-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-white/20 bg-[#C5A28C] text-[#0D1E3B] absolute bottom-0 right-0 ${
          logic.isOpen ? "opacity-0 scale-50 pointer-events-none" : "opacity-100 scale-100"
        }`}
        aria-label="Abrir chat de ayuda"
      >
        <div className="relative">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          {logic.messages.length <= 1 && (
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#0D1E3B] border-2 border-[#C5A28C] animate-pulse" />
          )}
        </div>
      </button>

      {/* Ventana de Chat */}
      <div className={`absolute bottom-0 right-0 w-[92vw] sm:w-[400px] h-[600px] max-h-[80vh] bg-[#F4F0E8] rounded-2xl shadow-[0_15px_50px_-10px_rgba(13,30,59,0.3)] border border-[#E5CCB3] flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${
        logic.isOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-75 pointer-events-none"
      }`}>
        
        <ChatHeader 
          text={logic.text} 
          onReset={logic.handleResetChat} 
          onClose={() => logic.setIsOpen(false)} 
        />

        <ChatMessageList 
          messages={logic.messages} 
          isTyping={logic.isTyping} 
          messagesEndRef={logic.messagesEndRef} 
        />

        <ChatInputArea 
          text={logic.text}
          messages={logic.messages}
          isTyping={logic.isTyping}
          inputValue={logic.inputValue}
          setInputValue={logic.setInputValue}
          onSubmit={logic.handleSendMessage}
          onOptionClick={logic.handleOptionClick}
          inputRef={logic.inputRef}
        />

      </div>
      
      {/* Estilos Globales del Chat */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animation-fade-in { animation: fade-in 0.3s ease-out forwards; }
        .scrollbar-thin::-webkit-scrollbar { width: 6px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background-color: #E5CCB3; border-radius: 3px; }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover { background-color: #C5A28C; }
      `}</style>
    </div>
  );
}