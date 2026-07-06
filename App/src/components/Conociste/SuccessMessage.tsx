import React from "react";

export default function SuccessMessage() {
  return (
    <div className="mb-10 max-w-2xl mx-auto p-4 rounded-lg bg-[#C5A28C]/10 border border-[#C5A28C] flex items-start gap-4 animate-[reveal_0.5s_ease-out]">
      <div className="w-8 h-8 rounded-full bg-[#0D1E3B] flex items-center justify-center shrink-0 mt-0.5">
        <span className="text-white text-sm">✓</span>
      </div>
      <div>
        <h4 className="text-[#0D1E3B] font-black text-sm uppercase tracking-wide">
          Gracias por tu voto.
        </h4>
      </div>
    </div>
  );
}