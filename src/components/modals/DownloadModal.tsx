import React, { useState, useEffect } from 'react';
import { X, ArrowUpRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import installBg from '../../assets/images/install-bg.svg';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose }) => {
  const [downloadedPlatform, setDownloadedPlatform] = useState<'android' | 'ios' | null>(null);

  // Cerrar con tecla Escape y bloquear scroll de fondo mientras está abierto
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadClick = (platform: 'android' | 'ios') => {
    setDownloadedPlatform(platform);
    setTimeout(() => {
      setDownloadedPlatform(null);
    }, 3500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07191D]/70 backdrop-blur-sm animate-[fadeIn_200ms_ease-out]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[940px] bg-white rounded-[28px] sm:rounded-[34px] shadow-[0_28px_80px_rgba(0,0,0,0.45)] overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[92vh] overflow-y-auto md:overflow-hidden font-display"
        role="dialog"
        aria-modal="true"
        aria-labelledby="download-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón de cierre flotante en esquina superior derecha */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-10 h-10 rounded-full bg-[#0B2226] hover:bg-brand-primary text-white flex items-center justify-center transition-colors shadow-md cursor-pointer"
          aria-label="Cerrar modal de descarga"
        >
          <X className="w-5 h-5 stroke-[2.4]" />
        </button>

        {/* Panel Izquierdo: Fondo ilustrado install-bg.svg + titular */}
        <div className="relative md:col-span-6 min-h-[260px] sm:min-h-[300px] md:min-h-[560px] bg-[#071C1F] p-7 sm:p-9 lg:p-10 flex flex-col justify-between text-white overflow-hidden">
          <img
            src={installBg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
          />

          {/* Degradado inferior para legibilidad del texto */}
          <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#06181A]/95 via-[#06181A]/70 to-transparent pointer-events-none" />

          {/* Barra superior de acento dorado */}
          <div className="relative z-10">
            <span className="block h-1.5 w-16 rounded-full bg-brand-accent shadow-sm" />
          </div>

          {/* Título y subtítulo inferior */}
          <div className="relative z-10 mt-auto pt-24 md:pt-0">
            <h3
              id="download-modal-title"
              className="font-display font-extrabold text-3xl sm:text-[38px] leading-[1.06] tracking-tight text-white drop-shadow-sm"
            >
              Instala Fiamas en tu Celular
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-sm">
              Selecciona tu sistema operativo para comenzar a registrar y cobrar los fiados de tu negocio de forma
              organizada.
            </p>
          </div>
        </div>

        {/* Panel Derecho: Tarjetas de descarga 01 y 02 */}
        <div className="md:col-span-6 bg-white p-6 sm:p-9 lg:p-10 flex flex-col justify-between">
          <div className="space-y-4 sm:space-y-5 mt-2 md:mt-7">
            {/* Tarjeta 01: Google Play (Android) */}
            <button
              type="button"
              onClick={() => handleDownloadClick('android')}
              className="group w-full text-left rounded-[22px] bg-[#0B2226] hover:bg-[#102E33] p-6 sm:p-7 text-white transition-all duration-200 shadow-[0_12px_28px_rgba(7,25,29,0.16)] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(29,148,146,0.22)] border border-white/5 cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center p-2.5 shadow-sm">
                  <svg className="w-full h-full" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M47.8 17.5C36.9 23.4 30 35.1 30 50.8V461.2C30 476.9 36.9 488.6 47.8 494.5L268.4 256L47.8 17.5Z"
                      fill="#00D3FF"
                    />
                    <path
                      d="M341.7 182.8L268.4 256L341.7 329.2L424.3 282.2C448.2 268.6 448.2 243.4 424.3 229.8L341.7 182.8Z"
                      fill="#FFCE00"
                    />
                    <path
                      d="M268.4 256L47.8 494.5C53.7 497.7 60.9 499.1 68.7 494.6L341.7 329.2L268.4 256Z"
                      fill="#FF334B"
                    />
                    <path
                      d="M341.7 182.8L68.7 17.4C60.9 12.9 53.7 14.3 47.8 17.5L268.4 256L341.7 182.8Z"
                      fill="#00E676"
                    />
                  </svg>
                </div>
                <span className="font-display font-bold text-xl text-white/30 group-hover:text-brand-accent transition-colors">
                  01
                </span>
              </div>

              <h4 className="mt-5 font-display font-bold text-2xl sm:text-[28px] leading-tight text-white">
                Google Play
              </h4>
              <p className="mt-1 text-sm text-white/65">Android 8.0 o superior</p>

              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="font-bold text-sm sm:text-[15px] text-white">
                  {downloadedPlatform === 'android' ? '¡Descarga iniciada!' : 'Descargar para Android'}
                </span>
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 shrink-0 shadow-sm ${
                    downloadedPlatform === 'android'
                      ? 'bg-brand-primary text-white'
                      : 'bg-white text-[#0B2226] group-hover:bg-brand-primary group-hover:text-white'
                  }`}
                >
                  {downloadedPlatform === 'android' ? (
                    <CheckCircle2 className="w-5 h-5 stroke-[2.4]" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5 stroke-[2.4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </span>
              </div>
            </button>

            {/* Tarjeta 02: App Store (iOS) */}
            <button
              type="button"
              onClick={() => handleDownloadClick('ios')}
              className="group w-full text-left rounded-[22px] bg-[#133D3C] hover:bg-[#184E4C] p-6 sm:p-7 text-white transition-all duration-200 shadow-[0_12px_28px_rgba(19,61,60,0.18)] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(29,148,146,0.25)] border border-white/10 cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/15 flex items-center justify-center p-2.5 shadow-sm">
                  <svg className="w-full h-full text-white" viewBox="0 0 512 512" fill="currentColor">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.3-76.3-19.3-39.2 0-77.1 23.4-97.8 60.7-41.9 74.4-10.9 184.2 29.7 244.6 19.8 29.5 43.6 62.4 74.6 61.2 29.9-1.2 41.5-19.3 77.6-19.3 36.1 0 46.5 19.3 77.6 18.7 31.9-.6 52.4-29.8 72.2-59.3 22.9-34.1 32.3-67.2 32.8-68.9-1-0.5-62.8-24.8-63.4-97.1zM260.6 112.5c16.3-20.4 27.5-48.7 24.4-77.5-23.7 1-52.9 15.9-69.8 36.4-15 17.8-28.1 46.6-24.6 74.5 26.5 2.1 53.6-13 70-33.4z" />
                  </svg>
                </div>
                <span className="font-display font-bold text-xl text-white/35 group-hover:text-brand-accent transition-colors">
                  02
                </span>
              </div>

              <h4 className="mt-5 font-display font-bold text-2xl sm:text-[28px] leading-tight text-white">
                App Store
              </h4>
              <p className="mt-1 text-sm text-white/70">iOS 14.0 o superior</p>

              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="font-bold text-sm sm:text-[15px] text-white">
                  {downloadedPlatform === 'ios' ? '¡Descarga iniciada!' : 'Descargar para iPhone'}
                </span>
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 shrink-0 shadow-sm ${
                    downloadedPlatform === 'ios'
                      ? 'bg-brand-primary text-white'
                      : 'bg-white text-[#133D3C] group-hover:bg-brand-primary group-hover:text-white'
                  }`}
                >
                  {downloadedPlatform === 'ios' ? (
                    <CheckCircle2 className="w-5 h-5 stroke-[2.4]" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5 stroke-[2.4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </span>
              </div>
            </button>
          </div>

          {/* Enlace inferior de regreso */}
          <div className="mt-6 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-primary transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver a la página principal</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
