import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HomePage } from './pages/HomePage.tsx';
import { DownloadPage } from './pages/DownloadPage.tsx';
import { LegalPage } from './pages/LegalPage.tsx';

// Scroll restoration helper on route & hash changes
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const scrollToElementWithOffset = (targetId: string, delay = 100) => {
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, delay);
    };

    if (hash) {
      const targetId = hash.replace('#', '');
      scrollToElementWithOffset(targetId, 100);
      return;
    }

    if (pathname === '/solucion') {
      scrollToElementWithOffset('solucion', 80);
      return;
    }

    // Al navegar a /como-funciona o /ayuda, desplazarse suavemente con la misma compensación
    // que #solucion y #faq para respetar el encabezado fijo y poder deslizar hacia arriba al Hero
    if (pathname === '/como-funciona' || pathname === '/funcionalidad') {
      scrollToElementWithOffset('como-funciona', 80);
      return;
    }

    if (pathname === '/ayuda' || pathname === '/faq') {
      scrollToElementWithOffset('faq', 80);
      return;
    }

    if (pathname === '/soporte') {
      scrollToElementWithOffset('soporte', 80);
      return;
    }

    if (pathname === '/contacto') {
      scrollToElementWithOffset('atencion-directa', 80);
      return;
    }

    // En la raíz (/), ir al inicio del Hero
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* 1. Raíz: Hero + ProblemSolution, Solution, Herramientas + DownloadSection */}
        <Route path="/" element={<HomePage />} />
        <Route path="/solucion" element={<HomePage />} />
        <Route path="/beneficios" element={<HomePage />} />
        <Route path="/caracteristicas" element={<HomePage />} />
        <Route path="/herramientas" element={<HomePage />} />

        {/* 2. Funcionalidad / Cómo funciona: Hero + Cómo empezar en tu tienda, Experiencias + DownloadSection */}
        <Route path="/como-funciona" element={<HomePage />} />
        <Route path="/funcionalidad" element={<HomePage />} />

        {/* 3. Ayuda y Soporte: Hero + Preguntas frecuentes, Soporte y atención directa + DownloadSection */}
        <Route path="/ayuda" element={<HomePage />} />
        <Route path="/soporte" element={<HomePage />} />
        <Route path="/faq" element={<HomePage />} />
        <Route path="/contacto" element={<HomePage />} />

        {/* Páginas complementarias */}
        <Route path="/descargar" element={<DownloadPage />} />
        <Route path="/terminos" element={<LegalPage type="terms" />} />
        <Route path="/privacidad" element={<LegalPage type="privacy" />} />

        {/* Fallback a inicio */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
