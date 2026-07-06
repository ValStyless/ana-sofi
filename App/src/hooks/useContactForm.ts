import { useState, useEffect, useRef } from "react";
import { submitProposal } from "../services/proposals";

export function useContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (status === "sent") {
      const timer = setTimeout(() => setStatus("idle"), 6000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const fullName = (formData.get("nombre") as string) || "";
    const phone = (formData.get("telefono") as string) || "";
    const email = (formData.get("correo") as string) || "";
    const message = (formData.get("mensaje") as string) || "";
    
    const payload = {
      fullName,
      phone,
      email,
      message,
    };

    const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/;
    const phoneRegex = /^\d{10}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // 1. Validación de Nombre
    if (!fullName.trim()) {
      setStatus("idle");
      setErrorMessage("Por favor, ingresa tu nombre.");
      formRef.current?.querySelector<HTMLInputElement>("#nombre")?.focus();
      return;
    }

    if (!nameRegex.test(fullName.trim())) {
      setStatus("idle");
      setErrorMessage("El nombre solo puede contener letras y espacios.");
      formRef.current?.querySelector<HTMLInputElement>("#nombre")?.focus();
      return;
    }

    // 2. Validación de Teléfono
    if (!phone.trim()) {
      setStatus("idle");
      setErrorMessage("Por favor, ingresa tu número de teléfono.");
      formRef.current?.querySelector<HTMLInputElement>("#telefono")?.focus();
      return;
    }

    if (!phoneRegex.test(phone)) {
      setStatus("idle");
      setErrorMessage("Por favor, ingresa un número de teléfono válido a 10 dígitos.");
      formRef.current?.querySelector<HTMLInputElement>("#telefono")?.focus();
      return;
    }

    // 3. Validación de Correo Electrónico
    if (!email.trim()) {
      setStatus("idle");
      setErrorMessage("Por favor, ingresa tu correo electrónico.");
      formRef.current?.querySelector<HTMLInputElement>("#correo")?.focus();
      return;
    }

    if (!emailRegex.test(email.trim())) {
      setStatus("idle");
      setErrorMessage("Por favor, ingresa un correo electrónico válido (ejemplo@correo.com).");
      formRef.current?.querySelector<HTMLInputElement>("#correo")?.focus();
      return;
    }

    // 4. PROTECCIÓN REQUERIDA: Mensaje u opinión obligatoria
    if (!message.trim()) {
      setStatus("idle");
      setErrorMessage("Por favor, escribe un mensaje antes de enviar tu propuesta.");
      formRef.current?.querySelector<HTMLTextAreaElement>("#mensaje")?.focus();
      return;
    }

    // 5. Envío de datos al servidor
    try {
      await submitProposal(payload);
      setStatus("sent");
      formRef.current?.reset();
    } catch (error: any) {
      console.error(error);
      setStatus("idle");
      
      const errorCheck = (error?.message || "").toLowerCase();
      if (errorCheck.includes("failed to fetch") || errorCheck.includes("network error")) {
        setErrorMessage("Inténtalo de nuevo en unos minutos.");
      } else {
        setErrorMessage("Hubo un error al enviar tu propuesta. Inténtalo nuevamente.");
      }
    }
  };

  return { status, formRef, handleSubmit, errorMessage };
}