import React from "react";
import { Message } from "../../hooks/useChatLogic";

export const ChatHeader = ({ text, onReset, onClose }: any) => (
  <div className="bg-[#0D1E3B] px-5 py-4 flex items-center justify-between border-b border-[#203565] shrink-0">
    <div className="flex items-center gap-3.5">
      <div className="relative">
        <div className="h-10 w-10 rounded-full bg-[#203565] border border-[#C5A28C]/30 flex items-center justify-center text-[#C5A28C]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        </div>
        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-[#0D1E3B]" />
      </div>
      <div className="text-left">
        <h3 className="text-sm font-bold text-[#C5A28C] uppercase tracking-wider leading-none">{text.botName}</h3>
        <p className="text-[10px] text-[#E5CCB3] font-medium tracking-wide mt-1.5 leading-none opacity-90">{text.botSub}</p>
      </div>
    </div>

    <div className="flex items-center gap-1">
      <button onClick={onReset} className="h-8 w-8 rounded-full flex items-center justify-center text-[#E5CCB3] hover:text-white hover:bg-[#203565] transition-colors" title="Reiniciar chat">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
        </svg>
      </button>
      <button onClick={onClose} className="h-8 w-8 rounded-full flex items-center justify-center text-[#E5CCB3] hover:text-white hover:bg-red-950 transition-colors" title="Cerrar chat">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  </div>
);

export const ChatMessageList = ({ messages, isTyping, messagesEndRef }: any) => (
  <div className="flex-1 p-5 overflow-y-auto space-y-5 bg-[#F4F0E8] scrollbar-thin scrollbar-thumb-[#E5CCB3] scrollbar-track-transparent">
    {messages.map((msg: Message) => (
      <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
        <div className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
          <div className={`max-w-[85%] px-4.5 py-3 rounded-2xl shadow-sm text-sm leading-relaxed ${
              msg.sender === "user" ? "bg-[#203565] text-white rounded-br-none" : "bg-white text-[#0D1E3B] rounded-bl-none border border-[#E5CCB3]"
            }`}>
            {msg.sender === "bot" ? (
              <p className="whitespace-pre-line text-left" dangerouslySetInnerHTML={{ __html: msg.text }} />
            ) : (
              <p className="whitespace-pre-line text-left">{msg.text}</p>
            )}
          </div>
          <span className="text-[10px] text-[#203565] opacity-60 mt-1.5 px-1">
            {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>
      </div>
    ))}

    {isTyping && (
      <div className="flex justify-start animation-fade-in">
        <div className="bg-white px-5 py-4 rounded-2xl rounded-bl-none border border-[#E5CCB3] shadow-sm flex gap-1.5 items-center">
          <span className="h-2 w-2 rounded-full bg-[#C5A28C] animate-bounce" style={{ animationDelay: "0ms" }} />
          <span className="h-2 w-2 rounded-full bg-[#C5A28C] animate-bounce" style={{ animationDelay: "150ms" }} />
          <span className="h-2 w-2 rounded-full bg-[#C5A28C] animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    )}
    <div ref={messagesEndRef} />
  </div>
);

export const ChatInputArea = ({ text, messages, isTyping, inputValue, setInputValue, onSubmit, onOptionClick, inputRef }: any) => (
  <div className="bg-white border-t border-[#E5CCB3] shrink-0">
    {messages.length > 0 && messages[messages.length - 1].sender === "bot" && !isTyping && (
      <div className="px-4 py-3 flex flex-wrap gap-2 justify-start border-b border-[#F4F0E8]">
        {text.options.map((opt: any) => (
          <button
            key={opt.value}
            onClick={() => onOptionClick(opt.value, opt.label)}
            className="text-xs font-semibold text-[#203565] border border-[#203565]/20 hover:border-[#C5A28C] px-3.5 py-2 rounded-full transition-all duration-300 bg-[#F4F0E8] hover:bg-[#E5CCB3] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 shadow-sm"
          >
            {opt.label}
          </button>
        ))}
      </div>
    )}

    <form onSubmit={onSubmit} className="p-3 flex gap-2.5 items-center">
      <input
        ref={inputRef} type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)}
        placeholder={text.placeholder}
        className="flex-1 bg-[#F4F0E8] border border-[#E5CCB3] focus:border-[#C5A28C] text-sm text-[#0D1E3B] placeholder:text-[#203565]/60 rounded-full px-5 py-3 focus:outline-none focus:ring-1 focus:ring-[#C5A28C] transition-all"
      />
      <button
        type="submit" disabled={!inputValue.trim() || isTyping}
        className="h-11 w-11 rounded-full bg-[#0D1E3B] text-[#C5A28C] flex items-center justify-center hover:bg-[#203565] active:scale-95 disabled:opacity-40 transition-all cursor-pointer shadow-md shrink-0"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="rotate-45 -translate-x-0.5 translate-y-0.5">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </button>
    </form>
  </div>
);