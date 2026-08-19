import React from 'react';
import { Radio, ExternalLink, Gamepad2, Eye, Flame } from 'lucide-react';
import { sound } from '../utils/audio';

interface LiveStatusBarProps {
  isLive: boolean;
}

export const LiveStatusBar: React.FC<LiveStatusBarProps> = ({ isLive }) => {
  return (
    <aside aria-label="Status da transmissão ao vivo" className="w-full bg-[#0a0c10] border-y border-white/10 py-3.5 px-4 md:px-8 relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left Info: Pulsing Dot + Game Category + Live Title */}
        <div className="flex items-center gap-3 md:gap-4 flex-wrap justify-center md:justify-start">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/80 border border-rose-500/50 text-rose-300 text-xs font-mono font-bold tracking-wider uppercase shadow-[0_0_15px_rgba(244,63,94,0.3)]">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
            <span>AO VIVO NA TWITCH</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
            <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-white/5 border border-white/10 text-arena-cyan uppercase font-bold">
              CS2 // PREMIER
            </span>
            <span className="font-medium text-white line-clamp-1">
              "SUBINDO RATING COM A TROPA // TREINO DE MIRA & RESENHA"
            </span>
          </div>
        </div>

        {/* Right Info: Viewers count + Direct CTA Button */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
            <Eye className="w-3.5 h-3.5 text-zinc-500" />
            <span className="text-white font-bold tabular-nums">482</span>
            <span>espectadores</span>
          </div>

          <a
            href="https://twitch.tv/mathalves"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            onClick={() => sound.playClick()}
            data-cursor="play"
            data-cursor-text="TWITCH"
            className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-dojo-belt to-dojo-beltGlow hover:from-amber-600 hover:to-dojo-beltGlow text-white text-xs font-display font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-dojo-belt/20 hover:scale-105 transition-all"
          >
            <span>ASSISTIR AGORA</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

      </div>
    </aside>
  );
};
