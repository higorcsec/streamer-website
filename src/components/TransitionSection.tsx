import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldAlert, Swords } from 'lucide-react';
import { sound } from '../utils/audio';

export const TransitionSection: React.FC = () => {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-b from-[#0c0d12] via-[#08090d] to-[#07080a] border-y border-white/5 select-none">
      
      {/* Background Animated Energy Streamers */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-dojo-belt via-dojo-gold to-arena-cyan transform -rotate-2" />
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-arena-cyan via-purple-500 to-dojo-belt transform rotate-1 opacity-50" />
      </div>

      {/* Kinetic Marquee Streamer Ribbon - Top */}
      <div className="flex whitespace-nowrap overflow-hidden py-3 bg-dojo-950/60 border-y border-dojo-belt/30 transform -rotate-1">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
          className="flex items-center gap-8 text-xs font-mono font-bold tracking-[0.3em] uppercase text-dojo-gold/80"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <React.Fragment key={i}>
              <span className="flex items-center gap-2">
                <ShieldAlert className="w-3.5 h-3.5 text-dojo-beltGlow" />
                DO TATAME PARA A ARENA
              </span>
              <span className="text-zinc-600">///</span>
              <span className="flex items-center gap-2 text-arena-cyan">
                <Zap className="w-3.5 h-3.5" />
                DISCIPLINA MARCIAL × FPS COMPETITIVO
              </span>
              <span className="text-zinc-600">///</span>
            </React.Fragment>
          ))}
        </motion.div>
      </div>

      {/* Central Statement Box */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center my-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/[0.03] border border-white/10 mb-6"
        >
          <Swords className="w-4 h-4 text-arena-cyan" />
          <span className="text-xs font-mono tracking-widest text-zinc-300 uppercase">
            A METAMORFOSE DO COMPETIDOR
          </span>
        </motion.div>

        <h3 className="text-2xl sm:text-4xl md:text-5xl font-display font-extrabold uppercase tracking-tight text-white leading-tight">
          O TATAME FORJA A MENTE.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-dojo-beltGlow via-white to-arena-cyan">
            A ARENA DIGITAL TESTA OS REFLEXOS.
          </span>
        </h3>

        <p className="mt-4 text-sm md:text-base text-zinc-400 max-w-xl mx-auto font-normal">
          Conectando a postura marcial aos 360Hz de taxa de atualização. Seja no dojô ou no clutch 1v3, o princípio nunca muda: manter a calma e executar com precisão cirúrgica.
        </p>
      </div>

      {/* Kinetic Marquee Streamer Ribbon - Bottom (Reverse Direction) */}
      <div className="flex whitespace-nowrap overflow-hidden py-3 bg-arena-surface/80 border-y border-arena-cyan/30 transform rotate-1">
        <motion.div
          animate={{ x: [-1000, 0] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="flex items-center gap-8 text-xs font-mono font-bold tracking-[0.3em] uppercase text-arena-cyan/80"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <React.Fragment key={i}>
              <span>CS2 // BRAWLHALLA // RANKED ARENA</span>
              <span className="text-zinc-600">///</span>
              <span className="text-dojo-gold">MATH ALVES // SÃO PAULO FC JUDÔ</span>
              <span className="text-zinc-600">///</span>
              <span>HIGH PERFORMANCE STREAM</span>
              <span className="text-zinc-600">///</span>
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
