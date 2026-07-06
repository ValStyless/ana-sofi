import React from "react";
import anaLogo from "../../assets/ana-logo.webp"; 

export default function FooterIdentity() {
  return (
    <div>
      <div className="flex justify-center">
        <img 
          src={anaLogo} 
          alt="Logo Ana Sofia Ramírez" 
          className="h-12 sm:h-14 w-auto object-contain drop-shadow-lg"
        />
      </div>
      
      <p className="mt-6 text-sm text-white/90 font-lato leading-relaxed max-w-sm text-justify">
        Liderazgo cercano, participativo y comprometido con el futuro de nuestra comunidad.
      </p>
    </div>
  );
}