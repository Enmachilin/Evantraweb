'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

const projectMedia = [
  {
    image: 'https://picsum.photos/seed/store/800/1000',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-tech-pattern-with-moving-shapes-48281-large.mp4',
  },
  {
    image: 'https://picsum.photos/seed/brand/800/800',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-liquid-background-of-a-slowly-moving-abstract-shape-34440-large.mp4',
  },
  {
    image: 'https://picsum.photos/seed/mobile/800/1000',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-circuit-board-flowing-with-blue-neon-light-43285-large.mp4',
  },
  {
    image: 'https://picsum.photos/seed/marketing/800/800',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-glowing-digital-cubes-forming-an-abstract-shape-42690-large.mp4',
  }
];

const FeaturedProjects: React.FC = () => {
  const { t } = useLanguage();
  const projects = t('featuredProjects.items');

  return (
    <section id="projects" className="py-20 md:py-32 px-10 md:px-[10rem] bg-black text-white rounded-[4rem] -mt-10 transition-colors duration-500">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-32 gap-12">
          <div className="flex flex-col gap-6">
            <h2 className="text-5xl md:text-[clamp(3.2rem,5.6vw,5.6rem)] font-medium tracking-tightest leading-[0.85] overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="block mb-4 md:mb-6"
              >
                {t('featuredProjects.title.line1')}
              </motion.span>
              <span className="flex items-center gap-4 md:gap-8">
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  whileInView={{ width: "clamp(100px, 16vw, 200px)", opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                  className="h-8 md:h-16 bg-white/10 rounded-full overflow-hidden relative border border-white/10 flex items-center justify-center px-5 gap-3"
                >
                  <div className="relative flex items-center justify-center">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <motion.div
                      animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute w-2 h-2 bg-accent rounded-full"
                    />
                  </div>
                  <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-white opacity-40 uppercase">
                    {t('featuredProjects.title.badge')}
                  </span>
                  <motion.div
                    animate={{ x: ["-100%", "1000%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-transparent via-accent/30 to-transparent skew-x-12"
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
                </motion.div>
                <motion.span
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                  className="italic text-white pr-4"
                >
                  {t('featuredProjects.title.span')}
                </motion.span>
              </span>
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="self-end md:self-auto"
          >
            <Link
              href="/casos-de-exito"
              className="text-xl border-b border-white pb-1 group flex items-center gap-4"
              data-cursor="inverse"
            >
              <span className="inline-block transition-transform duration-300 group-hover:-translate-x-2">{t('featuredProjects.viewAll')}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:rotate-45 transition-transform">
                <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 md:gap-24">
          {projects.map((project: any, idx: number) => (
            <motion.div
              key={project.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`flex flex-col ${idx % 2 !== 0 ? 'sm:mt-32' : ''}`}
            >
              <div
                className="relative overflow-hidden rounded-[2rem] md:rounded-[3rem] group"
                style={{ aspectRatio: '4/5' }}
                data-cursor="project"
                data-cursor-text="VER MÁS"
              >
                <Image
                  src={projectMedia[idx].image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  unoptimized
                />
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute top-0 left-0 w-full h-full object-cover scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                >
                  <source src={projectMedia[idx].video} type="video/mp4" />
                </video>
              </div>
              <div className="mt-8">
                <h3 className="text-3xl md:text-4xl font-medium mb-3">{project.title}</h3>
                <p className="text-xl text-gray-400 font-light">{project.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-32 flex justify-center"
        >
          <Link
            href="/casos-de-exito"
            className="cb-btn_cta -white"
            data-cursor="inverse"
          >
            <span className="cb-btn_cta-border"></span>
            <span className="cb-btn_cta-ripple"><span></span></span>
            <span className="cb-btn_cta-title">
              <span data-text={t('featuredProjects.cta')}>{t('featuredProjects.cta')}</span>
            </span>
          </Link>
        </motion.div>
      </div>
    </section >
  );
};

export default FeaturedProjects;
