import { useScrollReveal } from "../../hooks/useScrollReveal"; // Ajusta la ruta si es necesario
import ContactForm from "./ContactForm";
import ContactCard from "./ContactCard";

export default function Contacto() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="contacto"
      ref={ref}
      className="relative py-24 md:py-32 bg-[#FAFAFA] min-h-screen flex items-center justify-center font-lato selection:bg-[#C5A28C] selection:text-[#0D1E3B] overflow-hidden"
    >
      {/* Decoraciones de Fondo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgba(13,30,59,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(13,30,59,0.03)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none z-0"
      />
      <div aria-hidden="true" className="absolute top-10 left-10 w-6 h-6 border-t-2 border-l-2 border-[#0D1E3B]/10 z-0" />
      <div aria-hidden="true" className="absolute bottom-10 right-10 w-6 h-6 border-b-2 border-r-2 border-[#0D1E3B]/10 z-0" />

      {/* Contenedor Principal */}
      <div className="max-w-5xl w-full px-6 sm:px-8 relative z-10 fade-up">
        <div className="relative flex flex-col md:flex-row items-center">
          
          {/* Panel Izquierdo: Formulario */}
          <ContactForm />

          {/* Panel Derecho: Tarjeta con Logo y Redes */}
          <ContactCard />
          
        </div>
      </div>

      {/* Estilos locales requeridos para la animación del banner de éxito */}
      <style>{`
        @keyframes reveal {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}