import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Flame, Eye, Compass, Award } from 'lucide-react';
import { sound } from '../utils/audio';

export const JudoSection: React.FC = () => {
  const [selectedPillar, setSelectedPillar] = useState<number>(0);

  const pillars = [
    {
      title: 'DISCIPLINA',
      kanji: '礼節',
      desc: 'O respeito ao dojô, ao oponente e à rotina diária. A disciplina é o que te mantém no caminho mesmo quando a motivação oscila.',
      icon: Shield,
    },
    {
      title: 'TÉCNICA',
      kanji: '技',
      desc: 'A força bruta é finita; a técnica é infinita. Utilizar a força do adversário a seu favor para aplicar o golpe no momento exato.',
      icon: Target,
    },
    {
      title: 'FOCO',
      kanji: '集中',
      desc: 'Leitura microscópica de cada movimento. Uma fração de segundo de distração define quem cai no tatame ou na arena.',
      icon: Eye,
    },
    {
      title: 'CONTROLE',
      kanji: '自制',
      desc: 'Dominar os batimentos cardíacos sob pressão máxima. Frio, calculista e sereno antes de disparar o contra-ataque decisivo.',
      icon: Compass,
    },
  ];

  return (
    <section
      id="judo"
      className="relative py-24 md:py-36 bg-[#0c0d12] text-[#f4efe6] overflow-hidden border-t border-dojo-belt/20"
    >
      {/* Warm Ambient Dojo Glow */}
      <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-dojo-belt/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Subtle Tatame Weave Texture Pattern */}
      <div className="absolute inset-0 bg-tatame-weave opacity-20 pointer-events-none" />

      {/* Japanese Watermark Glyph */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 font-kanji text-[30vw] font-bold text-white/[0.02] select-none pointer-events-none">
        道
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dojo-belt/20 border border-dojo-belt/40 text-xs font-mono tracking-widest text-dojo-gold uppercase mb-4">
              <Award className="w-3.5 h-3.5 text-dojo-beltGlow" />
              O CAMINHO DA ARTE SUAVE // JŪDŌ
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-black tracking-tight text-white uppercase leading-none">
              A MENTALIDADE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-dojo-gold via-amber-200 to-dojo-beltGlow">
                DO TATAME
              </span>
            </h2>
          </div>

          <p className="text-zinc-400 text-sm md:text-base max-w-md font-normal leading-relaxed">
            Antes de qualquer vitória nas telas, há milhares de repetições no dojô. A faixa marrom representa anos de dedicação, quedas assimiladas e evolução constante.
          </p>
        </div>

        {/* Main Content Showcase: Dynamic Throw Artwork + 4 Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Full-Height Interactive Image Card */}
          <div className="lg:col-span-6 relative flex flex-col justify-center">
            <div
              className="relative w-full aspect-[3/4.2] rounded-3xl overflow-hidden border-2 border-dojo-belt/40 bg-dojo-950 shadow-2xl group cursor-pointer"
              onClick={() => sound.playTatameImpact()}
              data-cursor="dojo"
              data-cursor-text="IPPON!"
            >
              {/* Official Action Artwork: Judo Throw in the Dojo */}
              <img
                src="/assets/images/animacao.webp"
                alt="Math Alves aplicando projeção de judô no tatame"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* Japanese Seal / Stamp on Top-Right */}
              <div className="absolute top-6 right-6 w-14 h-14 rounded-full border-2 border-dojo-gold/60 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center text-dojo-gold font-kanji font-bold text-xs shadow-lg">
                <span>一本</span>
                <span className="text-[8px] font-mono tracking-tighter">IPPON</span>
              </div>

              {/* Overlay Bottom Description */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-black/80 backdrop-blur-lg border border-white/15">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-dojo-gold uppercase tracking-wider font-bold">
                    PROJEÇÃO PERFEITA // HARAI GOSHI / SEOI NAGE
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">
                    TATAME SÃO PAULO FC
                  </span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  O impacto do Ippon encerra o combate instantaneamente. É o ápice da sincronia entre desequilíbrio, alavanca e momento exato.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Core Pillars of Mindset */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase block mb-2">
                OS 4 PILARES DO GUERREIRO
              </span>

              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isSelected = selectedPillar === idx;
                return (
                  <motion.div
                    key={pillar.title}
                    onClick={() => {
                      setSelectedPillar(idx);
                      sound.playTatameImpact();
                    }}
                    onMouseEnter={() => sound.playHover()}
                    className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-dojo-900 via-dojo-850 to-dojo-900 border-dojo-gold/60 shadow-xl shadow-dojo-belt/10 scale-[1.02]'
                        : 'bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${isSelected ? 'bg-dojo-beltGlow/20 text-dojo-gold' : 'bg-white/5 text-zinc-400'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className={`text-lg md:text-xl font-display font-bold uppercase tracking-wider ${isSelected ? 'text-white' : 'text-zinc-300'}`}>
                          {idx + 1}. {pillar.title}
                        </h3>
                      </div>
                      <span className="font-kanji text-xl font-bold text-dojo-gold/70">
                        {pillar.kanji}
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-zinc-400 leading-relaxed pl-11">
                      {pillar.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Quote Badge on Bottom */}
            <div className="mt-4 p-5 rounded-2xl bg-dojo-950/80 border border-dojo-belt/30 flex items-center gap-4">
              <div className="text-2xl text-dojo-gold font-serif">“</div>
              <p className="text-xs md:text-sm font-medium text-zinc-300 italic">
                Quem domina a própria mente no tatame não se desestabiliza em nenhum servidor.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
