import React from 'react';
import { QrCode, ScanBarcode, BarChart3, ShieldCheck, BellRing, CheckCircle2 } from 'lucide-react';
import { StepCarousel, CarouselStep } from './StepCarousel.tsx';
import { ScrollReveal } from '../ui/ScrollReveal.tsx';
import tiendaImg from '../../assets/images/tienda.png';
import cardTiendasImg from '../../assets/images/card-tiendas.png';
import gearsIcon from '../../assets/icons/features/gears.png';
import homeIcon from '../../assets/icons/features/home.png';
import loadingIcon from '../../assets/icons/features/loading.png';
import menuIcon from '../../assets/icons/features/menu.png';

interface HowItWorksProps {
  onOpenDownload: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenDownload }) => {
  const steps: CarouselStep[] = [
    {
      number: '01',
      title: 'Instala la app y registra tu bodega',
      description:
        'Descarga Fiamas Tendero en Android o iPhone, registra tu DNI (8 dígitos), celular (9 dígitos), nombre y dirección de tu tienda (y RUC opcional) y valida con código SMS.',
      extra: (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
          <div className="bg-surface-yellow-soft p-3 rounded-xl border border-brand-primary/20">
            <span className="text-[11px] text-ink-soft block">DNI (8 dígitos)</span>
            <span className="text-sm font-extrabold text-ink">45892103</span>
          </div>
          <div className="bg-surface-yellow-soft p-3 rounded-xl border border-brand-primary/20">
            <span className="text-[11px] text-ink-soft block">Celular (Perú)</span>
            <span className="text-sm font-extrabold text-ink">+51 987 654 321</span>
          </div>
          <div className="bg-surface-yellow-soft p-3 rounded-xl border border-brand-primary/20">
            <span className="text-[11px] text-ink-soft block">Código SMS OTP</span>
            <span className="text-sm font-extrabold text-brand-primary tracking-widest">4 8 2 9 1 0</span>
          </div>
        </div>
      )
    },
    {
      number: '02',
      title: 'Organiza tu inventario y categorías',
      description:
        'Crea categorías con colores e íconos, añade fotos a tus productos y regístralos por unidad o por peso (kg) usando el lector de códigos de barras.',
      extra: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-3 bg-surface-cyan/45 rounded-xl border border-brand-primary/25 flex justify-between items-center">
            <div>
              <span className="text-xs font-extrabold text-ink block">Arroz Extra (Peso)</span>
              <span className="text-[11px] text-ink-soft">Venta por Kilo (kg)</span>
            </div>
            <span className="text-sm font-extrabold text-brand-primary">S/ 4.20 /kg</span>
          </div>
          <div className="p-3 bg-surface-cyan/45 rounded-xl border border-brand-primary/25 flex justify-between items-center">
            <div>
              <span className="text-xs font-extrabold text-ink block">Aceite Vegetal 1L</span>
              <span className="text-[11px] text-ink-soft">Escáner de barras</span>
            </div>
            <span className="text-sm font-extrabold text-brand-primary">S/ 8.50 /un</span>
          </div>
        </div>
      )
    },
    {
      number: '03',
      title: 'Vincula vecinos con QR y asigna límites',
      description:
        'Exporta o comparte el código QR de tu tienda para vincular clientes al instante, define su límite de crédito y consulta su Ranking de Scoring (0–100).',
      extra: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-extrabold text-ink block">Doña Rosaura</span>
              <span className="text-[11px] text-emerald-700 font-bold flex items-center gap-1">
                <QrCode className="w-3 h-3" /> Score 95/100 • Top 1
              </span>
            </div>
            <span className="text-sm font-extrabold text-brand-primary">S/ 42.50</span>
          </div>
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-extrabold text-ink block">Don Carlos</span>
              <span className="text-[11px] text-amber-800 font-bold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Cerca al límite (S/ 200)
              </span>
            </div>
            <span className="text-sm font-extrabold text-amber-800">S/ 185.00</span>
          </div>
        </div>
      )
    },
    {
      number: '04',
      title: 'Despacha con escáner y cobra por WhatsApp',
      description:
        'Anota fiados al instante, envía vouchers PNG con el logo de tu tienda en 3 tonos (Respetuoso, Firme o Urgente) y cobra pagos múltiples en Efectivo, Yape o Plin.',
      extra: (
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-bold text-ink">
            <ScanBarcode className="w-5 h-5 text-brand-primary shrink-0" />
            <span>2.5 kg Arroz + 1 Aceite = Total fiado: S/ 19.00</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold bg-brand-primary text-white px-3 py-1 rounded-full">
            <BellRing className="w-3.5 h-3.5" /> Voucher WhatsApp (Respetuoso)
          </span>
        </div>
      )
    },
    {
      number: '05',
      title: 'Visualiza gráficas y exporta reportes PDF',
      description:
        'Filtra tus resultados por hoy, semana, mes o histórico, descarga 5 reportes PDF desde tu celular y activa la sincronización en la nube (Premium).',
      extra: (
        <div className="grid grid-cols-2 gap-2.5 text-center">
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
            <span className="text-[11px] text-emerald-800 font-bold block">Cobros (Efectivo / Yape / Plin)</span>
            <span className="text-lg font-extrabold text-emerald-700">S/ 1,420.00</span>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <span className="text-[11px] text-ink-soft font-bold block flex items-center justify-center gap-1">
              <BarChart3 className="w-3.5 h-3.5 text-brand-primary" /> 5 Reportes PDF
            </span>
            <span className="text-lg font-extrabold text-ink">Listos para exportar</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="como-funciona" className="fm-section scroll-mt-20">
      <div className="fm-container bg-surface-yellow space-y-16 sm:space-y-24">
        {/* Tarjeta blanca introductoria con íconos decorativos al frente */}
        <div className="relative max-w-[1280px] mx-auto">
          <img
            src={homeIcon}
            alt=""
            aria-hidden="true"
            className="hidden md:block absolute -top-9 -left-4 lg:-left-7 z-20 w-16 lg:w-20 drop-shadow-lg animate-floaty pointer-events-none"
          />
          <img
            src={gearsIcon}
            alt=""
            aria-hidden="true"
            className="hidden md:block absolute -top-10 -right-4 lg:-right-7 z-20 w-20 lg:w-24 drop-shadow-lg animate-floaty [animation-delay:1s] pointer-events-none"
          />

          <ScrollReveal variant="up">
            <div className="fm-card px-8 sm:px-14 py-7 sm:py-8 text-center">
              <p className="text-lg sm:text-[22px] leading-relaxed text-ink">
                Poner en marcha <strong>Fiamas en tu tienda</strong> toma menos de 3 minutos. Sigue estos{' '}
                <strong>5 pasos sencillos</strong> para digitalizar tu libreta de fiados y empezar a cobrar a tiempo.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Carrusel interactivo 01 - 05 */}
        <ScrollReveal variant="zoom" delay={90}>
          <StepCarousel
            steps={steps}
            image={tiendaImg}
            imageAlt="Cómo funciona Fiamas en tu bodega"
            imageClassName="w-[44%] -right-6 xl:-right-10 translate-y-6"
          />
        </ScrollReveal>

        {/* Banner intermedio de acción */}
        <ScrollReveal variant="up" className="max-w-[1040px] mx-auto">
          <div className="bg-surface-yellow-soft rounded-[28px] sm:rounded-[34px] px-6 sm:px-12 py-8 sm:py-10 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
            <div className="flex items-center gap-5">
              <img
                src={cardTiendasImg}
                alt="Tu bodega digital"
                className="w-32 sm:w-40 object-contain drop-shadow-lg"
              />
              <div className="hidden sm:flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl text-xs font-extrabold text-ink shadow-xs">
                  <img src={loadingIcon} alt="" className="w-5 h-5 object-contain" /> Sincronización en tiempo real
                </span>
                <span className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl text-xs font-extrabold text-ink shadow-xs">
                  <img src={menuIcon} alt="" className="w-5 h-5 object-contain" /> Catálogo por unidad y peso
                </span>
                <span className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl text-xs font-extrabold text-brand-primary shadow-xs">
                  <CheckCircle2 className="w-4 h-4" /> Sin costo de instalación
                </span>
              </div>
            </div>

            <div className="lg:w-[50%] text-center lg:text-left space-y-4">
              <p className="font-display text-xl sm:text-[26px] leading-[1.25] text-ink">
                ¿Listo para <strong className="text-brand-primary">configurar tu tienda</strong> y olvidar el papel?
              </p>
              <button onClick={onOpenDownload} className="fm-btn">
                Descargar App ahora
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
