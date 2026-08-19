import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LiveStatusBar } from './components/LiveStatusBar';
import { StorySection } from './components/StorySection';
import { JudoSection } from './components/JudoSection';
import { TransitionSection } from './components/TransitionSection';
import { SetupSection } from './components/SetupSection';
import { ContentSection } from './components/ContentSection';
import { YouTubeSection } from './components/YouTubeSection';
import { DiscordSection } from './components/DiscordSection';
import { EmotesPlayground } from './components/EmotesPlayground';
import { SocialsSection } from './components/SocialsSection';
import { Footer } from './components/Footer';
import { sound } from './utils/audio';

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isLive] = useState(true);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleToggleSound = () => {
    const nextMuted = sound.toggleMute();
    setIsMuted(nextMuted);
  };

  return (
    <div className="relative min-h-screen bg-[#07080a] text-[#eeebe2] font-sans antialiased overflow-x-hidden">
      
      {/* Subtle Cinematic Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Preloader Entrance */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Custom Desktop Interactive Cursor */}
      <CustomCursor />

      {/* Header Navigation */}
      <Navbar
        isMuted={isMuted}
        onToggleSound={handleToggleSound}
        isLive={isLive}
      />

      {/* Main Experience Flow */}
      <main id="main-content">
        {/* 01 - Hero */}
        <Hero isLive={isLive} />

        {/* 02 - Live Broadcast Status Bar */}
        <LiveStatusBar isLive={isLive} />

        {/* 03 - Storytelling / Quem É */}
        <StorySection />

        {/* 04 - Judô: O Caminho da Disciplina */}
        <JudoSection />

        {/* 05 - Transição Judô -> Gaming */}
        <TransitionSection />

        {/* 06 - Gaming / Battlestation Setup */}
        <SetupSection />

        {/* 07 - Conteúdo & Destaques */}
        <ContentSection />

        {/* 08 - YouTube & Documentários */}
        <YouTubeSection />

        {/* 09 - Comunidade & Discord Dojo */}
        <DiscordSection />

        {/* 10 - Emotes & Mascot Playground */}
        <EmotesPlayground />

        {/* 11 - Redes Sociais Hub */}
        <SocialsSection />
      </main>

      {/* 12 - Final CTA & Footer */}
      <Footer />

    </div>
  );
};

export default App;
