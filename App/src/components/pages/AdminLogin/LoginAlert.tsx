import React from "react";

interface LoginAlertProps {
  status: "idle" | "loading" | "error";
  message: string;
}

export default function LoginAlert({ status, message }: LoginAlertProps) {
  if (!message) return null;

  return (
    <div className={`relative z-10 mb-6 p-3 text-[10px] tracking-wider border-l-2 font-bold uppercase ${
      status === "error" 
        ? "bg-red-950/50 text-red-400 border-red-500" 
        : "bg-[#C5A28C]/10 text-[#C5A28C] border-[#C5A28C]"
    }`}>
      {status === "error" ? "⚠ ACCESO DENEGADO: " : "✓ "}
      {message}
    </div>
  );
}