import React, { useEffect, useState, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover' | 'view' | 'play' | 'dojo' | 'hype' | 'setup'>('default');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    // Check touch device
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    document.documentElement.classList.add('custom-cursor-active');

    const onMouseMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      // Check cursor data attribute on element or parents
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactiveEl = target.closest('[data-cursor], a, button, input, [role="button"]') as HTMLElement | null;
        if (interactiveEl) {
          const customType = interactiveEl.getAttribute('data-cursor');
          const customText = interactiveEl.getAttribute('data-cursor-text');

          if (customType === 'view') {
            setCursorVariant('view');
            setCursorText(customText || 'VER');
          } else if (customType === 'play') {
            setCursorVariant('play');
            setCursorText(customText || 'ASSISTIR');
          } else if (customType === 'dojo') {
            setCursorVariant('dojo');
            setCursorText(customText || 'JUDÔ');
          } else if (customType === 'hype') {
            setCursorVariant('hype');
            setCursorText(customText || 'HYPE!');
          } else if (customType === 'setup') {
            setCursorVariant('setup');
            setCursorText(customText || 'SPEC');
          } else {
            setCursorVariant('hover');
            setCursorText(customText || '');
          }
        } else {
          setCursorVariant('default');
          setCursorText('');
        }
      }
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Smooth RAF loop for follower ring
    const render = () => {
      // Lerp smooth follow
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.18;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetPos.current.x}px, ${targetPos.current.y}px, 0)`;
      }

      rafId.current = requestAnimationFrame(render);
    };

    rafId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (rafId.current) cancelAnimationFrame(rafId.current);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  const isSpecial = ['view', 'play', 'dojo', 'hype', 'setup'].includes(cursorVariant);

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      {/* Precision Dot */}
      <div
        ref={dotRef}
        className={`fixed -left-1 -top-1 w-2 h-2 rounded-full transition-opacity duration-150 will-change-transform ${
          cursorVariant === 'dojo' 
            ? 'bg-dojo-beltGlow' 
            : cursorVariant === 'hype' 
            ? 'bg-amber-400' 
            : 'bg-arena-cyan'
        } ${isSpecial ? 'opacity-0' : 'opacity-100'}`}
      />

      {/* Follower Ring */}
      <div
        ref={ringRef}
        className={`fixed will-change-transform flex items-center justify-center -left-6 -top-6 transition-all duration-200 ease-out ${
          isSpecial
            ? 'w-20 h-20 -left-10 -top-10 rounded-full bg-dojo-900/90 border border-dojo-beltGlow/60 backdrop-blur-md shadow-lg shadow-dojo-beltGlow/20 scale-100'
            : cursorVariant === 'hover'
            ? 'w-12 h-12 -left-6 -top-6 rounded-full border-2 border-arena-cyan/80 bg-arena-cyan/10 scale-100'
            : 'w-8 h-8 -left-4 -top-4 rounded-full border border-white/30 bg-white/5 scale-100'
        }`}
      >
        {cursorText && (
          <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-white px-1 text-center select-none animate-pulse">
            {cursorText}
          </span>
        )}
      </div>
    </div>
  );
};
