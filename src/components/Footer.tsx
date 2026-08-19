import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, ArrowUp, Copy, Check, Shield, Sparkles, Heart } from 'lucide-react';
import { sound } from '../utils/audio';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = 'contato@mathalves.com.br';

  const handleCopyEmail = () => {
    sound.playClick();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#050608] text-white pt-24 pb-12 overflow-hidden border-t border-white/10 select-none">
      
      {/* Background Giant Watermark Typography */}
      <div className="absolute inset-x-0 bottom-1/3 flex justify-center pointer-events-none opacity-[0.03] select-none overflow-hidden">
        <span className="font-display font-black text-[22vw] text-white tracking-tighter uppercase leading-none whitespace-nowrap">
          MATH ALVES
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Big Final Dramatic CTA Block */}
        <div className="max-w-4xl mx-auto text-center mb-20 md:mb-28">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-widest text-dojo-gold uppercase mb-6">
            <Radio className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
            CRONOGRAMA // SEG A SEX ÀS 19H00
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black uppercase tracking-tight text-white leading-[0.95] mb-6">
            NOS VEMOS NA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-dojo-beltGlow via-white to-arena-cyan">
              PRÓXIMA LIVE.
            </span>
          </h2>

          <p className="text-base md:text-lg text-zinc-400 max-w-xl mx-auto mb-10 leading-relaxed">
            Seja para aprender técnicas de judô, torcer nos clutches mais disputados ou simplesmente trocar uma ideia na resenha: o dojô está sempre de portas abertas.
          </p>

          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://twitch.tv/mathalves"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.playHover()}
              onClick={() => sound.playClick()}
              data-cursor="play"
              data-cursor-text="TWITCH"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-dojo-belt via-dojo-beltGlow to-amber-500 text-white font-display font-bold text-sm tracking-wider uppercase flex items-center gap-2.5 shadow-xl shadow-dojo-beltGlow/30 hover:scale-105 transition-all"
            >
              <Radio className="w-4 h-4" />
              ASSISTIR LIVE NA TWITCH
            </a>

            <a
              href="https://discord.gg/mathalves"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.playHover()}
              onClick={() => sound.playClick()}
              data-cursor="play"
              data-cursor-text="DISCORD"
              className="px-8 py-4 rounded-xl bg-[#5865F2] hover:bg-[#4752C4] text-white font-display font-bold text-sm tracking-wider uppercase flex items-center gap-2.5 shadow-xl shadow-[#5865F2]/20 hover:scale-105 transition-all"
            >
              ENTRAR NO DISCORD
            </a>
          </div>

          {/* Business & Partnership Contact Box */}
          <div className="mt-12 p-6 rounded-3xl bg-white/[0.02] border border-white/10 max-w-md mx-auto flex flex-col items-center">
            <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase mb-2">
              CONTATO COMERCIAL & PARCERIAS
            </span>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-zinc-200">{email}</span>
              <button
                onClick={handleCopyEmail}
                onMouseEnter={() => sound.playHover()}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors"
                title="Copiar e-mail"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            {copied && (
              <span className="text-[10px] font-mono text-emerald-400 mt-2 animate-pulse">
                E-MAIL COPIADO COM SUCESSO!
              </span>
            )}
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-dojo-900 border border-dojo-belt/50 flex items-center justify-center">
              <span className="font-kanji font-bold text-dojo-gold text-sm">柔</span>
            </div>
            <div>
              <span className="font-display font-bold text-sm text-white uppercase block">
                MATH ALVES
              </span>
              <span className="text-[10px] font-mono text-zinc-500">
                JUDÔ • GAMING • COMUNIDADE
              </span>
            </div>
          </div>

          {/* Copyright & Tag */}
          <div className="text-xs font-mono text-zinc-500 text-center flex items-center gap-1.5">
            <span>© 2026 MATH ALVES. Todos os direitos reservados.</span>
            <span>•</span>
            <span className="text-arena-cyan">@twt_mathalves</span>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            onMouseEnter={() => sound.playHover()}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-colors group"
          >
            <span>VOLTAR AO TOPO</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform text-dojo-gold" />
          </button>

        </div>

      </div>
    </footer>
  );
};
