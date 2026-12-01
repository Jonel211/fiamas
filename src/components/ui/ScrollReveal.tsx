import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

export type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'zoom';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  threshold?: number;
  className?: string;
  innerClassName?: string;
}

const HIDDEN_STATE: Record<RevealVariant, { opacity: number; x?: number; y?: number; scale?: number }> = {
  up: { opacity: 0, y: 56, scale: 0.97 },
  down: { opacity: 0, y: -48, scale: 0.97 },
  left: { opacity: 0, x: -64, scale: 0.97 },
  right: { opacity: 0, x: 64, scale: 0.97 },
  zoom: { opacity: 0, y: 36, scale: 0.92 }
};

const VISIBLE_STATE = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1
};

/**
 * Componente reutilizable de Scroll Reveal (Animate on Scroll) usando `motion/react`.
 * - Anima al entrar desde abajo mientras el usuario desciende.
 * - Si el bloque queda por encima del viewport (al seguir bajando o al regresar hacia arriba),
 *   se mantiene visible para evitar re-animaciones en la parte superior.
 * - Si sale por la parte inferior al volver a subir, se reinicia para animar nuevamente al bajar.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = 'up',
  delay = 0,
  duration = 650,
  threshold = 0.14,
  className = '',
  innerClassName = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else if (entry.boundingClientRect.top <= 0) {
          // Quedó arriba del viewport: mantener visible para que no re-anime al subir
          setIsVisible(true);
        } else {
          // Quedó debajo del viewport: reiniciar para que vuelva a animar al bajar
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -60px 0px'
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        className={`h-full will-change-[transform,opacity] ${innerClassName}`}
        initial={HIDDEN_STATE[variant]}
        animate={isVisible ? VISIBLE_STATE : HIDDEN_STATE[variant]}
        transition={{
          duration: isVisible ? duration / 1000 : 0.25,
          delay: isVisible ? delay / 1000 : 0,
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
