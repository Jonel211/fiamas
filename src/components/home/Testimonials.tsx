import React, { useState } from 'react';
import { Star, MapPin } from 'lucide-react';
import { TESTIMONIALS } from '../../data/landingData.ts';
import { ScrollReveal } from '../ui/ScrollReveal.tsx';

const CARD_STYLES = [
  {
    bg: 'bg-[#F3F4FA]',
    quoteColor: 'text-[#CBD5E1]',
    restingTransform: 'lg:-rotate-[8deg] lg:translate-y-7 lg:translate-x-10 lg:z-10'
  },
  {
    bg: 'bg-[#E5F4F3]',
    quoteColor: 'text-[#B8D8D6]',
    restingTransform: 'lg:rotate-0 lg:translate-y-0 lg:z-20'
  },
  {
    bg: 'bg-[#FDF2DC]',
    quoteColor: 'text-[#E3D2B3]',
    restingTransform: 'lg:rotate-[8deg] lg:translate-y-7 lg:-translate-x-10 lg:z-10'
  }
];

export const Testimonials: React.FC = () => {
  const [isDeckHovered, setIsDeckHovered] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section className="py-20 sm:py-28 bg-white text-ink overflow-x-clip">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Cabecera */}
        <ScrollReveal variant="up">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
            <h2 className="fm-title">Experiencias de comerciantes</h2>
            <p className="text-base sm:text-xl text-slate-600 mt-4 leading-relaxed">
              Tiendas y abarrotes que reemplazaron el cuaderno por un control claro y transparente.
            </p>
          </div>
        </ScrollReveal>

        {/* Abanico interactivo: al pasar el mouse se despliegan y enderezan verticalmente; al salir vuelven a su posición */}
        <ScrollReveal variant="up" delay={80}>
          <div
            onMouseEnter={() => setIsDeckHovered(true)}
            onMouseLeave={() => {
              setIsDeckHovered(false);
              setActiveIdx(null);
            }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-7 items-stretch pt-2 pb-10 lg:py-8"
          >
            {TESTIMONIALS.map((t, idx) => {
              const style = CARD_STYLES[idx % CARD_STYLES.length];
              const isCardFocused = activeIdx === idx;

              const transformClasses = isDeckHovered
                ? isCardFocused
                  ? 'lg:rotate-0 lg:translate-x-0 lg:-translate-y-3 lg:z-30 shadow-[0_24px_55px_rgba(15,23,42,0.16)]'
                  : 'lg:rotate-0 lg:translate-x-0 lg:translate-y-0 lg:z-20 shadow-[0_14px_35px_rgba(15,23,42,0.09)]'
                : `${style.restingTransform} shadow-[0_18px_45px_rgba(15,23,42,0.11)]`;

              return (
                <article
                  key={t.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`relative rounded-md ${style.bg} p-7 sm:p-9 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${transformClasses}`}
                >
                  <div>
                    {/* Comillas decorativas */}
                    <svg
                      className={`w-9 h-9 mb-4 fill-current ${style.quoteColor}`}
                      viewBox="0 0 36 28"
                      aria-hidden="true"
                    >
                      <path d="M15.6 0v5.4c-3.9.9-6.6 3.5-7 7.6h7V28H0V14.7C0 5.7 5.6.9 15.6 0zm20.4 0v5.4c-3.9.9-6.6 3.5-7 7.6h7V28H20.4V14.7c0-9 5.6-13.8 15.6-14.7z" />
                    </svg>

                    {/* 5 Estrellas */}
                    <div className="flex items-center gap-1 mb-5">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-[18px] h-[18px] fill-[#E0AA3D] text-[#E0AA3D]" />
                      ))}
                    </div>

                    {/* Testimonio */}
                    <p className="text-[15px] sm:text-base text-[#1E293B] leading-relaxed">
                      “{t.quote}”
                    </p>
                  </div>

                  <div className="mt-7">
                    {/* Píldora de logro */}
                    <div className="mb-5">
                      <span className="inline-block bg-white text-[#1D9492] text-xs font-bold px-3.5 py-1.5 rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
                        {t.recoveredAmount}
                      </span>
                    </div>

                    {/* Autor */}
                    <div className="pt-5 border-t border-slate-900/10 flex items-center gap-3.5">
                      <img
                        src={t.image}
                        alt={t.name}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full object-cover shadow-xs"
                      />
                      <div>
                        <h4 className="font-display font-bold text-sm sm:text-[15px] text-[#0F172A] leading-tight">
                          {t.name}
                        </h4>
                        <p className="text-xs text-slate-600 mt-0.5">{t.businessName}</p>
                        <p className="text-xs font-medium text-[#1D9492] flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 shrink-0" /> {t.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
