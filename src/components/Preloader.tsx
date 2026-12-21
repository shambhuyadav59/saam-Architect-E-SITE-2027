import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrandLogo } from './BrandLogo';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 1450);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0C0C0B] px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center"
          >
            <BrandLogo size="xl" variant="emblem" showWordmark={false} />

            <div className="mt-7 flex flex-col items-center">
              <div className="flex items-end gap-3">
                <span
                  className="font-serif text-3xl sm:text-4xl font-medium uppercase tracking-[0.3em] leading-[0.86] text-[#F7F4EF]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  SAAM
                </span>
                <img
                  src="/assets/portfolio/architect-wordmark-dark.png"
                  alt="Architect"
                  className="h-6 sm:h-7 w-auto object-contain mb-[2px]"
                />
              </div>

              <p className="font-serif italic text-sm tracking-[0.12em] text-[#C9A84C]/90 mt-2.5">
                Designing Dreams. Building Legacies.
              </p>

              {/* Precision Hairline Progress Bar */}
              <div className="w-40 h-[1px] bg-white/10 mt-7 overflow-hidden relative">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 origin-left bg-gradient-to-r from-[#4A6FA5] via-[#C9A84C] to-[#F7F4EF]"
                />
              </div>

              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#8E8980] mt-3.5">
                Architectural Monograph · Edition 2026
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
