import { useState } from "react";
import { buildApiUrl } from "../config/api";

const API_URL = buildApiUrl("");

export function useAdminAuth() {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  const login = async (email: string, password: string) => {
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const contentType = res.headers.get("content-type") || "";
      let data: any;
      if (contentType.includes("application/json")) data = await res.json();
      else data = { message: await res.text() };

      if (!res.ok) throw new Error(data.message || `Error HTTP ${res.status}`);

      if (data.user?.role !== "admin") {
        throw new Error("Credenciales válidas, pero no tienes permisos de administrador.");
      }

      // Guardar en localStorage
      localStorage.setItem("admin_token", data.token);
      localStorage.setItem("admin_user", JSON.stringify(data.user));

      setStatus("idle");
      return data;
    } catch (err: any) {
      setStatus("error");
      setMessage(err?.message || "Error de autenticación.");
      // Asegurarnos de limpiar
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
      throw err;
    }
  };

  return { status, message, login } as const;
}
