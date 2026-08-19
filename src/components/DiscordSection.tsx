import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Users, Sparkles, Shield, Trophy, ExternalLink, Flame } from 'lucide-react';
import { sound } from '../utils/audio';

export const DiscordSection: React.FC = () => {
  const [onlineMembers] = useState(1482);

  const discordChannels = [
    {
      name: '🥋-anúncios-dojo',
      desc: 'Notificações de live, vídeos novos e sorteios exclusivos para a comunidade.',
    },
    {
      name: '🎮-squad-competitivo',
      desc: 'Encontre duo, trio e time completo para jogar CS2 e outros games.',
    },
    {
      name: '🥊-tatame-e-resenha',
      desc: 'Bate-papo geral, memes, rotinas de treino e resenhas do dia a dia.',
    },
    {
      name: '🎯-clipes-da-galera',
      desc: 'Envie seus melhores clutches para reagirmos juntos na live.',
    },
  ];

  return (
    <section id="comunidade" className="relative py-24 md:py-36 bg-[#07080b] text-white overflow-hidden border-t border-white/5">
      
      {/* Discord Indigo / Violet Ambient Accent Glow */}
      <div className="absolute top-1/3 left-1/4 w-[550px] h-[550px] bg-[#5865F2]/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-dojo-belt/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Community Philosophy & Server Features */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5865F2]/15 border border-[#5865F2]/30 text-xs font-mono tracking-widest text-[#8891f7] uppercase mb-4 w-fit">
              <Users className="w-3.5 h-3.5" />
              O DOJO DA COMUNIDADE
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black uppercase tracking-tight text-white leading-none">
              A LIVE TERMINA. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5865F2] via-white to-dojo-gold">
                O DOJO CONTINUA.
              </span>
            </h2>

            <p className="mt-6 text-zinc-300 text-sm md:text-base leading-relaxed">
              O Discord é a nossa casa oficial quando a transmissão é encerrada. Um espaço onde os guerreiros trocam experiências, montam squads para jogar, compartilham clipes e interagem diariamente.
            </p>

            {/* Server Channels Preview */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {discordChannels.map((ch) => (
                <div
                  key={ch.name}
                  onMouseEnter={() => sound.playHover()}
                  className="p-4 rounded-2xl bg-white/[0.02] hover:bg-[#5865F2]/10 border border-white/5 hover:border-[#5865F2]/40 transition-all group"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#8891f7] font-mono text-xs font-bold">#</span>
                    <span className="font-mono font-bold text-xs md:text-sm text-zinc-200 group-hover:text-white transition-colors">
                      {ch.name}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    {ch.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA & Online Counter Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="https://discord.gg/mathalves"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => sound.playHover()}
                onClick={() => sound.playClick()}
                data-cursor="play"
                data-cursor-text="DISCORD"
                className="px-8 py-4 rounded-xl bg-[#5865F2] hover:bg-[#4752C4] text-white font-display font-bold text-sm tracking-wider uppercase flex items-center gap-2 shadow-xl shadow-[#5865F2]/25 transition-all hover:scale-[1.02]"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                ENTRAR NO SERVIDOR
                <ExternalLink className="w-4 h-4 ml-1 opacity-80" />
              </a>

              {/* Live Member Count Simulator */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white font-bold">{onlineMembers.toLocaleString('pt-BR')}</span> GUERREIROS ONLINE
              </div>
            </div>

          </div>

          {/* Right Column: Official Discord Dojo Artwork Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[400px] aspect-[3/4.5] rounded-3xl overflow-hidden border-2 border-[#5865F2]/40 bg-dojo-950 shadow-2xl shadow-[#5865F2]/20 group">
              
              {/* Official Image: Math Alves sitting peacefully in the Dojo with Discord sign */}
              <img
                src="/assets/images/animacao discord.png"
                alt="Math Alves na sala do Dojo Discord"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              {/* Floating Top Badge */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
                <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[10px] font-mono text-[#8891f7] uppercase font-bold">
                  COMUNIDADE OFICIAL
                </span>
                <span className="w-8 h-8 rounded-full bg-[#5865F2] flex items-center justify-center text-white shadow-lg">
                  <MessageSquare className="w-4 h-4 fill-white" />
                </span>
              </div>

              {/* Bottom Card Strip */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="text-xs font-display font-bold uppercase text-white">
                    DOJO MATH ALVES // DISCORD
                  </span>
                </div>
                <p className="text-[11px] font-mono text-zinc-400 mt-1">
                  Respeito mútuo, resenha diária e partidas diárias.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
