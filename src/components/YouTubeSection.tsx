import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Check, Play, Flame, Sparkles, ExternalLink } from 'lucide-react';
import { YouTubeIcon } from './BrandIcons';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audio';

export const YouTubeSection: React.FC = () => {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = () => {
    sound.playHypeCheer();
    setIsSubscribed(true);
    
    // Trigger celebratory confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#ff0000', '#d97724', '#ffffff', '#00f5ff'],
    });
  };

  const videoSeries = [
    {
      title: 'A JORNADA DA FAIXA MARROM',
      desc: 'Série documental mostrando os bastidores do treino, preparação física e mentalidade de competição.',
      tag: 'DOC & VLOG',
    },
    {
      title: 'ANÁLISE TÁTICA DE ROUNDS',
      desc: 'Estudo aprofundado de posicionamento, economia, trades e tomada de decisão sob pressão.',
      tag: 'GUIA & COACHING',
    },
    {
      title: 'OS MELHORES MOMENTOS DO MÊS',
      desc: 'Edições dinâmicas com os clutches mais insanos, fails hilários e interações lendárias com o chat.',
      tag: 'HIGHLIGHTS',
    },
  ];

  return (
    <section id="youtube" className="relative py-24 md:py-36 bg-[#08090d] text-white overflow-hidden border-t border-white/5">
      
      {/* Background Red & Gold Radial Glow */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-dojo-gold/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Official Seiza Posture YouTube Artwork */}
          <div className="lg:col-span-5 relative flex justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-[420px] aspect-[3/4.5] rounded-3xl overflow-hidden border-2 border-red-500/30 bg-dojo-950 shadow-2xl shadow-red-900/20 group">
              
              {/* Official Image: Math Alves kneeling in Seiza on tatame */}
              <img
                src="/assets/images/animacao youtube.webp"
                alt="Math Alves no tatame em seiza - Canal do YouTube"
                className="w-full h-full object-cover object-top filter brightness-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />

              {/* YouTube Play Icon Badge */}
              <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-600/90 backdrop-blur-md text-white text-xs font-mono font-bold uppercase shadow-lg">
                <YouTubeIcon className="w-4 h-4" />
                CANAL OFICIAL
              </div>

              {/* Bottom Interactive Subscribe Strip */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-zinc-400 block uppercase">
                    YOUTUBE // VÍDEOS SEMANAIS
                  </span>
                  <span className="text-xs font-display font-bold text-white uppercase">
                    MATH ALVES
                  </span>
                </div>

                <button
                  onClick={handleSubscribe}
                  onMouseEnter={() => sound.playHover()}
                  data-cursor="hype"
                  data-cursor-text="SUB!"
                  className={`px-4 py-2 rounded-xl text-xs font-display font-bold uppercase transition-all flex items-center gap-1.5 shadow-lg ${
                    isSubscribed
                      ? 'bg-zinc-800 text-zinc-300 border border-zinc-600'
                      : 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/30 hover:scale-105'
                  }`}
                >
                  {isSubscribed ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      INSCRITO!
                    </>
                  ) : (
                    <>
                      <Bell className="w-3.5 h-3.5" />
                      INSCREVER-SE
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>

          {/* Right Column: Copy, Channel Highlights & External CTA */}
          <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-500/30 text-xs font-mono tracking-widest text-red-400 uppercase mb-4 w-fit">
              <YouTubeIcon className="w-3.5 h-3.5" />
              PRODUÇÃO DE CONTEÚDO
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black uppercase tracking-tight text-white leading-none">
              ESTRATÉGIA, GUIA & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-300 to-dojo-gold">
                BASTIDORES EM VÍDEO
              </span>
            </h2>

            <p className="mt-6 text-zinc-300 text-sm md:text-base leading-relaxed">
              No YouTube, os conteúdos vão além da transmissão diária. É o espaço onde dissecamos jogadas táticas, mostramos a evolução da disciplina no dojô e trazemos os melhores cortes produzidos com alta qualidade visual.
            </p>

            {/* Video Series Cards */}
            <div className="mt-8 space-y-4">
              {videoSeries.map((series) => (
                <div
                  key={series.title}
                  onMouseEnter={() => sound.playHover()}
                  className="p-4 md:p-5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-red-500/40 transition-all group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display font-bold text-sm md:text-base uppercase text-white group-hover:text-red-400 transition-colors">
                      {series.title}
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-500 bg-white/5 px-2.5 py-0.5 rounded-full uppercase">
                      {series.tag}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {series.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Main Action Link */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://youtube.com/@mathalves"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => sound.playHover()}
                onClick={() => sound.playClick()}
                data-cursor="play"
                data-cursor-text="YOUTUBE"
                className="px-8 py-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-display font-bold text-sm tracking-wider uppercase flex items-center gap-2 shadow-xl shadow-red-600/25 transition-all hover:scale-[1.02]"
              >
                <YouTubeIcon className="w-4 h-4" />
                ACESSAR CANAL NO YOUTUBE
                <ExternalLink className="w-4 h-4 ml-1 opacity-80" />
              </a>

              <span className="text-xs font-mono text-zinc-500">
                VÍDEOS NOVOS TODA SEMANA
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
