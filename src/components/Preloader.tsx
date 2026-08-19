import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        // Accelerating progress curve
        const increment = prev < 60 ? Math.floor(Math.random() * 12) + 6 : Math.floor(Math.random() * 18) + 12;
        return Math.min(100, prev + increment);
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[99999] bg-[#07080a] flex flex-col justify-between p-6 md:p-12 select-none overflow-hidden"
        >
          {/* Background subtle noise and glow */}
          <div className="absolute inset-0 bg-radial-gradient-dojo pointer-events-none opacity-40" />

          {/* Top Bar */}
          <div className="flex justify-between items-center text-xs font-mono tracking-widest text-zinc-500 uppercase z-10">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-dojo-beltGlow animate-ping" />
              SISTEMA CARREGANDO
            </span>
            <span>2026 // EXP 01</span>
          </div>

          {/* Center Brand Identity */}
          <div className="my-auto text-center z-10">
            {/* Kanji Monogram */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-dojo-beltGlow/30 bg-dojo-900/80 mb-6"
            >
              <span className="font-kanji text-2xl text-dojo-gold font-bold">柔道</span>
            </motion.div>

            {/* Creator Name */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-7xl font-display font-extrabold tracking-tight text-white uppercase"
            >
              MATH <span className="text-stroke-amber">ALVES</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-3 text-xs md:text-sm font-mono tracking-[0.35em] text-zinc-400 uppercase"
            >
              DO TATAME À ARENA — STREAMER & JUDOKA
            </motion.p>
          </div>

          {/* Bottom Loading Metrics */}
          <div className="w-full max-w-xl mx-auto z-10">
            <div className="flex justify-between items-end mb-2">
              <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
                INICIALIZANDO ASSETS & TATAME
              </span>
              <span className="text-lg md:text-2xl font-mono font-bold text-dojo-gold tabular-nums">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>

            {/* Progress bar with glowing tip */}
            <div className="relative w-full h-[3px] bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-dojo-belt via-dojo-beltGlow to-arena-cyan shadow-[0_0_12px_rgba(217,119,36,0.8)]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
