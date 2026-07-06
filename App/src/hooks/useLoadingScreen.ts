import { useState, useEffect } from "react";

export function useLoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [faded, setFaded] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Aparece el texto después de 1.5 segundos
    const textTimer = setTimeout(() => setShowText(true), 1500);
    
    // Inicia el desvanecimiento (fade out) a los 4.2 segundos
    const fadeTimer = setTimeout(() => {
      setFaded(true);
      // Quita el componente del DOM completamente después de 800ms de desvanecerse
      setTimeout(() => setVisible(false), 800);
    }, 4200);

    // Limpieza de temporizadores para evitar fugas de memoria
    return () => {
      clearTimeout(textTimer);
      clearTimeout(fadeTimer);
    };
  }, []);

  return {
    visible,
    faded,
    showText,
  };
}