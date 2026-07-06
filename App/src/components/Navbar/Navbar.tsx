"use client";

import { useState } from "react";
import { useScroll } from "../../hooks/useScroll"; // Importa tu nuevo Hook
import DesktopMenu from "./DesktopMenu";
import ActionButtons from "./ActionButtons";
import MobileMenu from "./MobileMenu";

interface NavbarProps {
  onOpenLogin: () => void;
}

export default function Navbar({ onOpenLogin }: NavbarProps) {
  // Usamos nuestro Hook personalizado para saber si hizo scroll (pasando el límite de 8px)
  const scrolled = useScroll(8);
  
  // Estado para el menú móvil
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-[#0D1E3B] rounded-b-[2.5rem] border-b border-[#203565] ${
        scrolled ? "bg-[#0D1E3B]/95 backdrop-blur shadow-2xl" : ""
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 h-16 md:h-20 flex items-center justify-between gap-4">
        
        {/* LOGO */}
        <a href="#inicio" className="shrink-0 flex items-center">
          <img src="/ana-logo.ico" alt="Logo" className="h-8 md:h-10 w-auto object-contain" />
        </a>

        {/* Enlaces de Escritorio */}
        <DesktopMenu />

        {/* Botones de Acción (Login, CTA, Hamburguesa) */}
        <ActionButtons 
          onOpenLogin={onOpenLogin} 
          open={open} 
          setOpen={setOpen} 
        />

      </nav>

      {/* Menú Desplegable Móvil */}
      <MobileMenu 
        open={open} 
        setOpen={setOpen} 
        onOpenLogin={onOpenLogin} 
      />
    </header>
  );
}