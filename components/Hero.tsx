'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ParticleBackground from './ParticleBackground';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden section-spacing w-full min-h-screen flex flex-col justify-center">
      <ParticleBackground />

      <div className="w-full max-w-[1600px] mx-auto relative z-10 flex flex-col items-center text-center px-8 md:px-[6rem] pt-32 pb-20">
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center justify-center space-x-4 mb-12">
            <div className="px-4 py-1.5 border border-accent/20 bg-accent/5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
              {t('hero.clients')}
            </div>
          </div>
          <h1 className="pentacy-hero-title mb-8">
            {t('hero.title.line1')} <br />
            {t('hero.title.line2')} <span className="text-accent italic">{t('hero.title.span')}</span>
          </h1>

          <motion.div
            className="h-10 md:h-16 bg-white dark:bg-white/5 rounded-full mb-16 overflow-hidden relative flex items-center border border-black/5 dark:border-white/10 shadow-inner inline-flex transition-colors duration-500"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "clamp(200px, 30vw, 400px)", opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          >
            <motion.div
              className="flex items-center gap-12 px-6"
              animate={{ x: [0, -400] }}
              transition={{
                repeat: Infinity,
                duration: 20,
                ease: "linear"
              }}
            >
              {t('hero.ticker').map((text: string, i: number) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                  <span className="text-black dark:text-white font-bold text-[10px] md:text-sm tracking-[0.1em] transition-colors duration-500">
                    {text}
                  </span>
                </div>
              ))}
            </motion.div>
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white dark:from-black to-transparent z-10 transition-colors duration-500" />
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white dark:from-black to-transparent z-10 transition-colors duration-500" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl flex flex-col items-center gap-12 mx-auto"
        >
          <p className="text-lg md:text-xl text-gray-800 dark:text-gray-200 leading-[1.3] font-normal tracking-tight transition-colors duration-500">
            {t('hero.description')}
          </p>

          <Link
            href="/servicios"
            className="cb-btn_cta -black"
            data-cursor="inverse"
          >
            <span className="cb-btn_cta-border"></span>
            <span className="cb-btn_cta-ripple"><span></span></span>
            <span className="cb-btn_cta-title">
              <span data-text={t('hero.cta.hover')}>{t('hero.cta.text')}</span>
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
