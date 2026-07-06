import React, { useState } from "react";

export default function FooterContact() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: "Ana Sofi",
      text: "¡Echa un vistazo al sitio web de Ana Sofi!",
      url: "https://anasofi.albehge.com/",
    };

    // 1. Intenta abrir el menú nativo de compartir de iOS/Android
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log("Compartir cancelado o no soportado en este navegador:", err);
      }
    } else {
      // 2. Fallback seguro: Copia al portapapeles si está en un navegador antiguo o embebido
      try {
        await navigator.clipboard.writeText(shareData.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("No se pudo copiar el enlace automáticamente:", err);
      }
    }
  };

  return (
    <div className="w-full max-w-xs sm:max-w-sm select-none">
      {/* Encabezado de Sección - Ajustado para pantallas pequeñas */}
      <p className="flex items-center gap-2 tracking-[0.25em] text-[10px] font-lato text-[#C5A28C] uppercase mb-4">
        <span className="text-[#203565]">//</span> CONTACTO Y REDES
      </p>
      
      {/* Ubicación optimizada - Texto fluido en celulares */}
      <div className="flex items-center gap-2 text-[11px] font-lato text-white/90 uppercase mb-5 bg-[#203565]/20 py-2.5 px-3 border-l-2 border-[#C5A28C] tracking-wider.">
        <span className="text-[#C5A28C] font-bold">LOC:</span> Toluca, Estado de México
      </div>

      {/* Grid Estructural - 2 columnas perfectas para pantallas táctiles */}
      <div className="grid grid-cols-2 gap-2">
        
        {/* Botón: Compartir Sitio Web (Tamaño táctil optimizado) */}
        <button
          type="button"
          onClick={handleShare}
          className="col-span-2 group relative h-12 flex items-center justify-center gap-2 bg-[#203565]/40 border border-[#C5A28C]/40 text-[#C5A28C] hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:border-[#C5A28C] active:scale-[0.98] active:bg-[#C5A28C] active:text-[#0D1E3B] transition-all duration-200 text-[10px] font-bold tracking-widest uppercase cursor-pointer touch-manipulation"
          aria-label="Compartir Sitio Web"
        >
          <span aria-hidden="true" className="absolute top-0 left-0 w-1 h-1 border-t border-l border-current" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-current" />
          
          {copied ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <polyline points="16 6 12 2 8 6" />
              <line x1="12" y1="2" x2="12" y2="15" />
            </svg>
          )}
          
          {copied ? "¡Enlace Copiado!" : "Compartir Sitio Web"}
        </button>

        {/* Facebook */}
        <a
          href="https://www.facebook.com/share/1BB3ZRx8HK/?mibextid=wwXIfr"
          target="_blank"
          rel="noreferrer noopener"
          className="group relative h-12 flex items-center justify-center gap-2 bg-[#203565]/15 border border-[#C5A28C]/20 text-[#C5A28C] hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:border-[#C5A28C] active:scale-[0.97] active:bg-[#C5A28C] active:text-[#0D1E3B] transition-all duration-200 text-[10px] font-bold tracking-widest uppercase touch-manipulation"
          aria-label="Facebook"
        >
          <span aria-hidden="true" className="absolute top-0 left-0 w-1 h-1 border-t border-l border-current" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-current" />
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          Facebook
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/vaquitaan.0567?igsh=MXQ3aXJ6aDI5c2hwNw%3D%3D&utm_source=qr"
          target="_blank"
          rel="noreferrer noopener"
          className="group relative h-12 flex items-center justify-center gap-2 bg-[#203565]/15 border border-[#C5A28C]/20 text-[#C5A28C] hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:border-[#C5A28C] active:scale-[0.97] active:bg-[#C5A28C] active:text-[#0D1E3B] transition-all duration-200 text-[10px] font-bold tracking-widest uppercase touch-manipulation"
          aria-label="Instagram"
        >
          <span aria-hidden="true" className="absolute top-0 left-0 w-1 h-1 border-t border-l border-current" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-current" />
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
          Instagram
        </a>

        {/* TikTok */}
        <a
          href="https://www.tiktok.com/@vaquitaan.13?_r=1&_t=ZS-97hjOcYI8pz"
          target="_blank"
          rel="noreferrer noopener"
          className="group relative h-12 flex items-center justify-center gap-2 bg-[#203565]/15 border border-[#C5A28C]/20 text-[#C5A28C] hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:border-[#C5A28C] active:scale-[0.97] active:bg-[#C5A28C] active:text-[#0D1E3B] transition-all duration-200 text-[10px] font-bold tracking-widest uppercase touch-manipulation"
          aria-label="TikTok"
        >
          <span aria-hidden="true" className="absolute top-0 left-0 w-1 h-1 border-t border-l border-current" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-current" />
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.63 4.18 1.14 1.24 2.75 1.94 4.41 2.06v3.64c-1.68-.02-3.32-.49-4.72-1.42-.39-.26-.75-.56-1.07-.89V14.5c.01 2.3-.85 4.54-2.42 6.18-1.78 1.84-4.32 2.76-6.85 2.47-2.91-.32-5.49-2.38-6.38-5.18-.99-3.04.14-6.49 2.76-8.32 1.58-1.12 3.51-1.61 5.43-1.38V12c-.99-.14-2.02.13-2.82.75-.92.7-1.39 1.84-1.25 2.99.14 1.25.99 2.33 2.18 2.74 1.15.4 2.46.12 3.34-.7.76-.71 1.13-1.73 1.09-2.77V.02z" />
          </svg>
          TikTok
        </a>

        {/* X (Twitter) */}
        <a
          href="https://x.com/vaquitaan05?s=11"
          target="_blank"
          rel="noreferrer noopener"
          className="group relative h-12 flex items-center justify-center gap-2 bg-[#203565]/15 border border-[#C5A28C]/20 text-[#C5A28C] hover:bg-[#C5A28C] hover:text-[#0D1E3B] hover:border-[#C5A28C] active:scale-[0.97] active:bg-[#C5A28C] active:text-[#0D1E3B] transition-all duration-200 text-[10px] font-bold tracking-widest uppercase touch-manipulation"
          aria-label="X"
        >
          <span aria-hidden="true" className="absolute top-0 left-0 w-1 h-1 border-t border-l border-current" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-current" />
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Twitter
        </a>

      </div>
    </div>
  );
}