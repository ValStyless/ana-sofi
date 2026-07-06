import { useState } from "react";

import { buildApiUrl } from "../config/api";

const API_URL = buildApiUrl("");

export function useSurvey() {
  const [answered, setAnswered] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleOptionClick = (channelId: string) => {
    if (answered) return;

    setAnswered(true);
    setShowSuccess(true);

    // Envío asíncrono en segundo plano; no bloqueamos la UI
    (async () => {
      try {
        await fetch(`${API_URL}/misc/survey`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ channel: channelId }),
        });
      } catch (error) {
        console.error("Error al registrar la encuesta en la base de datos:", error);
      }

      try {
        const r = await fetch(`${API_URL}/misc/survey/counts`);
        if (r.ok) {
          const d = await r.json();
          // Por ahora no almacenamos los conteos en estado; reserva para futuras mejoras
          void d;
        }
      } catch (error) {
        // Silencioso
      }
    })();
  };

  return { answered, showSuccess, handleOptionClick, setAnswered, setShowSuccess } as const;
}
