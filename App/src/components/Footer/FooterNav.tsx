import React from "react";
import { FOOTER_LINKS } from "./data";

export default function FooterNav() {
  return (
    <div>
      <ul className="space-y-4">
        {FOOTER_LINKS.map((item) => (
          <li key={item.href} className="group">
            <a 
              href={item.href} 
              className="flex items-center gap-2 text-sm font-lato text-white hover:text-[#C5A28C] transition-colors uppercase"
            >
              <span aria-hidden="true" className="text-[#C5A28C] opacity-0 group-hover:opacity-100 transition-opacity -ml-3 group-hover:ml-0 duration-300">
                &gt;
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}