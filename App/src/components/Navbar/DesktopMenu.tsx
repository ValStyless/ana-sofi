import React from "react";
import { NAV_LINKS } from "./data";

export default function DesktopMenu() {
  return (
    <ul className="hidden lg:flex items-center gap-10 font-lato">
      {NAV_LINKS.map((link) => (
        <li key={link.href} className="group relative py-1.5">
          <a href={link.href} className="tracking-[0.2em] text-[10px] font-lato text-[#F4F0E8] hover:text-[#C5A28C] transition-colors whitespace-nowrap block uppercase">
            {link.label}
          </a>
          {/* Línea decorativa inferior con animación hover */}
          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C5A28C] group-hover:w-full transition-all duration-300 ease-out" />
        </li>
      ))}
    </ul>
  );
}