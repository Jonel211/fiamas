import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import fiamasLogo from '../../assets/fiamas.png';

interface FooterProps {
  onOpenDownload?: () => void;
  onOpenLegal: (type: 'terms' | 'privacy') => void;
}

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com',
    path: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1.01v8.43c0 1.43-.31 2.89-1.05 4.12-.96 1.59-2.52 2.74-4.34 3.19-1.81.44-3.79.13-5.36-.88-1.58-1.01-2.67-2.66-3-4.52-.33-1.87.17-3.83 1.34-5.3 1.16-1.47 2.94-2.38 4.82-2.47.16 0 .32 0 .48.02v4.06c-.45-.09-.92-.09-1.38 0-.91.17-1.71.74-2.18 1.54-.47.8-.54 1.79-.19 2.66.35.88 1.13 1.52 2.06 1.73.93.21 1.93-.05 2.66-.7.73-.66 1.13-1.63 1.07-2.61V.02h-.45z'
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    path: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z'
  }
];

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToElement = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleNav = (targetId: string) => {
    if (targetId === 'como-funciona') {
      if (location.pathname === '/como-funciona' || location.pathname === '/funcionalidad') {
        scrollToElement('como-funciona');
      } else {
        navigate('/como-funciona');
      }
      return;
    }

    if (targetId === 'soporte' || targetId === 'faq' || targetId === 'contacto') {
      const resolvedId = targetId === 'contacto' ? 'atencion-directa' : targetId;
      if (['/ayuda', '/soporte', '/faq', '/contacto'].includes(location.pathname)) {
        scrollToElement(resolvedId);
      } else {
        navigate('/ayuda#' + resolvedId);
      }
      return;
    }

    // Rutas de secciones de Inicio (solucion, beneficios, caracteristicas)
    const isHomeRoute = ['/', '/solucion', '/beneficios', '/caracteristicas', '/herramientas'].includes(location.pathname);
    if (isHomeRoute) {
      scrollToElement(targetId);
    } else {
      navigate('/#' + targetId);
    }
  };

  const handleLogoClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  const navLinkClass =
    'text-[18px] sm:text-[20px] font-normal text-white hover:text-[#5EEAD4] transition-colors duration-200 cursor-pointer';

  return (
    <footer className="bg-black text-white pt-16 sm:pt-20 pb-10 sm:pb-12 px-6 sm:px-10 lg:px-16">
      <div className="max-w-[1440px] mx-auto">
        {/* Fila superior: Marca izquierda + 3 columnas alineadas a la derecha */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-12">
          {/* Logo blanco FIAMAS */}
          <button
            type="button"
            onClick={handleLogoClick}
            className="inline-flex items-center group focus:outline-none cursor-pointer"
            aria-label="Fiamas Inicio"
          >
            <img
              src={fiamasLogo}
              alt="Fiamas"
              className="h-12 sm:h-14 lg:h-16 w-auto object-contain brightness-0 invert group-hover:opacity-85 transition-opacity"
            />
          </button>

          {/* Columnas de navegación */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-14 lg:gap-16 w-full md:w-auto text-left md:text-right">
            {/* Col 1: Producto */}
            <div className="space-y-4">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                Producto
              </h4>
              <ul className="space-y-3">
                <li>
                  <button type="button" onClick={() => handleNav('solucion')} className={navLinkClass}>
                    Solución
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('herramientas')} className={navLinkClass}>
                    Beneficios
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('como-funciona')} className={navLinkClass}>
                    Cómo funciona
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 2: Ayuda y Soporte */}
            <div className="space-y-4">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                Ayuda y Soporte
              </h4>
              <ul className="space-y-3">
                <li>
                  <button type="button" onClick={() => handleNav('soporte')} className={navLinkClass}>
                    Centro de soporte
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('faq')} className={navLinkClass}>
                    Preguntas frecuentes
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNav('contacto')} className={navLinkClass}>
                    Atención directa
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Legal y Confianza */}
            <div className="space-y-4 col-span-2 sm:col-span-1">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                Legal y Confianza
              </h4>
              <ul className="space-y-3">
                <li>
                  <button type="button" onClick={() => onOpenLegal('terms')} className={navLinkClass}>
                    Términos de Uso
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenLegal('privacy')} className={navLinkClass}>
                    Política de Privacidad
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Línea divisoria + franja inferior */}
        <div className="border-t border-white/15 mt-14 sm:mt-16 pt-8">
          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-6">
            {/* Legal y Copyright a la izquierda */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-sm">
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="text-white hover:text-[#5EEAD4] transition-colors duration-200 cursor-pointer"
              >
                Términos de Uso
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="text-white hover:text-[#5EEAD4] transition-colors duration-200 cursor-pointer"
              >
                Política de Privacidad
              </button>
              <span className="text-neutral-500">© 2026 Fiamas SaaS</span>
            </div>

            {/* Redes sociales a la derecha con efecto de llenado blanco */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="group relative w-11 h-11 rounded-full bg-[#1C1C1E] overflow-hidden flex items-center justify-center transition-transform duration-200 hover:scale-105"
                >
                  {/* Relleno blanco animado al pasar el mouse */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-white scale-0 group-hover:scale-100 transition-transform duration-300 ease-out"
                  />
                  <svg
                    className="relative z-10 w-[18px] h-[18px] fill-current text-white group-hover:text-black transition-colors duration-300"
                    viewBox="0 0 24 24"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
