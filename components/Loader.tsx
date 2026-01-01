'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const Loader: React.FC = () => {
  // Use a fixed viewBox coordinate system (100x100) for robustness
  const initialPath = "M0 0 L100 0 L100 100 Q50 120 0 100 L0 0";
  const targetPath = "M0 0 L100 0 L100 0 Q50 -20 0 0 L0 0";

  const curve = {
    initial: {
      d: initialPath,
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background SVG Curve - Fixed and Responsive */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-[120%] absolute top-0 fill-[#191919]"
        >
          <motion.path
            variants={curve}
            initial="initial"
            exit="exit"
          />
        </svg>
      </div>

      {/* Subtle background noise overlay - Moved to root for full screen coverage */}
      <motion.div
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-20"
      />

      {/* Content wrapper to ensure it stays above the SVG */}
      <div className="relative z-30 flex flex-col items-center">
        {/* Isotype - slightly faster to fit new duration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          exit={{ y: -100, opacity: 0, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }}
          className="relative mb-12"
        >
          {/* Accent glow effect */}
          <motion.div
            animate={{
              opacity: [0.2, 0.4, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-accent blur-3xl opacity-20 rounded-full"
          />
          <Image
            src="/logo-isotype-white.png"
            alt="Evantra Logo"
            width={128}
            height={128}
            priority={true}
            className="w-24 h-24 md:w-32 md:h-32 object-contain relative z-10"
          />
        </motion.div>

        {/* Progress Bar - Synchronized with 1.5s duration */}
        <motion.div
          exit={{ y: -100, opacity: 0, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1], delay: 0.1 } }}
          className="w-48 md:w-64 h-[2px] bg-white/10 relative overflow-hidden rounded-full mb-10"
        >
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 bg-accent shadow-[0_0_15px_rgba(121,61,206,0.6)]"
          />
        </motion.div>

        {/* Sophisticated typography reveal */}
        <div className="overflow-hidden">
          <motion.p
            initial={{ y: 20, opacity: 0, letterSpacing: "1.8em" }}
            animate={{ y: 0, opacity: 0.4, letterSpacing: "0.8em" }}
            exit={{ y: -100, opacity: 0, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1], delay: 0.2 } }}
            transition={{
              delay: 0.2,
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="text-[9px] md:text-[11px] uppercase font-bold text-white text-center ml-[0.8em] whitespace-nowrap"
          >
            DESIGN & DEVELOPMENT
          </motion.p>
        </div>
      </div>

      {/* Background grid accent */}
      <motion.div
        exit={{ opacity: 0 }}
        className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />
    </motion.div>
  );
};

export default Loader;
