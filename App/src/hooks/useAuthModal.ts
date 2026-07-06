import { useState, useRef, useEffect } from "react";
import { login, register } from "../services/auth";

export function useAuthModal(onClose: () => void) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [age, setAge] = useState<number>(18);
  const formRef = useRef<HTMLFormElement>(null);

  const incrementAge = () => setAge(prev => Math.min(100, prev + 1));
  const decrementAge = () => setAge(prev => Math.max(18, prev - 1));

  useEffect(() => {
    setStatus("idle");
    setMessage("");
  }, [mode]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const formData = new FormData(e.currentTarget);
    const email = (formData.get("email") as string) || "";
    const password = (formData.get("password") as string) || "";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let zone = "";

    // 1. VALIDACIONES LOCALES (Antes de golpear al servidor)
    if (mode === "register") {
      const fullName = (formData.get("username") as string) || "";
      const zoneEntry = formData.get("zone");
      zone = typeof zoneEntry === "string"
        ? zoneEntry.trim()
        : zoneEntry
          ? String(zoneEntry).trim()
          : "";

      const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/;

      if (!fullName.trim()) {
        setStatus("error");
        setMessage("Por favor, ingresa tu nombre de usuario.");
        formRef.current?.querySelector<HTMLInputElement>("input[name='username']")?.focus();
        return;
      }

      if (!nameRegex.test(fullName.trim())) {
        setStatus("error");
        setMessage("El nombre solo puede contener letras y espacios.");
        formRef.current?.querySelector<HTMLInputElement>("input[name='username']")?.focus();
        return;
      }

      if (!zone) {
        setStatus("error");
        setMessage("Por favor selecciona una zona antes de continuar.");
        return;
      }
    }

    if (!email.trim()) {
      setStatus("error");
      setMessage("Por favor, ingresa tu correo electrónico.");
      formRef.current?.querySelector<HTMLInputElement>("input[name='email']")?.focus();
      return;
    }

    if (!emailRegex.test(email.trim())) {
      setStatus("error");
      setMessage("Por favor, ingresa un correo electrónico válido (ejemplo@correo.com).");
      formRef.current?.querySelector<HTMLInputElement>("input[name='email']")?.focus();
      return;
    }

    if (!password) {
      setStatus("error");
      setMessage("Por favor, ingresa tu contraseña.");
      formRef.current?.querySelector<HTMLInputElement>("input[name='password']")?.focus();
      return;
    }

    // 2. PETICIÓN ASÍNCRONA (Manejo inteligente de respuestas del backend)
    try {
      if (mode === "login") {
        const payload = {
          email: email.trim(),
          password: password,
        };
        const data = await login(payload);
        
        localStorage.setItem("vaktorn_token", data.token);
        localStorage.setItem("vaktorn_user", JSON.stringify(data.user));

        setStatus("success");
        setMessage("¡Acceso concedido!");

        setTimeout(() => {
          onClose();
          if (data.user.role === "admin") {
            window.location.href = "/admin";
          } else {
            window.location.href = "/foro";
          }
        }, 1500);
      } else {
        const payload = {
          username: (formData.get("username") as string).trim(),
          email: email.trim(),
          password: password,
          age,
          zone,
        };

        await register(payload);

        setStatus("success");
        setMessage("¡Cuenta creada con éxito! Ahora inicia sesión.");

        setTimeout(() => {
          formRef.current?.reset();
          setAge(18);
          setMode("login");
        }, 2500);
      }
    } catch (error: any) {
      setStatus("error");
      
      // Extraemos el mensaje crudo que envía tu API (ej: "Contraseña incorrecta", "El correo ya existe")
      const serverMessage = error?.response?.data?.message || error?.message || "";
      const errorCheck = serverMessage.toLowerCase();
      
      // FILTRO HUD INTELIGENTE: Detecta si los datos no se mandaron o si el servidor falló de forma crítica
      if (
        !serverMessage ||
        errorCheck.includes("failed to fetch") || 
        errorCheck.includes("network error") || 
        errorCheck.includes("not found") || 
        errorCheck.includes("<!doctype") || 
        errorCheck.includes("<html") || 
        errorCheck.includes("error 404") ||
        errorCheck.includes("error 500") ||
        serverMessage.length > 120 || // Si es un error kilométrico del sistema, es basura técnica
        error instanceof TypeError
      ) {
         // Si es un error de red o caída del servidor, muestra el mensaje de espera solicitado
         setMessage("Inténtalo de nuevo en unos minutos.");
      } else {
         // Si es un error controlado (Contraseña mal, correo ya usado), lo muestra limpio
         setMessage(serverMessage);
      }
    }
  };

  return {
    mode, setMode, status, message, age, setAge, setStatus, setMessage, formRef, incrementAge, decrementAge, handleSubmit,
  };
}