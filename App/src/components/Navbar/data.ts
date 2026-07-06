export const translation = {
  nav: {
    valores: "VALORES",
    causas: "CAUSAS",
    galeria: "GALERÍA",
    cta: "QUIERO ESCUCHARTE"
  }
};

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { href: "#valores", label: translation.nav.valores },
  { href: "#causas", label: translation.nav.causas },
  { href: "#galeria", label: translation.nav.galeria }, 
];