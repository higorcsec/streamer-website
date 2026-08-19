import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Crosshair, Sparkles, Trophy, Heart, Flame } from 'lucide-react';
import { sound } from '../utils/audio';

export const StorySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mindset' | 'arena' | 'human'>('mindset');

  const tabs = [
    {
      id: 'mindset' as const,
      label: '01. O JUDOKA',
      sub: 'Mente & Tatame',
      icon: ShieldCheck,
      color: 'text-dojo-gold',
      accent: 'border-dojo-belt/50 bg-dojo-900/60',
    },
    {
      id: 'arena' as const,
      label: '02. O COMPETIDOR',
      sub: 'Reflexos & Clutch',
      icon: Crosshair,
      color: 'text-arena-cyan',
      accent: 'border-arena-cyan/40 bg-arena-surface/80',
    },
    {
      id: 'human' as const,
      label: '03. A COMUNIDADE',
      sub: 'Carisma & Diversão',
      icon: Heart,
      color: 'text-rose-400',
      accent: 'border-rose-500/40 bg-dojo-900/60',
    },
  ];

  return (
    <section id="sobre" className="relative py-24 md:py-32 bg-[#0a0c10] overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-dojo-belt/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-arena-cyan/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header with Big Editorial Statement */}
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono tracking-widest text-zinc-400 uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-dojo-gold" />
            HISTÓRIA & FILOSOFIA
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white uppercase leading-tight"
          >
            DISCIPLINA FORA DA LIVE.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-dojo-beltGlow via-white to-arena-cyan">
              COMPETIÇÃO DENTRO DELA.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Não são dois mundos separados. A paciência para encontrar a abertura no adversário no tatame é exatamente a mesma necessária para vencer um round decisivo 1v3.
          </motion.p>
        </div>

        {/* Interactive 3-Pillar Story Selector */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === 'mindset') sound.playTatameImpact();
                  else if (tab.id === 'arena') sound.playArenaZap();
                  else sound.playHeartChime();
                }}
                onMouseEnter={() => sound.playHover()}
                data-cursor="hover"
                className={`relative px-6 py-4 rounded-2xl border transition-all duration-300 flex items-center gap-3 text-left ${
                  isActive
                    ? `${tab.accent} shadow-xl scale-[1.03] border-opacity-100`
                    : 'bg-white/[0.02] border-white/5 text-zinc-400 hover:border-white/20 hover:text-white'
                }`}
              >
                <div className={`p-2 rounded-xl ${isActive ? 'bg-white/10' : 'bg-white/5'} ${tab.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className={`block font-display font-bold text-sm tracking-wider uppercase ${isActive ? 'text-white' : 'text-zinc-300'}`}>
                    {tab.label}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {tab.sub}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-dojo-900/40 border border-white/10 rounded-3xl p-6 md:p-12 backdrop-blur-md">
          
          {/* Left Text & Deep Storytelling */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {activeTab === 'mindset' && (
              <motion.div
                key="mindset"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 text-dojo-gold font-mono text-xs tracking-widest uppercase">
                  <span className="w-2 h-2 rounded-full bg-dojo-gold" />
                  CAPÍTULO I // A FORJA NO TATAME
                </div>

                <h3 className="text-2xl md:text-4xl font-display font-bold text-white uppercase">
                  A Arte Suave da Disciplina e Respeito
                </h3>

                <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                  Anos de treino no tatame do São Paulo FC construíram uma base inegociável: postura, constância e humildade. No judô, cair faz parte do aprendizado diário — levantar e ajustar a pegada é o que define um guerreiro.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-dojo-belt/30">
                    <span className="font-display font-bold text-dojo-gold text-sm block uppercase mb-1">
                      Kuzushi (Desequilíbrio)
                    </span>
                    <p className="text-xs text-zinc-400">
                      Entender o momento exato em que o adversário comete um erro de posicionamento.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-dojo-belt/30">
                    <span className="font-display font-bold text-dojo-gold text-sm block uppercase mb-1">
                      Jita-Kyoei (Prosperidade Mútua)
                    </span>
                    <p className="text-xs text-zinc-400">
                      Crescer junto com seus parceiros de treino e com a própria comunidade na live.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'arena' && (
              <motion.div
                key="arena"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 text-arena-cyan font-mono text-xs tracking-widest uppercase">
                  <span className="w-2 h-2 rounded-full bg-arena-cyan" />
                  CAPÍTULO II // A ARENA DIGITAL
                </div>

                <h3 className="text-2xl md:text-4xl font-display font-bold text-white uppercase">
                  Competitividade Pura & Frio na Espinha
                </h3>

                <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                  Quando a luz da live acende e o servidor carrega, a mesma concentração entra em ação. Sem desculpas, sem tilt. Foco total em cada round, comunicação limpa e busca incessante pela vitória.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-arena-cyan/30">
                    <span className="font-display font-bold text-arena-cyan text-sm block uppercase mb-1">
                      Clutch Mentality
                    </span>
                    <p className="text-xs text-zinc-400">
                      Frieza total em desvantagem numérica. Respiração controlada e decisões rápidas.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-arena-cyan/30">
                    <span className="font-display font-bold text-arena-cyan text-sm block uppercase mb-1">
                      Game Sense & Aim
                    </span>
                    <p className="text-xs text-zinc-400">
                      Leitura de mapa apurada e reflexos treinados diariamente em alta taxa de quadros.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'human' && (
              <motion.div
                key="human"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 text-rose-400 font-mono text-xs tracking-widest uppercase">
                  <span className="w-2 h-2 rounded-full bg-rose-400" />
                  CAPÍTULO III // A ENERGIA REAL
                </div>

                <h3 className="text-2xl md:text-4xl font-display font-bold text-white uppercase">
                  Mais que Gameplay: Uma Família Online
                </h3>

                <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                  O streamer não é um personagem distante. As risadas, os momentos de hype, o carinho pelo chat e a zoeira saudável fazem de cada stream um ponto de encontro diário de quem ama games e boa resenha.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-rose-500/30">
                    <span className="font-display font-bold text-rose-400 text-sm block uppercase mb-1">
                      Resenha & Humor
                    </span>
                    <p className="text-xs text-zinc-400">
                      Ambiente leve onde todo mundo se diverte, aprende e interage de igual para igual.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-rose-500/30">
                    <span className="font-display font-bold text-rose-400 text-sm block uppercase mb-1">
                      Voz da Comunidade
                    </span>
                    <p className="text-xs text-zinc-400">
                      Participação ativa nos canais do Discord e partidas abertas com os inscritos.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Visual Interactive Showcase Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 bg-dojo-950 shadow-2xl group">
              <img
                src={
                  activeTab === 'mindset'
                    ? '/assets/images/animacao.webp'
                    : activeTab === 'arena'
                    ? '/assets/images/animacao divulgacao twitter.png'
                    : '/assets/images/animacao discord.png'
                }
                alt="Identidade Math Alves"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />

              {/* Gradient Bottom Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* Floating Badge */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-zinc-400 block uppercase">
                    {activeTab === 'mindset' ? 'PROJEÇÃO NO TATAME' : activeTab === 'arena' ? 'MODO COMPETITIVO' : 'DOJO DISCORD'}
                  </span>
                  <span className="text-xs font-display font-bold text-white uppercase">
                    {activeTab === 'mindset' ? 'IPPON SEOI NAGE' : activeTab === 'arena' ? '@TWT_MATHALVES' : 'COMUNIDADE DOJO'}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                  {activeTab === 'mindset' ? '🥋' : activeTab === 'arena' ? '⚡' : '🤝'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
