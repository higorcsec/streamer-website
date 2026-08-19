import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Mouse, Headphones, Keyboard, Cpu, Gamepad2, X, CheckCircle2, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';

interface Hotspot {
  id: string;
  name: string;
  category: string;
  specs: string;
  x: number; // percentage from left
  y: number; // percentage from top
  icon: React.ElementType;
}

export const SetupSection: React.FC = () => {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);

  const hotspots: Hotspot[] = [
    {
      id: 'monitor',
      name: 'Monitores Esports 240Hz / 360Hz',
      category: 'DISPLAY & VISÃO',
      specs: 'Painel Fast-IPS com 0.5ms GtG, taxa de atualização extrema para tracking de mira instantâneo e zero motion blur.',
      x: 35,
      y: 32,
      icon: Monitor,
    },
    {
      id: 'keyboard',
      name: 'Teclado Mecânico Rapid Trigger',
      category: 'ENTRADA & CONTROLE',
      specs: 'Switches magnéticos analógicos com atuação customizável de 0.1mm a 4.0mm para strafes perfeitos no CS2.',
      x: 50,
      y: 63,
      icon: Keyboard,
    },
    {
      id: 'mouse',
      name: 'Mouse Ultralight 8000Hz Polling',
      category: 'MIRA & PRECISÃO',
      specs: 'Sensor óptico de última geração 30K DPI, peso abaixo de 50g, skates 100% PTFE virgem e resposta em microsegundos.',
      x: 72,
      y: 64,
      icon: Mouse,
    },
    {
      id: 'audio',
      name: 'Headset Studio Soundstage & Mic',
      category: 'ÁUDIO & COMUNICAÇÃO',
      specs: 'Drivers planares de estúdio para distinção espacial cirúrgica de passos, recargas e tiros distantes.',
      x: 18,
      y: 67,
      icon: Headphones,
    },
    {
      id: 'rig',
      name: 'Battlestation Dual-PC Streaming',
      category: 'HARDWARE & PROCESSAMENTO',
      specs: 'Processador high-end multi-core, RTX com codificador NVENC dedicado para streaming em 1080p 60fps sem perda de frames.',
      x: 84,
      y: 35,
      icon: Cpu,
    },
    {
      id: 'controller',
      name: 'Pro Controller com Hall Effect',
      category: 'ARENA & FIGHTING GAMES',
      specs: 'Gatilhos instantâneos, sticks magnéticos anti-drift e botões traseiros mapeáveis para fighting games e jogos de ação.',
      x: 82,
      y: 80,
      icon: Gamepad2,
    },
  ];

  return (
    <section
      id="setup"
      className="relative py-24 md:py-36 bg-[#07080a] text-white overflow-hidden border-t border-white/5"
    >
      {/* Background Cyber Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-arena-cyan/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Arena Grid Background Pattern */}
      <div className="absolute inset-0 bg-arena-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-arena-cyan/10 border border-arena-cyan/30 text-xs font-mono tracking-widest text-arena-cyan uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            BATTLESTATION // ESPECIFICAÇÕES
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black uppercase tracking-tight text-white leading-none">
            A ARENA DE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-arena-cyan via-white to-dojo-gold">
              ALTA PERFORMANCE
            </span>
          </h2>

          <p className="mt-4 text-zinc-400 text-sm md:text-base leading-relaxed">
            Cada periférico e componente é ajustado para zero latência, clareza máxima e conforto durante longas sessões de stream e treinos competitivos.
          </p>
        </div>

        {/* Fullscreen Interactive Setup Canvas Frame */}
        <div className="relative w-full aspect-[16/11] md:aspect-[16/10] lg:aspect-[16/9] rounded-3xl overflow-hidden border-2 border-white/10 bg-black shadow-2xl shadow-arena-cyan/10 group">
          
          {/* Main Battlestation Artwork with Gi */}
          <img
            src="/assets/images/animacao 2.webp"
            alt="Battlestation Setup de Math Alves"
            className="w-full h-full object-cover object-center filter brightness-[1.03] contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

          {/* Interactive Glowing Hotspots */}
          {hotspots.map((spot) => {
            const Icon = spot.icon;
            const isSelected = activeHotspot?.id === spot.id;

            return (
              <div
                key={spot.id}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <button
                  onClick={() => {
                    setActiveHotspot(spot);
                    sound.playArenaZap();
                  }}
                  onMouseEnter={() => sound.playHover()}
                  data-cursor="setup"
                  data-cursor-text={spot.name.split(' ')[0]}
                  aria-label={`Ver especificações de ${spot.name}`}
                  className="relative group/btn flex items-center justify-center"
                >
                  {/* Pulsing Target Rings */}
                  <span className="absolute w-8 h-8 rounded-full bg-arena-cyan/30 animate-ping" />
                  <span className={`w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isSelected
                      ? 'bg-arena-cyan text-black scale-110 shadow-[0_0_20px_#00f5ff]'
                      : 'bg-black/80 backdrop-blur-md border border-arena-cyan/60 text-arena-cyan hover:bg-arena-cyan hover:text-black hover:scale-110 shadow-lg'
                  }`}>
                    <Icon className="w-4 h-4 md:w-5 md:h-5" />
                  </span>

                  {/* Tooltip on Desktop Hover */}
                  <span className="hidden lg:group-hover/btn:flex absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 rounded-lg bg-black/90 backdrop-blur-md border border-white/20 text-[10px] font-mono tracking-wider text-white whitespace-nowrap shadow-xl">
                    {spot.name}
                  </span>
                </button>
              </div>
            );
          })}

          {/* Top Instruction Pill */}
          <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[11px] font-mono text-zinc-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-arena-cyan animate-pulse" />
            <span>CLIQUE NOS PONTOS PARA VER SPECS</span>
          </div>

          {/* Active Hotspot Modal Overlay (inside the viewport frame) */}
          <AnimatePresence>
            {activeHotspot && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-auto md:max-w-md z-30 p-6 rounded-2xl bg-black/90 backdrop-blur-xl border border-arena-cyan/50 shadow-2xl"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-arena-cyan uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{activeHotspot.category}</span>
                  </div>
                  <button
                    onClick={() => setActiveHotspot(null)}
                    className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="text-lg md:text-xl font-display font-bold text-white uppercase mb-2">
                  {activeHotspot.name}
                </h3>

                <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
                  {activeHotspot.specs}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick Specs Overview List */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {hotspots.map((h) => {
            const Icon = h.icon;
            return (
              <button
                key={h.id}
                onClick={() => {
                  setActiveHotspot(h);
                  sound.playArenaZap();
                }}
                onMouseEnter={() => sound.playHover()}
                className="p-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 hover:border-arena-cyan/40 text-left transition-all group"
              >
                <Icon className="w-4 h-4 text-arena-cyan mb-2 group-hover:scale-110 transition-transform" />
                <span className="block text-[11px] font-display font-bold text-zinc-200 uppercase truncate">
                  {h.name}
                </span>
                <span className="text-[9px] font-mono text-zinc-500 block truncate">
                  {h.category}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
