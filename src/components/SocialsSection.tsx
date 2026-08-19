import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Send } from 'lucide-react';
import { TwitterIcon, YouTubeIcon, TwitchIcon, DiscordIcon, InstagramIcon } from './BrandIcons';
import { sound } from '../utils/audio';

export const SocialsSection: React.FC = () => {
  const socials = [
    {
      name: 'TWITTER / X',
      handle: '@twt_mathalves',
      desc: 'Pensamentos, clipes rápidos, memes e avisos diários de live.',
      url: 'https://twitter.com/twt_mathalves',
      icon: TwitterIcon,
      color: 'hover:border-sky-400/80 hover:shadow-sky-400/20 group-hover:text-sky-400',
      badge: 'OFICIAL NO ASSET',
    },
    {
      name: 'TWITCH',
      handle: 'twitch.tv/mathalves',
      desc: 'Transmissões ao vivo de segunda a sexta às 19h00.',
      url: 'https://twitch.tv/mathalves',
      icon: TwitchIcon,
      color: 'hover:border-purple-500/80 hover:shadow-purple-500/20 group-hover:text-purple-400',
      badge: 'AO VIVO / SEG A SEX',
    },
    {
      name: 'YOUTUBE',
      handle: 'youtube.com/@mathalves',
      desc: 'Vlogs do dojô, guias de gameplay e documentários.',
      url: 'https://youtube.com/@mathalves',
      icon: YouTubeIcon,
      color: 'hover:border-red-500/80 hover:shadow-red-500/20 group-hover:text-red-500',
      badge: 'VÍDEOS SEMANAIS',
    },
    {
      name: 'DISCORD',
      handle: 'discord.gg/mathalves',
      desc: 'Salas de voz, resenha diária e comunidade exclusiva.',
      url: 'https://discord.gg/mathalves',
      icon: DiscordIcon,
      color: 'hover:border-indigo-500/80 hover:shadow-indigo-500/20 group-hover:text-indigo-400',
      badge: 'COMUNIDADE DOJO',
    },
    {
      name: 'INSTAGRAM',
      handle: '@mathalves',
      desc: 'Stories dos treinos, viagens, bastidores e estilo de vida.',
      url: 'https://instagram.com/mathalves',
      icon: InstagramIcon,
      color: 'hover:border-pink-500/80 hover:shadow-pink-500/20 group-hover:text-pink-400',
      badge: 'BASTIDORES & ROTINA',
    },
  ];

  return (
    <section id="redes" className="relative py-24 md:py-36 bg-[#08090d] text-white overflow-hidden border-t border-white/5">
      
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-arena-cyan/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-widest text-arena-cyan uppercase mb-4">
            <Send className="w-3.5 h-3.5" />
            CONEXÕES & REDES
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black uppercase tracking-tight text-white leading-none">
            ACOMPANHE EM <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-arena-cyan via-white to-dojo-gold">
              TODAS AS PLATAFORMAS
            </span>
          </h2>

          <p className="mt-4 text-zinc-400 text-sm md:text-base leading-relaxed">
            Fique por dentro de cada novo cronograma de transmissões, novidades do tatame, análises de torneios e clipes exclusivos em tempo real.
          </p>
        </div>

        {/* Featured Twitter/Action Banner Showcase + Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          
          {/* Official Shonen Twitter Battle Pose Artwork Card */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full aspect-square max-w-[480px] rounded-3xl overflow-hidden border-2 border-dojo-belt/50 bg-dojo-950 shadow-2xl group">
              <img
                src="/assets/images/animacao divulgacao twitter.png"
                alt="Banner Twitter Math Alves"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />

              {/* Verified Twitter Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/15 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-dojo-gold uppercase block font-bold">
                    TAG OFICIAL NO TWITTER / X
                  </span>
                  <span className="text-lg font-display font-black text-white uppercase">
                    @twt_mathalves
                  </span>
                </div>
                <a
                  href="https://twitter.com/twt_mathalves"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  onMouseEnter={() => sound.playHover()}
                  data-cursor="play"
                  data-cursor-text="TWITTER"
                  className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-display font-bold uppercase flex items-center gap-1.5 shadow-lg shadow-sky-500/25"
                >
                  <TwitterIcon className="w-3.5 h-3.5" />
                  SEGUIR
                </a>
              </div>
            </div>
          </div>

          {/* Social Links List */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  onMouseEnter={() => sound.playHover()}
                  data-cursor="play"
                  data-cursor-text="ABRIR"
                  className={`p-5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 ${s.color} transition-all duration-300 flex items-center justify-between group shadow-lg`}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white/5 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-zinc-300 group-hover:text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-sm md:text-base text-white uppercase">
                          {s.name}
                        </span>
                        <span className="text-[9px] font-mono text-zinc-400 bg-white/5 px-2 py-0.5 rounded-full uppercase">
                          {s.badge}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-zinc-400 block mt-0.5">
                        {s.handle}
                      </span>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-white/20 flex items-center justify-center text-zinc-400 group-hover:text-white transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </a>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
