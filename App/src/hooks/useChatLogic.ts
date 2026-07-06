import { useState, useEffect, useRef } from "react";
import { chatDictionary } from "./../components/ChatWidget/chatDictionary"; 

export interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
}

export function useChatLogic() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isAppReady, setIsAppReady] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const text = chatDictionary.es; 

  // Inicialización y Auto-Focus
  useEffect(() => {
    const timer = setTimeout(() => setIsAppReady(true), 1000); 
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ id: "welcome", sender: "bot", text: text.greeting, timestamp: new Date() }]);
    }
  }, [text.greeting]);

  // Scroll Automático
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Cerrar con Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Funciones de Acción
  const handleOptionClick = (value: string, label: string) => {
    if (isTyping) return;
    const userMsg: Message = { id: Math.random().toString(), sender: "user", text: label, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = text.responses[value as keyof typeof text.responses] || text.responses.default;
      const botMsg: Message = { id: Math.random().toString(), sender: "bot", text: botResponse, timestamp: new Date() };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userText = inputValue.trim();
    setInputValue("");

    const userMsg: Message = { id: Math.random().toString(), sender: "user", text: userText, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const query = userText.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      let responseKey: keyof typeof text.responses = "default";

      if (query.includes("mujer") || query.includes("violeta") || query.includes("feminismo") || query.includes("acoso") || query.includes("genero")) {
        responseKey = "mujeres";
      } else if (query.includes("animal") || query.includes("perro") || query.includes("gato") || query.includes("mascota") || query.includes("esterilizacion") || query.includes("calle")) {
        responseKey = "animales";
      } else if (query.includes("seguridad") || query.includes("policia") || query.includes("robo") || query.includes("asalto") || query.includes("paz")) {
        responseKey = "seguridad";
      } else if (query.includes("joven") || query.includes("educacion") || query.includes("beca") || query.includes("emprendedor") || query.includes("empleo")) {
        responseKey = "jovenes";
      } 
      
      // ---> DETECCIÓN EQUIPO (AGREGADA) <---
      else if (query.includes("equipo") || query.includes("unirme") || query.includes("formar parte") || query.includes("voluntario") || query.includes("sumarme")) {
        responseKey = "equipo";
      }
      
      else if (query.includes("red") || query.includes("facebook") || query.includes("instagram") || query.includes("tiktok") || query.includes("seguir")) {
        responseKey = "redes";
      } else if (query.includes("galeria") || query.includes("foto") || query.includes("imagen") || query.includes("evento") || query.includes("actividad")) {
        responseKey = "galeria";
      } else if (query.includes("registro") || query.includes("registrar") || query.includes("foro") || query.includes("sesion") || query.includes("plataforma")) {
        responseKey = "registro";
      } else if (query.includes("causa") || query.includes("propuesta") || query.includes("proyecto")) {
        responseKey = "causas";
      } else if (query.includes("quien") || query.includes("sofi") || query.includes("abogada") || query.includes("perfil")) {
        responseKey = "perfil";
      } else if (query.includes("valor") || query.includes("mandela") || query.includes("transparencia")) {
        responseKey = "valores";
      } else if (query.includes("contacto") || query.includes("correo") || query.includes("ayudar")) {
        responseKey = "contacto";
      } else if (query.includes("hola") || query.includes("buen") || query.includes("que tal") || query.includes("buenos")) {
        responseKey = "hello";
      }

      const botMsg: Message = { id: Math.random().toString(), sender: "bot", text: text.responses[responseKey], timestamp: new Date() };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1800);
  };

  const handleResetChat = () => {
    if (isTyping) return;
    setMessages([{ id: "welcome", sender: "bot", text: text.greeting, timestamp: new Date() }]);
  };

  return {
    isOpen, setIsOpen,
    messages,
    isTyping,
    inputValue, setInputValue,
    isAppReady,
    messagesEndRef, inputRef,
    handleOptionClick, handleSendMessage, handleResetChat,
    text
  };
}