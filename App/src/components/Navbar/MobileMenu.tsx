import React from "react";
import { NAV_LINKS } from "./data";

interface MobileMenuProps {
  open: boolean;
  setOpen: (val: boolean) => void;
  onOpenLogin: () => void;
}

export default function MobileMenu({ open, setOpen, onOpenLogin }: MobileMenuProps) {
  if (!open) return null;

  return (
    <div className="lg:hidden border-t border-[#203565] bg-[#0D1E3B] rounded-b-[2.5rem] shadow-xl overflow-hidden">
      <ul className="px-8 py-6 flex flex-col gap-4 font-lato">
        
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a 
              href={link.href} 
              onClick={() => setOpen(false)} 
              className="block tracking-[0.25em] text-[11px] font-lato text-[#F4F0E8] hover:text-[#C5A28C] py-2 transition-colors uppercase"
            >
              {link.label}
            </a>
          </li>
        ))}

        {/* BOTÓN "INICIAR SESIÓN" DENTRO DEL MENÚ MÓVIL */}
        {/* Solo se muestra en pantallas muy pequeñas */}
        <li className="mt-2 pt-4 border-t border-[#203565] sm:hidden">
          <button
            onClick={() => {
              setOpen(false); 
              onOpenLogin();
            }}
            className="block w-full text-left tracking-[0.25em] text-[11px] font-lato text-[#C5A28C] hover:text-[#F4F0E8] py-2 transition-colors uppercase"
          >
            &gt; INICIAR SESIÓN
          </button>
        </li>

      </ul>
    </div>
  );
}