import React from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  ChevronDown,
  ShieldCheck,
  Zap,
  TrendingUp,
  ArrowRight,
  Play
} from 'lucide-react';
import { InteractivePhoneMockup } from './InteractivePhoneMockup.tsx';
import fiamasLogo from '../../assets/fiamas.png';
import vendedoraImg from '../../assets/images/hero/vendedora.png';
import heroTitleImg from '../../assets/images/hero/title.png';

interface HeroProps {
  onOpenDownload: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDownload }) => {
  const scrollToNextSection = () => {
    const nextEl = document.getElementById('solucion') || document.getElementById('problema-solucion');
    if (nextEl) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = nextEl.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen lg:h-screen lg:max-h-screen flex flex-col justify-between bg-[#F8FAFC] text-[#0B1B32] overflow-hidden pt-4 pb-2 sm:pt-6 sm:pb-3 select-none">
      {/* Fondo de escritorio: panel blanco a la izquierda fundido suavemente con vendedora.png */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        {/* Foto de la comerciante ocupando centro y derecha */}
        <div className="absolute inset-y-0 left-[26%] xl:left-[28%] right-0 overflow-hidden">
          <img
            src={vendedoraImg}
            alt="Comerciante usando Fiamas en su bodega"
            className="w-full h-full object-cover object-[24%_15%] xl:object-[20%_15%]"
          />
          {/* Transición suave del blanco hacia la fotografía */}
          <div className="absolute inset-y-0 left-0 w-[42%] bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/90 via-40% to-transparent" />
          {/* Ligero velo inferior para destacar el indicador de scroll */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white/85 via-white/35 to-transparent" />
        </div>

        {/* Forma orgánica teal en la esquina inferior derecha */}
        <div className="absolute -bottom-24 -right-20 w-[340px] h-[220px] rounded-[55%_45%_0%_0%] bg-[#1D9492]/90 -rotate-6" />
      </div>

      {/* Cuerpo principal del Hero */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 my-auto py-2 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6">
          {/* Columna Izquierda: Logo, Titular, Subtítulo, 4 íconos pastel y 2 botones píldora */}
          <div className="w-full lg:w-[46%] xl:w-[44%] space-y-5 text-center lg:text-left">
            {/* Logo Fiamas */}
            <div className="flex items-center justify-center lg:justify-start">
              <img
                src={fiamasLogo}
                alt="Fiamas Logo"
                className="h-11 sm:h-13 lg:h-14 w-auto object-contain"
              />
            </div>

            {/* Titular principal en imagen */}
            <h1 className="m-0">
              <img
                src={heroTitleImg}
                alt="Digitalizando la confianza de tu negocio."
                className="w-full max-w-[460px] sm:max-w-[540px] xl:max-w-[600px] mx-auto lg:mx-0 lg:-ml-3 h-auto object-contain"
              />
            </h1>

            {/* Descripción breve */}
            <p className="text-sm sm:text-base xl:text-[17px] text-[#334155] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Fiamas reemplaza los viejos cuadernos de papel por un sistema centralizado, automatizado y transparente.
            </p>

            {/* 4 Pilares con círculos pastel */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-1 max-w-xl mx-auto lg:mx-0">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-[#D9F4F2] text-[#1D9492] flex items-center justify-center shadow-xs">
                  <ShieldCheck className="w-6 h-6 stroke-[2.2]" />
                </div>
                <span className="text-xs font-semibold text-[#0B1B32] leading-tight">
                  Seguro y
                  <br />
                  confiable
                </span>
              </div>

              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-[#E3F1FD] text-[#1D85E5] flex items-center justify-center shadow-xs">
                  <Zap className="w-6 h-6 fill-[#1D85E5] stroke-[1.8]" />
                </div>
                <span className="text-xs font-semibold text-[#0B1B32] leading-tight">
                  Rápido y
                  <br />
                  fácil de usar
                </span>
              </div>

              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shadow-xs">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.016c0 1.766.461 3.488 1.336 5.004L2 22l5.105-1.34a9.975 9.975 0 0 0 4.926 1.293h.004c5.52 0 10.012-4.492 10.012-10.016C22.047 6.492 17.555 2 12.031 2zm5.828 14.184c-.246.691-1.43 1.324-1.973 1.402-.508.074-1.152.105-1.859-.121-.43-.137-.98-.32-1.688-.625-2.969-1.281-4.91-4.273-5.059-4.473-.148-.199-1.207-1.605-1.207-3.063 0-1.457.762-2.172 1.031-2.469.27-.297.59-.371.785-.371.195 0 .391.004.563.012.18.008.422-.066.66.508.246.594.836 2.043.91 2.191.074.148.125.32.023.52-.098.199-.148.32-.297.492-.148.172-.313.387-.445.52-.148.148-.305.309-.133.605.172.297.766 1.262 1.645 2.043 1.133 1.008 2.086 1.32 2.383 1.469.297.148.469.125.641-.074.172-.199.738-.859.934-1.156.195-.297.391-.246.66-.148.27.098 1.719.809 2.016.957.297.148.492.223.566.348.074.125.074.719-.172 1.41z" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-[#0B1B32] leading-tight">
                  Notificaciones
                  <br />
                  por WhatsApp
                </span>
              </div>

              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full bg-[#EDE9FE] text-[#7C3AED] flex items-center justify-center shadow-xs">
                  <TrendingUp className="w-6 h-6 stroke-[2.3]" />
                </div>
                <span className="text-xs font-semibold text-[#0B1B32] leading-tight">
                  Mejora tus
                  <br />
                  ventas
                </span>
              </div>
            </div>

            {/* Botones principales tipo píldora */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                type="button"
                onClick={onOpenDownload}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#1D9492] hover:bg-[#167876] text-white font-bold px-7 py-3.5 rounded-full text-sm sm:text-base transition duration-150 shadow-lg shadow-[#1D9492]/25 active:scale-[0.98] cursor-pointer"
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.4]" />
                <span>Descargar APP Gratis</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <Link
                to="/como-funciona"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-50 text-[#0B1B32] font-bold px-7 py-3.5 rounded-full text-sm sm:text-base border-[1.5px] border-[#0B1B32] transition duration-150 active:scale-[0.98] shadow-xs"
              >
                <Play className="w-4 h-4 fill-[#0B1B32] text-[#0B1B32]" />
                <span>Ver cómo funciona</span>
              </Link>
            </div>
          </div>

          {/* Imagen visible en móvil/tablet antes del mockup */}
          <div className="lg:hidden w-full max-w-lg mx-auto rounded-[28px] overflow-hidden shadow-lg border border-slate-200">
            <img
              src={vendedoraImg}
              alt="Comerciante usando Fiamas en su bodega"
              className="w-full h-56 sm:h-72 object-cover object-[28%_18%]"
            />
          </div>

          {/* Columna Derecha: Simulador de App estrictamente vertical */}
          <div className="relative flex justify-center lg:justify-end items-center py-2 lg:py-0">
            {/* Destellos decorativos teal en esquina superior derecha del mockup */}
            <svg
              className="hidden sm:block absolute -top-4 -right-7 w-12 h-12 text-[#1D9492] pointer-events-none"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <path d="M10 18L14 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M22 23L34 11" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M28 34L42 30" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>

            <InteractivePhoneMockup />
          </div>
        </div>
      </div>

      {/* Indicador inferior de scroll */}
      <div className="relative z-10 w-full text-center pt-1 pb-1 shrink-0">
        <button
          type="button"
          onClick={scrollToNextSection}
          className="inline-flex flex-col items-center text-xs font-semibold text-slate-700 hover:text-black transition group cursor-pointer"
        >
          <span>Conoce por qué las tiendas cambian su libreta</span>
          <ChevronDown className="w-4 h-4 text-[#1D9492] animate-bounce mt-0.5" />
        </button>
      </div>
    </section>
  );
};
