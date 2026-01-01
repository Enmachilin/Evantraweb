
'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';

const MouseFollower: React.FC = () => {
  const [hoveredType, setHoveredType] = useState<'default' | 'text' | 'play' | 'explore' | 'inverse' | 'accent' | 'project'>('default');
  const [cursorText, setCursorText] = useState('');

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Configuración de muelle con delay (trailing effect) premium
  const springConfig = {
    damping: 35,
    stiffness: 200,
    mass: 0.6
  };

  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement;
      const hoverData = target.closest('[data-cursor]');

      if (hoverData) {
        const type = hoverData.getAttribute('data-cursor') as any;
        const text = hoverData.getAttribute('data-cursor-text') || '';
        setHoveredType(type || 'default');
        setCursorText(text);
      } else {
        setHoveredType('default');
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const variants = {
    default: {
      width: 10,
      height: 10,
      backgroundColor: '#fff',
      mixBlendMode: 'exclusion' as const,
    },
    text: {
      width: 45,
      height: 45,
      backgroundColor: '#fff',
      mixBlendMode: 'exclusion' as const,
    },
    play: {
      width: 100,
      height: 100,
      backgroundColor: '#fff',
      mixBlendMode: 'exclusion' as const,
    },
    explore: {
      width: 120,
      height: 120,
      backgroundColor: '#793DCE',
      mixBlendMode: 'normal' as const,
    },
    project: {
      width: 90,
      height: 90,
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(12px) saturate(180%)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      mixBlendMode: 'normal' as const,
      boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)',
    },
    inverse: {
      width: 40,
      height: 40,
      backgroundColor: '#fff',
      mixBlendMode: 'exclusion' as const,
    },
    accent: {
      width: 75,
      height: 75,
      backgroundColor: '#793DCE',
      mixBlendMode: 'normal' as const,
    }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex flex-col items-center justify-center rounded-full overflow-hidden"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={hoveredType in variants ? variants[hoveredType as keyof typeof variants] : variants.default}
      transition={{ type: 'spring', ...springConfig }}
    >
      <AnimatePresence mode="wait">
        {hoveredType === 'project' && (
          <motion.div
            key="project-content"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="flex items-center justify-center relative w-full h-full"
          >
            {/* Soft inner glow for liquid effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />

            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-sm relative z-10"
            >
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </motion.div>
        )}

        {hoveredType !== 'project' && cursorText && (
          <motion.span
            key="default-text"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="text-white text-[10px] font-bold uppercase tracking-[0.2em] text-center px-2"
          >
            {cursorText}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MouseFollower;
