import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Shield, Gamepad2, Sparkles, ChevronDown } from 'lucide-react';
import { sound } from '../utils/audio';

interface HeroProps {
  isLive: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isLive }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    // Calculate normalized -1 to 1 coordinates
    const x = (clientX / innerWidth - 0.5) * 2;
    const y = (clientY / innerHeight - 0.5) * 2;
    setMousePos({ x, y });
  };

  const scrollToNext = () => {
    sound.playClick();
    const nextSection = document.getElementById('sobre');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#07080a] pt-20 pb-16"
    >
      {/* Dynamic Lighting Mesh based on mouse */}
      <div
        className="absolute inset-0 pointer-events-none transition-transform duration-700 ease-out opacity-60"
        style={{
          transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)`,
        }}
      >
        {/* Warm amber dojo glow left */}
        <div className="absolute top-1/4 left-10 w-[500px] h-[500px] rounded-full bg-dojo-beltGlow/15 blur-[120px]" />
        {/* Cool cyan arena glow right */}
        <div className="absolute bottom-1/4 right-10 w-[600px] h-[600px] rounded-full bg-arena-cyan/15 blur-[140px]" />
      </div>

      {/* Background Subtle Japanese Kanji Calligraphy Watermark */}
      <div className="absolute inset-0 flex items-center justify-between px-6 pointer-events-none select-none opacity-[0.035] overflow-hidden">
        <span className="font-kanji text-[22vw] font-black text-white leading-none">柔道</span>
        <span className="font-kanji text-[22vw] font-black text-white leading-none">闘志</span>
      </div>

      {/* Main Hero Grid Composition */}
      <div className="relative max-w-7xl mx-auto px-4 md:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[calc(100vh-140px)]">
        
        {/* Left Col: Giant Kinetic Typography & Story Statement */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left order-2 lg:order-1 pt-6 lg:pt-0">
          
          {/* Metadata badges row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-2 md:gap-3 mb-4"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-dojo-belt/40 text-dojo-gold text-[11px] font-mono tracking-wider uppercase">
              <Shield className="w-3.5 h-3.5 text-dojo-beltGlow" />
              FAIXA MARROM JUDÔ
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-arena-cyan/30 text-arena-cyan text-[11px] font-mono tracking-wider uppercase">
              <Gamepad2 className="w-3.5 h-3.5" />
              COMPETITIVE GAMING
            </span>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-[11px] font-mono tracking-wider uppercase">
              SÃO PAULO // BR
            </span>
          </motion.div>

          {/* Main Giant Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[5.8rem] xl:text-[6.5rem] font-display font-black tracking-tighter leading-[0.9] text-white uppercase">
              MATH
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-dojo-gold via-white to-arena-cyan">
                ALVES
              </span>
            </h1>
          </motion.div>

          {/* Slogan & Core Philosophy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 text-base md:text-lg lg:text-xl text-zinc-300 max-w-xl font-normal leading-relaxed"
          >
            A mente forjada no tatame. Os reflexos calibrados na arena. Uma transmissão onde{' '}
            <strong className="text-white font-semibold">disciplina marcial</strong> e{' '}
            <strong className="text-arena-cyan font-semibold">alta performance gamer</strong> convergem em comunidade.
          </motion.p>

          {/* CTAs Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            {/* Primary Magnetic Button */}
            <a
              href="https://twitch.tv/mathalves"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.playHover()}
              onClick={() => sound.playClick()}
              data-cursor="play"
              data-cursor-text="TWITCH"
              className="relative group px-8 py-4 rounded-xl bg-gradient-to-r from-dojo-belt via-dojo-beltGlow to-amber-500 text-white font-display font-bold text-sm tracking-wider uppercase flex items-center gap-3 shadow-xl shadow-dojo-beltGlow/25 hover:shadow-dojo-beltGlow/40 hover:scale-[1.02] transition-all overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Play className="w-4 h-4 fill-white" />
                ASSISTIR TRANSMISSÃO
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>

            {/* Secondary Button */}
            <a
              href="#judo"
              onClick={(e) => {
                e.preventDefault();
                sound.playTatameImpact();
                document.getElementById('judo')?.scrollIntoView({ behavior: 'smooth' });
              }}
              onMouseEnter={() => sound.playHover()}
              data-cursor="dojo"
              data-cursor-text="DOJO"
              className="px-6 py-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-dojo-belt/50 text-zinc-200 hover:text-white font-display font-bold text-sm tracking-wider uppercase transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-dojo-gold" />
              CONHECER A JORNADA
            </a>
          </motion.div>

          {/* Micro Stats Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg"
          >
            <div>
              <span className="block text-[10px] font-mono text-zinc-500 uppercase">GRADUAÇÃO</span>
              <span className="font-display font-bold text-white text-base md:text-lg">FAIXA MARROM</span>
            </div>
            <div>
              <span className="block text-[10px] font-mono text-zinc-500 uppercase">MODALIDADES</span>
              <span className="font-display font-bold text-white text-base md:text-lg">JUDÔ & FPS</span>
            </div>
            <div>
              <span className="block text-[10px] font-mono text-zinc-500 uppercase">TRANSMISSÃO</span>
              <span className="font-display font-bold text-arena-cyan text-base md:text-lg">1080P 60FPS</span>
            </div>
          </motion.div>
        </div>

        {/* Right Col: Layered Cinematic Streamer Portrait Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="lg:col-span-5 relative flex items-center justify-center order-1 lg:order-2"
        >
          {/* Framed Image Container with 3D Tilt Reaction */}
          <div
            className="relative w-full max-w-[420px] lg:max-w-none aspect-[3/4.2] rounded-3xl overflow-hidden border border-white/15 bg-dojo-900/60 shadow-2xl shadow-black/80 group"
            style={{
              transform: `perspective(1000px) rotateY(${mousePos.x * 6}deg) rotateX(${mousePos.y * -6}deg)`,
              transition: 'transform 0.2s ease-out',
            }}
          >
            {/* Background Ambient Glow inside frame */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-transparent to-transparent z-10" />

            {/* Official Streamer Artwork: Setup Battlestation + Judo Gi */}
            <img
              src="/assets/images/animacao 2.webp"
              alt="Math Alves no Setup Gamer com Quimono de Judô"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-[1.02] contrast-[1.05]"
              data-cursor="view"
              data-cursor-text="SETUP"
            />

            {/* Floating Info Overlay on Bottom of Image */}
            <div className="absolute bottom-4 left-4 right-4 z-20 p-4 rounded-2xl bg-dojo-950/85 backdrop-blur-md border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-dojo-belt/20 border border-dojo-beltGlow/50 flex items-center justify-center">
                  <span className="font-kanji text-dojo-gold text-lg font-bold">柔</span>
                </div>
                <div>
                  <h2 className="text-xs font-display font-bold text-white uppercase tracking-wider">
                    SETUP & TATAME
                  </h2>
                  <p className="text-[10px] font-mono text-zinc-400">
                    SÃO PAULO FC JUDÔ // ARENA
                  </p>
                </div>
              </div>

              {/* Status pulse */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-[10px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ONLINE
              </div>
            </div>

            {/* Corner Decorative Tech Notches */}
            <div className="absolute top-4 left-4 z-20 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 text-[9px] font-mono text-zinc-400">
              EXP // 02-BATTLESTATION
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-zinc-500 hover:text-white transition-colors cursor-pointer select-none">
        <button
          onClick={scrollToNext}
          className="flex flex-col items-center gap-1 group"
          aria-label="Rolar para próxima seção"
        >
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-zinc-400 group-hover:text-dojo-gold transition-colors">
            SCROLL TO ENTER
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce text-dojo-beltGlow" />
        </button>
      </div>
    </section>
  );
};
