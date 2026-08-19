import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Radio, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sound } from '../utils/audio';

interface NavbarProps {
  isMuted: boolean;
  onToggleSound: () => void;
  isLive: boolean;
  onToggleLive?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isMuted, onToggleSound, isLive, onToggleLive }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Início', href: '#hero' },
    { label: 'Quem É', href: '#sobre' },
    { label: 'Judô', href: '#judo' },
    { label: 'Setup', href: '#setup' },
    { label: 'Conteúdo', href: '#conteudo' },
    { label: 'YouTube', href: '#youtube' },
    { label: 'Comunidade', href: '#comunidade' },
    { label: 'Redes', href: '#redes' },
  ];

  const handleNavClick = (href: string) => {
    sound.playClick();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-[#07080a]/85 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/50'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <a
            href="#hero"
            onClick={() => sound.playClick()}
            onMouseEnter={() => sound.playHover()}
            className="group flex items-center gap-3 select-none"
            data-cursor="view"
            data-cursor-text="MATH"
          >
            <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-dojo-900 to-dojo-850 border border-dojo-belt/40 flex items-center justify-center transition-transform group-hover:scale-105">
              <span className="font-kanji font-bold text-dojo-gold text-base">柔</span>
              <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-arena-cyan" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm md:text-base tracking-wider text-white group-hover:text-dojo-gold transition-colors uppercase">
                MATH <span className="text-dojo-beltGlow">ALVES</span>
              </span>
              <span className="font-mono text-[9px] tracking-widest text-zinc-400 uppercase">
                DO TATAME À ARENA
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] backdrop-blur-md px-4 py-1.5 rounded-full border border-white/5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                onMouseEnter={() => sound.playHover()}
                data-cursor="hover"
                className="px-3.5 py-1 text-xs font-mono font-medium tracking-wider text-zinc-300 hover:text-white transition-all rounded-full hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions: Live Pill + Sound Toggle + CTA */}
          <div className="flex items-center gap-3">
            {/* Live Indicator Pill */}
            <a
              href="https://twitch.tv/mathalves"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.playHover()}
              onClick={() => sound.playClick()}
              data-cursor="play"
              data-cursor-text="TWITCH"
              className={`flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider transition-all border ${
                isLive
                  ? 'bg-rose-950/60 border-rose-500/50 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.3)] animate-pulse'
                  : 'bg-zinc-900/60 border-zinc-700/50 text-zinc-400'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-rose-500 animate-ping' : 'bg-zinc-500'}`} />
              <span>{isLive ? 'AO VIVO' : 'OFFLINE'}</span>
            </a>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                onToggleSound();
                sound.playClick();
              }}
              onMouseEnter={() => sound.playHover()}
              title={isMuted ? 'Ativar Efeitos Sonoros' : 'Mutar Efeitos Sonoros'}
              aria-label="Controle de áudio"
              className="p-2 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/5 text-zinc-300 hover:text-white transition-colors"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-zinc-500" />
              ) : (
                <div className="flex items-center gap-1">
                  <Volume2 className="w-4 h-4 text-arena-cyan" />
                  <span className="hidden sm:flex items-end gap-0.5 h-3">
                    <span className="w-0.5 h-2 bg-arena-cyan animate-pulse" />
                    <span className="w-0.5 h-3 bg-arena-cyan animate-pulse delay-75" />
                    <span className="w-0.5 h-1.5 bg-arena-cyan animate-pulse delay-150" />
                  </span>
                </div>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                sound.playClick();
              }}
              aria-label="Abrir Menu"
              className="lg:hidden p-2 rounded-lg bg-white/[0.04] text-zinc-200 hover:text-white border border-white/5"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#07080a]/95 backdrop-blur-2xl flex flex-col justify-between p-6 pt-24 lg:hidden"
          >
            {/* Background art watermark */}
            <div className="absolute right-4 bottom-12 opacity-10 pointer-events-none w-64 h-64 overflow-hidden">
              <img
                src="/assets/images/emote-hype.png"
                alt="Emote Hype"
                className="w-full h-full object-contain filter grayscale"
              />
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-mono tracking-widest text-dojo-beltGlow uppercase">
                NAVEGAÇÃO PRINCIPAL
              </span>
              <div className="flex flex-col gap-2">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-2xl font-display font-bold text-zinc-300 hover:text-dojo-gold transition-colors py-2 border-b border-white/5 flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-mono text-zinc-600">0{idx + 1}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Mobile Footer CTAs */}
            <div className="flex flex-col gap-3 pt-6 border-t border-white/10">
              <a
                href="https://twitch.tv/mathalves"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-dojo-belt to-dojo-beltGlow text-white font-display font-bold text-center text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-dojo-beltGlow/30"
              >
                <Radio className="w-4 h-4" />
                <span>ASSISTIR TRANSMISSÃO</span>
              </a>
              <div className="flex justify-between items-center text-xs font-mono text-zinc-500 pt-2">
                <span>© 2026 MATH ALVES</span>
                <span className="text-arena-cyan">@twt_mathalves</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
