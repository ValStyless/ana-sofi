import React from "react";
import { useContactForm } from "../../hooks/useContactForm"; 

export default function ContactForm() {
  const { status, formRef, handleSubmit, errorMessage } = useContactForm();

  return (
    <div className="w-full md:w-[75%] mr-auto bg-white/80 backdrop-blur-xl rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.05)] border border-[#0D1E3B]/5 p-10 md:p-14 md:pr-48 relative z-10">
      
      {/* Cabecera del Formulario */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 bg-[#F4F0E8] px-3 py-1 rounded-sm mb-4">
          <span className="text-[9px] tracking-widest text-[#0D1E3B] uppercase font-lato">
            QUIERO ESCUCHARTE
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-[#0D1E3B] tracking-tight mb-2 uppercase">
          CONTACTATE <span className="text-[#C5A28C]">CONMIGO</span>
        </h2>
        <p className="text-gray-500 text-xs tracking-widest uppercase">
          ¿Tienes una idea, propuesta o quieres formar parte de este
          proyecto? Me encantaría conocer tu opinión y contar con tu
          participación.
        </p>
      </div>

      {/* Banner de éxito */}
      {status === "sent" && (
        <div className="mb-6 p-4 rounded-lg bg-[#C5A28C]/10 border border-[#C5A28C] flex items-start gap-4 animate-[reveal_0.5s_ease-out]">
          <div className="w-8 h-8 rounded-full bg-[#0D1E3B] flex items-center justify-center shrink-0 mt-0.5">
            <span className="text-white text-sm">✓</span>
          </div>
          <div>
            <h4 className="text-[#0D1E3B] font-black text-sm uppercase tracking-wide">
              ¡Propuesta enviada con éxito!
            </h4>
            <p className="text-[#203565] text-xs font-lato uppercase mt-1">
              Nos contactaremos contigo vía correo electrónico muy pronto.
            </p>
          </div>
        </div>
      )}

      {/* --- BANNER DE ERROR CORREGIDO: Sin la palabra "Error" ni caja roja alarmante --- */}
      {errorMessage && (
        <div className="mb-6 p-3 rounded-lg bg-[#F4F0E8] border border-[#C5A28C]/30 flex items-center gap-3 animate-[reveal_0.3s_ease-out]">
          <span className="text-[#C5A28C] font-black text-sm shrink-0">⚠</span>
          <p className="text-[#0D1E3B] text-xs font-lato uppercase tracking-wider font-bold whitespace-pre-line">
            {errorMessage}
          </p>
        </div>
      )}

      {/* Formulario */}
      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div className="relative group">
            <div aria-hidden="true" className="absolute left-0 top-0 h-full w-1 bg-[#C5A28C] opacity-0 group-focus-within:opacity-100 transition-opacity rounded-l-lg" />
            <input
              type="text"
              id="nombre"
              name="nombre"
              required
              placeholder="NOMBRE"
              pattern="[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+"
              title="Solo letras y espacios"
              onInput={(e) => { const t = e.currentTarget; t.value = t.value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g, ''); }}
              className="w-full bg-[#F4F0E8]/40 border border-transparent rounded-lg px-5 py-4 text-xs text-[#0D1E3B] tracking-wider focus:outline-none focus:bg-white focus:border-[#C5A28C]/30 transition-all uppercase shadow-xs"
            />
          </div>
          
          <div className="relative group">
            <div aria-hidden="true" className="absolute left-0 top-0 h-full w-1 bg-[#C5A28C] opacity-0 group-focus-within:opacity-100 transition-opacity rounded-l-lg" />
            <input
              type="tel"
              id="telefono"
              name="telefono"
              required
              placeholder="TELÉFONO"
              inputMode="numeric"
              pattern="\\d{10}"
              title="Por favor, ingresa un número de teléfono válido a 10 dígitos."
              maxLength={10}
              onInput={(e) => { const t = e.currentTarget as HTMLInputElement; t.value = t.value.replace(/\D/g, '').slice(0,10); }}
              className="w-full bg-[#F4F0E8]/40 border border-transparent rounded-lg px-5 py-4 text-xs text-[#0D1E3B] tracking-wider focus:outline-none focus:bg-white focus:border-[#C5A28C]/30 transition-all uppercase shadow-xs"
            />
          </div>
        </div>

        <div className="relative group">
          <div aria-hidden="true" className="absolute left-0 top-0 h-full w-1 bg-[#C5A28C] opacity-0 group-focus-within:opacity-100 transition-opacity rounded-l-lg" />
          <input
            type="email"
            id="correo"
            name="correo"
            required
            placeholder="CORREO ELECTRÓNICO"
            className="w-full bg-[#F4F0E8]/40 border border-transparent rounded-lg px-5 py-4 text-xs text-[#0D1E3B] tracking-wider focus:outline-none focus:bg-white focus:border-[#C5A28C]/30 transition-all uppercase shadow-xs"
          />
        </div>

        <div className="relative group">
          <div aria-hidden="true" className="absolute left-0 top-0 h-full w-1 bg-[#C5A28C] opacity-0 group-focus-within:opacity-100 transition-opacity rounded-l-lg" />
          <textarea
            id="mensaje"
            name="mensaje"
            required
            placeholder="ESCRIBE TU MENSAJE AQUÍ..."
            className="w-full bg-[#F4F0E8]/40 border border-transparent rounded-lg px-5 py-4 text-xs text-[#0D1E3B] tracking-wider focus:outline-none focus:bg-white focus:border-[#C5A28C]/30 transition-all h-32 resize-none uppercase shadow-xs"
          />
        </div>

        <div className="pt-4 flex justify-start">
          <button
            type="submit"
            disabled={status !== "idle"}
            className={`group relative w-full md:w-auto min-w-[260px] h-14 inline-flex items-center justify-center px-8 font-lato tracking-[0.2em] text-[11px] uppercase overflow-hidden transition-all duration-300 rounded-lg ${
              status === "idle"
                ? "bg-[#0D1E3B] text-[#C5A28C] border border-[#0D1E3B] hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:border-[#C5A28C]"
                : status === "sending"
                ? "bg-[#203565] text-[#F4F0E8] border border-[#203565] cursor-wait"
                : "bg-[#C5A28C] text-[#0D1E3B] border border-[#C5A28C] shadow-[0_0_20px_rgba(197,162,140,0.4)]"
            }`}
          >
            {status === "idle" && (
              <>
                <span aria-hidden="true" className="absolute left-3 top-3 w-2 h-2 border-t-2 border-l-2 border-current transition-all duration-300 group-hover:left-2 group-hover:top-2 opacity-50" />
                <span aria-hidden="true" className="absolute right-3 bottom-3 w-2 h-2 border-b-2 border-r-2 border-current transition-all duration-300 group-hover:right-2 group-hover:bottom-2 opacity-50" />
                <span className="relative z-10">ENVIAR PROPUESTA</span>
              </>
            )}
            {status === "sending" && <span className="relative z-10">ENVIANDO [ █ █ █ ]</span>}
            {status === "sent" && <span className="relative z-10">✓ RECIBIDO</span>}
          </button>
        </div>
      </form>
    </div>
  );
}