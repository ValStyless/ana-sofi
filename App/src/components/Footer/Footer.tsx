import FooterIdentity from "./FooterIdentity";
import FooterNav from "./FooterNav";
import FooterContact from "./FooterContact";

// IMPORTACIÓN CORREGIDA: Subimos dos niveles (../../) para llegar a src/assets/
import albehLogo from "../../assets/logo-albeh.png"; 

export default function Footer() {
  return (
    <footer className="relative bg-[#0D1E3B] border-t border-[#203565] pt-20 pb-12 overflow-hidden font-lato selection:bg-[#C5A28C] selection:text-[#0D1E3B]">
      
      {/* Destellos y elementos HUD decorativos de fondo */}
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#C5A28C]/10 rounded-full blur-[120px] pointer-events-none" />
      <div aria-hidden="true" className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C5A28C]/30 m-6 pointer-events-none" />
      <div aria-hidden="true" className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#C5A28C]/30 m-6 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
          
          <FooterIdentity />
          <FooterNav />
          <FooterContact />

          {/* Columna 4: Tecnología / Desarrollo */}
          <div>
            <p className="flex items-center gap-2 tracking-[0.25em] text-[10px] font-lato text-[#C5A28C] uppercase mb-6">
              <span className="text-[#203565]">//</span> DESARROLLO
            </p>
            
            <a 
              href="https://albehge.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-3 w-max p-3 -ml-3 rounded-xl hover:bg-white/[0.03] border border-transparent hover:border-white/5 transition-all duration-300 cursor-pointer"
              title="Visitar Albeh"
            >
              <img 
                src={albehLogo} 
                alt="Logo Albeh" 
                className="h-10 w-auto object-contain opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 drop-shadow-lg"
              />
              <div className="flex flex-col">
                {/* Modificación 1: text-white siempre y quitamos el group-hover */}
                <span className="text-white text-sm font-black tracking-widest uppercase transition-colors leading-none">
                  ALBEH
                </span>
                {/* Modificación 2: text-white base y quitamos el group-hover */}
                <span className="text-white text-[9px] uppercase font-bold tracking-widest transition-colors mt-1.5">
                  Global Enterprises
                </span>
              </div>
            </a>
          </div>
          
        </div>

        {/* Barra de Copyright */}
        <div className="mt-16 pt-6 border-t border-[#203565] flex items-center justify-center text-center">
          <p className="text-[12px] font-lato tracking-[0.08em] text-white/80">
            © {new Date().getFullYear()} Ana Sofi Ramírez. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}