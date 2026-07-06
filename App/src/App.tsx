import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// --- IMPORTACIONES DE TU SITIO PÚBLICO ---
import LoadingScreen from "./components/LoadingScreen";
import Hero from "./components/Hero/Hero";
import Causas from "./components/Causas/Causas";
import SobreMi from "./components/SobreMi/SobreMi";
import Conociste from "./components/Conociste/Conociste";
import Valores from "./components/Valores/Valores";
import Galeria from "./components/Galeria/Galeria";
import PropuestaValor from "./components/PropuestaValor/PropuestaValor";
import Contacto from "./components/Contacto/Contacto";
import Footer from "./components/Footer/Footer";
import Layout from "./components/layout/Layout";
import AnaSofiChatWidget from "./components/ChatWidget/AnaSofiChatWidget";
import AlbehAllianceSection from "../src/components/AlbehAllianceSection";

// --- PORTALES INTERACTIVOS Y MODALES ---
import LoginModal from "./components/LoginModal/LoginModal";
import ForumPage from "./pages/Forum/ForumPage"; // Página principal del foro ciudadano, con todas sus piezas internas
import ForoPreview from "./components/ForoPreview/ForoPreview";

// --- NUEVOS COMPONENTES ADMINISTRATIVOS (MÓDULO 3) ---
import AdminLogin from "./components/pages/AdminLogin/AdminLogin"; // Pantalla de acceso secreta
import AdminDashboard from "./pages/Admin/AdminDashboard"; // Mando central Nivel 3

import { useCleanNavigation } from "./hooks/useCleanNavigation";
import { useLoadingScreen } from "./hooks/useLoadingScreen";

// 1. COMPONENTE DE LA PÁGINA PÚBLICA (LANDING PAGE)
function LandingPage() {
  useCleanNavigation();
  
  // Estado que controla si el modal de login/registro está abierto
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Compartimos el estado del loading para ocultar el chat mientras exista
  const { visible: loadingVisible, faded, showText } = useLoadingScreen();

  return (
    <Layout onOpenLogin={() => setIsLoginOpen(true)}>
      <LoadingScreen visible={loadingVisible} faded={faded} showText={showText} />

      <Hero />
      <SobreMi />
      <Conociste />
      <Valores />
      <Causas />
      <Galeria />
      <PropuestaValor />

      {/* SECCIÓN INTERACTIVA: VISTA PREVIA DEL FORO COMUNITARIO */}
      <ForoPreview onOpenLogin={() => setIsLoginOpen(true)} />
      <AlbehAllianceSection />
      <Contacto />
      {!loadingVisible && <AnaSofiChatWidget />}
      {/* Si el visitante intenta participar, el portal blanco emerge */}
      {isLoginOpen && (
        <LoginModal onClose={() => setIsLoginOpen(false)} />
      )}
        

    </Layout>
  );
}

// 2. ENRUTADOR GENERAL DE LA APLICACIÓN (VITE + REACT ROUTER)
export default function App() {
  return (
    <Router>
      <Routes>
        {/* Todo el público en general entra aquí (Nivel 1) */}
        <Route path="/" element={<LandingPage />} />

        {/* Solo los ciudadanos autenticados operan aquí (Nivel 2) */}
        <Route path="/foro" element={<ForumPage />} />

        {/* ========================================================= */}
        {/* RUTAS EXCLUSIVAS PARA ADMINISTRADORES (NIVEL 3)           */}
        {/* ========================================================= */}
        
        {/* Consola de acceso secreta para el staff */}
        <Route path="/vaktorn-control" element={<AdminLogin />} />
        
        {/* Panel Administrativo de control de métricas y usuarios */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        {/* Compatibilidad: redirigir /admin a /admin/dashboard */}
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}