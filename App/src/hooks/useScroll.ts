import { useState, useEffect } from "react";

export function useScroll(threshold: number = 8) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    
    // Verificamos el scroll inicial al cargar
    onScroll(); 
    
    // Listener optimizado con passive: true para mejor rendimiento
    window.addEventListener("scroll", onScroll, { passive: true });
    
    // Limpieza
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}