import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Flame, Trophy, Sparkles, Smile } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audio';

interface FloatingReaction {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

export const EmotesPlayground: React.FC = () => {
  const [reactions, setReactions] = useState<FloatingReaction[]>([]);
  const [activeEmoteText, setActiveEmoteText] = useState<string>('Clique nos emotes para interagir com a live!');

  const triggerHeartReaction = (e: React.MouseEvent) => {
    sound.playHeartChime();
    setActiveEmoteText('Muito carinho da comunidade! ❤️');

    // Spawn 12 floating hearts across the screen
    const newHearts: FloatingReaction[] = Array.from({ length: 12 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * (window.innerWidth - 100) + 50,
      y: window.innerHeight - 100,
      emoji: '❤️',
    }));

    setReactions((prev) => [...prev, ...newHearts]);
    setTimeout(() => {
      setReactions((prev) => prev.filter((r) => !newHearts.some((nh) => nh.id === r.id)));
    }, 2000);
  };

  const triggerVictoryReaction = () => {
    sound.playTatameImpact();
    setActiveEmoteText('Vitória no tatame e no servidor! 🥋🔥');

    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#e5ad35', '#d97724', '#ffffff'],
    });
  };

  const triggerHypeReaction = () => {
    sound.playHypeCheer();
    setActiveEmoteText('HYPE TOTAL! GG DEMAIS! 🎉⚡');

    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.7 },
      colors: ['#00f5ff', '#ff2d55', '#d97724', '#ffffff', '#fedf00'],
    });
  };

  return (
    <section className="relative py-16 md:py-24 bg-[#0a0c10] border-t border-white/5 overflow-hidden select-none">
      
      {/* Floating Reaction Sprites Render */}
      <div className="fixed inset-0 pointer-events-none z-[9999]">
        <AnimatePresence>
          {reactions.map((r) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 1, scale: 0.5, x: r.x, y: r.y }}
              animate={{ opacity: 0, scale: 1.8, y: r.y - 350, x: r.x + (Math.random() * 80 - 40) }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
              className="absolute text-3xl select-none"
            >
              {r.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-widest text-dojo-gold uppercase mb-3">
            <Smile className="w-3.5 h-3.5" />
            EXPRESSÕES & PERSONALIDADE
          </div>

          <h3 className="text-2xl sm:text-4xl font-display font-black uppercase text-white tracking-tight">
            OS EMOTES OFICIAIS DO CANAL
          </h3>

          <p className="mt-2 text-xs md:text-sm font-mono text-zinc-400">
            {activeEmoteText}
          </p>
        </div>

        {/* 3 Interactive Emote Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          
          {/* 1. Apaixonado Emote */}
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={triggerHeartReaction}
            onMouseEnter={() => sound.playHover()}
            data-cursor="hype"
            data-cursor-text="LOVE"
            className="group relative p-6 rounded-3xl bg-dojo-900/60 border border-rose-500/30 hover:border-rose-500/80 shadow-xl hover:shadow-rose-500/20 transition-all cursor-pointer flex flex-col items-center text-center overflow-hidden"
          >
            <div className="relative w-36 h-36 mb-4 flex items-center justify-center">
              <img
                src="/assets/images/emote-heart.png"
                alt="Emote Apaixonado"
                className="w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(244,63,94,0.3)] group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            <span className="font-display font-bold text-base md:text-lg uppercase text-white group-hover:text-rose-400 transition-colors flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              APAIXONADO // CARINHO
            </span>

            <span className="text-[11px] font-mono text-zinc-400 mt-1">
              Clique para mandar corações na tela
            </span>
          </motion.div>

          {/* 2. Feliz / Vitória Emote */}
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={triggerVictoryReaction}
            onMouseEnter={() => sound.playHover()}
            data-cursor="dojo"
            data-cursor-text="IPPON!"
            className="group relative p-6 rounded-3xl bg-dojo-900/60 border border-dojo-gold/30 hover:border-dojo-gold/80 shadow-xl hover:shadow-dojo-gold/20 transition-all cursor-pointer flex flex-col items-center text-center overflow-hidden"
          >
            <div className="relative w-36 h-36 mb-4 flex items-center justify-center">
              <img
                src="/assets/images/emote-victory.png"
                alt="Emote Feliz e Vitorioso"
                className="w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(229,173,53,0.3)] group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            <span className="font-display font-bold text-base md:text-lg uppercase text-white group-hover:text-dojo-gold transition-colors flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-dojo-gold" />
              VITÓRIA // NO TATAME
            </span>

            <span className="text-[11px] font-mono text-zinc-400 mt-1">
              Clique para celebrar a vitória
            </span>
          </motion.div>

          {/* 3. Hype Emote */}
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={triggerHypeReaction}
            onMouseEnter={() => sound.playHover()}
            data-cursor="hype"
            data-cursor-text="HYPE!"
            className="group relative p-6 rounded-3xl bg-dojo-900/60 border border-arena-cyan/30 hover:border-arena-cyan/80 shadow-xl hover:shadow-arena-cyan/20 transition-all cursor-pointer flex flex-col items-center text-center overflow-hidden"
          >
            <div className="relative w-36 h-36 mb-4 flex items-center justify-center">
              <img
                src="/assets/images/emote-hype.png"
                alt="Emote Hype"
                className="w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(0,245,255,0.3)] group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            <span className="font-display font-bold text-base md:text-lg uppercase text-white group-hover:text-arena-cyan transition-colors flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              HYPE // MODO DEUS
            </span>

            <span className="text-[11px] font-mono text-zinc-400 mt-1">
              Clique para soltar chuva de confetes
            </span>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
