import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Flame, Film, Tv, Sparkles, X, Volume2, Maximize2, Share2, ThumbsUp } from 'lucide-react';
import { sound } from '../utils/audio';

interface MediaItem {
  id: string;
  title: string;
  category: 'CLIPS' | 'VÍDEOS' | 'LIVES' | 'DESTAQUES';
  duration: string;
  views: string;
  date: string;
  tag: string;
  image: string;
  isFeatured?: boolean;
}

export const ContentSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('TODOS');
  const [selectedVideo, setSelectedVideo] = useState<MediaItem | null>(null);

  const categories = ['TODOS', 'CLIPS', 'VÍDEOS', 'LIVES', 'DESTAQUES'];

  const mediaList: MediaItem[] = [
    {
      id: 'clip-1',
      title: 'CLUTCH 1v4 INSANO COM DESEMPATE NA PRORROGAÇÃO!',
      category: 'CLIPS',
      duration: '0:45',
      views: '12.4K',
      date: 'Essa semana',
      tag: 'CS2 // HIGHLIGHT',
      image: '/assets/images/animacao 2.webp',
      isFeatured: true,
    },
    {
      id: 'judo-vlog',
      title: 'A ROTINA DE TREINO NO TATAME DO SÃO PAULO FC: PREPARAÇÃO MARCIAL',
      category: 'VÍDEOS',
      duration: '14:20',
      views: '28.1K',
      date: 'Há 2 semanas',
      tag: 'JUDÔ // DOJO VLOG',
      image: '/assets/images/animacao.webp',
    },
    {
      id: 'live-destaque',
      title: 'MARATONA RANKED DA MADRUGADA: SUBINDO COM A COMUNIDADE',
      category: 'LIVES',
      duration: '4h 32m',
      views: '45.8K',
      date: 'Ontem',
      tag: 'LIVE // COMUNIDADE',
      image: '/assets/images/animacao youtube.webp',
    },
    {
      id: 'clip-2',
      title: 'O MOMENTO EM QUE O CHAT ME FEZ GARGALHAR NO MEIO DO ROUND',
      category: 'CLIPS',
      duration: '1:12',
      views: '18.9K',
      date: 'Há 3 dias',
      tag: 'HUMOR // CHAT',
      image: '/assets/images/animacao discord.png',
    },
    {
      id: 'shonen-moment',
      title: 'MODO ANIME ATIVADO: OS MELHORES COMBOS E JOGADAS DO MÊS',
      category: 'DESTAQUES',
      duration: '8:45',
      views: '34.2K',
      date: 'Há 5 dias',
      tag: 'DESTAQUES // HYPE',
      image: '/assets/images/animacao divulgacao twitter.png',
    },
  ];

  const filteredMedia = activeCategory === 'TODOS'
    ? mediaList
    : mediaList.filter((m) => m.category === activeCategory);

  return (
    <section id="conteudo" className="relative py-24 md:py-36 bg-[#090b0f] text-white overflow-hidden border-t border-white/5">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-[500px] h-[500px] bg-dojo-belt/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-arena-cyan/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-widest text-arena-cyan uppercase mb-4">
              <Film className="w-3.5 h-3.5" />
              CENTRAL DE TRANSMISSÃO & MÍDIA
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black uppercase tracking-tight text-white leading-none">
              MOMENTOS & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-arena-cyan to-dojo-gold">
                DESTAQUES DA LIVE
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  sound.playClick();
                }}
                onMouseEnter={() => sound.playHover()}
                data-cursor="hover"
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-dojo-belt to-dojo-beltGlow text-white shadow-lg shadow-dojo-belt/30'
                    : 'bg-white/[0.03] text-zinc-400 hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Asymmetric Magazine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Featured Large Card (Left Col - Span 7) */}
          {filteredMedia.length > 0 && (
            <motion.div
              layout
              className="md:col-span-7 relative group rounded-3xl overflow-hidden border border-white/15 bg-dojo-900/60 shadow-2xl cursor-pointer aspect-[16/10] md:aspect-auto md:min-h-[420px]"
              onClick={() => {
                setSelectedVideo(filteredMedia[0]);
                sound.playArenaZap();
              }}
              onMouseEnter={() => sound.playHover()}
              data-cursor="play"
              data-cursor-text="PLAY"
            >
              <img
                src={filteredMedia[0].image}
                alt={filteredMedia[0].title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

              {/* Play Badge Center / Hover */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-arena-cyan group-hover:text-black text-white transition-all duration-300 shadow-2xl">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
              </div>

              {/* Top Tags */}
              <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-10">
                <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[10px] font-mono text-arena-cyan tracking-wider uppercase font-bold">
                  {filteredMedia[0].tag}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black/80 text-[11px] font-mono text-zinc-300">
                  {filteredMedia[0].duration}
                </span>
              </div>

              {/* Bottom Title & Details */}
              <div className="absolute bottom-6 left-6 right-6 z-10">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-black uppercase text-white tracking-tight leading-snug group-hover:text-dojo-gold transition-colors">
                  {filteredMedia[0].title}
                </h3>
                <div className="mt-3 flex items-center gap-4 text-xs font-mono text-zinc-400">
                  <span>{filteredMedia[0].views} VISUALIZAÇÕES</span>
                  <span>•</span>
                  <span>{filteredMedia[0].date}</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Right Column Grid (Span 5 - 2 Stacked Cards) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            {filteredMedia.slice(1, 3).map((item) => (
              <motion.div
                layout
                key={item.id}
                className="relative group rounded-3xl overflow-hidden border border-white/10 bg-dojo-900/40 shadow-xl cursor-pointer aspect-[16/9] flex-1"
                onClick={() => {
                  setSelectedVideo(item);
                  sound.playArenaZap();
                }}
                onMouseEnter={() => sound.playHover()}
                data-cursor="play"
                data-cursor-text="PLAY"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Top Tag & Duration */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                  <span className="px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[9px] font-mono text-dojo-gold uppercase">
                    {item.tag}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-black/80 text-[10px] font-mono text-zinc-300">
                    {item.duration}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <h4 className="text-sm md:text-base font-display font-bold uppercase text-white line-clamp-2 group-hover:text-arena-cyan transition-colors">
                    {item.title}
                  </h4>
                  <div className="mt-1 flex items-center gap-3 text-[10px] font-mono text-zinc-400">
                    <span>{item.views} views</span>
                    <span>•</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Remaining Items (Bottom Row - Span 6 each) */}
          {filteredMedia.slice(3).map((item) => (
            <motion.div
              layout
              key={item.id}
              className="md:col-span-6 relative group rounded-3xl overflow-hidden border border-white/10 bg-dojo-900/40 shadow-xl cursor-pointer aspect-[16/9]"
              onClick={() => {
                setSelectedVideo(item);
                sound.playArenaZap();
              }}
              onMouseEnter={() => sound.playHover()}
              data-cursor="play"
              data-cursor-text="PLAY"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                <span className="px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[9px] font-mono text-dojo-gold uppercase">
                  {item.tag}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-black/80 text-[10px] font-mono text-zinc-300">
                  {item.duration}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 z-10">
                <h4 className="text-base md:text-lg font-display font-bold uppercase text-white line-clamp-1 group-hover:text-arena-cyan transition-colors">
                  {item.title}
                </h4>
                <div className="mt-1 flex items-center gap-3 text-[10px] font-mono text-zinc-400">
                  <span>{item.views} views</span>
                  <span>•</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Video Preview Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-dojo-950 border border-white/20 rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Video Simulated Header */}
              <div className="flex items-center justify-between p-4 md:p-6 border-b border-white/10 bg-black/40">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
                  <div>
                    <h3 className="font-display font-bold text-white text-sm md:text-lg uppercase">
                      {selectedVideo.title}
                    </h3>
                    <span className="text-[11px] font-mono text-zinc-400">
                      {selectedVideo.tag} • DURAÇÃO: {selectedVideo.duration}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Video Simulated Viewport */}
              <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={selectedVideo.image}
                  alt={selectedVideo.title}
                  className="w-full h-full object-cover filter brightness-90"
                />

                {/* Interactive Simulated Controls Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button className="p-2 rounded-full bg-arena-cyan text-black hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-black" />
                    </button>
                    <span className="text-xs font-mono text-zinc-300">0:14 / {selectedVideo.duration}</span>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-400">
                    <Volume2 className="w-4 h-4 hover:text-white cursor-pointer" />
                    <Maximize2 className="w-4 h-4 hover:text-white cursor-pointer" />
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="p-4 md:p-6 bg-dojo-900 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <a
                    href="https://twitch.tv/mathalves"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-dojo-belt to-dojo-beltGlow text-white font-display font-bold text-xs tracking-wider uppercase flex items-center gap-2"
                  >
                    <Tv className="w-4 h-4" />
                    ASSISTIR COMPLETO NA TWITCH
                  </a>
                </div>
                <div className="text-xs font-mono text-zinc-400">
                  MATH ALVES // SÃO PAULO - BRASIL
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
