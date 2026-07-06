import { useEffect, useState } from "react";
import anaLogo from "../assets/ana-logo.ico";

// Objeto estático con los textos de navegación
const translation = {
  nav: {
    valores: "VALORES",
    causas: "CAUSAS",
    galeria: "GALERÍA",
    cta: "QUIERO ESCUCHARTE"
  }
};

// Interfaz para tipar correctamente la estructura de los enlaces
interface NavLink {
  href: string;
  label: string;
}

// Interfaz para definir las props que recibe el componente Navbar
interface NavbarProps {
  onOpenLogin: () => void;
}

export default function Navbar({ onOpenLogin }: NavbarProps) {
  // Estado para detectar si el usuario ha hecho scroll hacia abajo
  const [scrolled, setScrolled] = useState(false);
  
  // Estado para controlar si el menú móvil está abierto o cerrado
  const [open, setOpen] = useState(false);

  // Efecto que escucha el evento "scroll" en la ventana
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    
    // Verificamos el scroll inicial al cargar
    onScroll(); 
    
    // Agregamos el listener optimizado con passive: true para mejor rendimiento
    window.addEventListener("scroll", onScroll, { passive: true });
    
    // Limpieza del evento al desmontar el componente
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lista de enlaces a renderizar en el menú
  const links: NavLink[] = [
    { href: "#valores", label: translation.nav.valores },
    { href: "#causas", label: translation.nav.causas },
    { href: "#galeria", label: translation.nav.galeria }, 
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-[#0D1E3B] rounded-b-[2.5rem] border-b border-[#203565] ${
        scrolled ? "bg-[#0D1E3B]/95 backdrop-blur shadow-2xl" : ""
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 h-16 md:h-20 flex items-center justify-between gap-4">
        
        {/* LOGO */}
        <a href="#inicio" className="shrink-0 flex items-center">
          <img src={anaLogo} alt="Logo" className="h-8 md:h-10 w-auto object-contain" />
        </a>

        {/* ENLACES DE NAVEGACIÓN (Versión Escritorio) */}
        <ul className="hidden lg:flex items-center gap-10 font-lato">
          {links.map((l: NavLink) => (
            <li key={l.href} className="group relative py-1.5">
              <a href={l.href} className="tracking-[0.2em] text-[10px] font-lato text-[#F4F0E8] hover:text-[#C5A28C] transition-colors whitespace-nowrap block uppercase">
                {l.label}
              </a>
              {/* Línea decorativa inferior con animación hover */}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C5A28C] group-hover:w-full transition-all duration-300 ease-out" />
            </li>
          ))}
        </ul>

        {/* CONTENEDOR DE BOTONES Y MENÚ HAMBURGUESA */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 z-10">
          
          {/* BOTÓN "INICIAR SESIÓN" (Visible en escritorio / tablet) */}
          <button
            onClick={onOpenLogin}
            className="hidden sm:inline-flex items-center justify-center text-center tracking-[0.15em] sm:tracking-[0.2em] text-[9px] sm:text-[10px] font-lato font-lato px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-transparent border border-[#C5A28C] text-[#C5A28C] transition-all duration-300 cursor-pointer shadow-lg hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:scale-105 sm:hover:scale-110 active:scale-95"
          >
            INICIAR SESIÓN
          </button>

          {/* BOTÓN CTA "QUIERO ESCUCHARTE" */}
          <a href="#contacto" className="inline-flex items-center justify-center text-center tracking-[0.15em] sm:tracking-[0.2em] text-[9px] sm:text-[10px] font-lato font-lato px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-[#203565] text-[#F4F0E8] border border-[#E5CCB3]/10 transition-all duration-300 cursor-pointer shadow-lg hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:scale-105 sm:hover:scale-110 active:scale-95">
            {translation.nav.cta}
          </a>

          {/* BOTÓN HAMBURGUESA (Solo visible en móviles / pantallas pequeñas) */}
          <button 
            onClick={() => setOpen((v) => !v)} 
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 grid place-items-center rounded-xl bg-[#203565] text-[#F4F0E8] border border-[#E5CCB3]/10 transition-all duration-300 shadow-lg hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:scale-110"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d={open ? "M6 6l12 12M6 18L18 6" : "M3 6h18M3 12h18M3 18h18"}/>
            </svg>
          </button>

        </div>
      </nav>

      {/* MENÚ DESPLEGABLE (Versión Móvil) */}
      {open && (
        <div className="lg:hidden border-t border-[#203565] bg-[#0D1E3B] rounded-b-[2.5rem] shadow-xl overflow-hidden">
          <ul className="px-8 py-6 flex flex-col gap-4 font-lato">
            
            {links.map((l: NavLink) => (
              <li key={l.href}>
                <a 
                  href={l.href} 
                  onClick={() => setOpen(false)} 
                  className="block tracking-[0.25em] text-[11px] font-lato text-[#F4F0E8] hover:text-[#C5A28C] py-2 transition-colors uppercase"
                >
                  {l.label}
                </a>
              </li>
            ))}

            {/* BOTÓN "INICIAR SESIÓN" DENTRO DEL MENÚ MÓVIL */}
            {/* Solo se muestra en pantallas muy pequeñas, ya que a partir de "sm" el botón normal ya cabe en el nav */}
            <li className="mt-2 pt-4 border-t border-[#203565] sm:hidden">
              <button
                onClick={() => {
                  setOpen(false); // Cierra el menú al presionar
                  onOpenLogin();  // Dispara el modal
                }}
                className="block w-full text-left tracking-[0.25em] text-[11px] font-lato text-[#C5A28C] hover:text-[#F4F0E8] py-2 transition-colors uppercase"
              >
                &gt; INICIAR SESIÓN
              </button>
            </li>

          </ul>
        </div>
      )}
    </header>
  );
}