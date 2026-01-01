'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

const testimonialsMetadata = [
  {
    avatar: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=200&h=200&fit=crop&crop=faces',
    rotate: '-rotate-2'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=200&h=200&fit=crop&crop=faces',
    rotate: 'rotate-1'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&fit=crop&crop=faces',
    rotate: '-rotate-1'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&fit=crop&crop=faces',
    rotate: 'rotate-2'
  },
  {
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=200&h=200&fit=crop&crop=faces',
    rotate: '-rotate-3'
  }
];

const Blog: React.FC = () => {
  const { t } = useLanguage();
  const testimonials = t('testimonials.items');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 20);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = typeof window !== 'undefined' && window.innerWidth > 768 ? 600 : 340;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="testimonials" className="px-8 md:px-[6rem] pb-[12rem] -mt-24 md:-mt-48 relative z-20 bg-transparent overflow-hidden">
      <div
        className="max-w-[1600px] mx-auto bg-stone-50 border border-stone-200 rounded-[4rem] p-12 md:p-16 md:px-24 relative shadow-2xl"
      >
        <div className="flex flex-col items-start gap-8 mb-16 md:mb-24">
          <div
            className="h-10 md:h-12 bg-white shadow-[0_4px_25px_rgba(0,0,0,0.02)] rounded-full overflow-hidden relative border border-black/[0.05] flex items-center justify-center px-6 md:px-8 gap-3 md:gap-4 min-w-[140px]"
          >
            <div className="relative flex items-center justify-center flex-shrink-0">
              <div className="w-2 h-2 bg-accent rounded-full shadow-[0_0_15px_rgba(var(--accent-rgb),0.5)]" />
              <motion.div
                animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute w-2 h-2 bg-accent rounded-full"
              />
            </div>
            <span className="text-[9px] md:text-xs font-bold tracking-[0.2em] md:tracking-[0.4em] text-black/40 uppercase font-space whitespace-nowrap">
              {t('testimonials.badge')}
            </span>
            <motion.div
              animate={{ x: ["-100%", "1000%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-transparent via-accent/20 to-transparent skew-x-20"
            />
          </div>

          <h2 className="text-5xl md:text-[clamp(3.2rem,5.6vw,5.6rem)] font-medium tracking-tightest leading-[0.85] overflow-hidden">
            <span>
              {t('testimonials.title')}
            </span>
          </h2>
        </div>

        <div className="relative -mx-12 md:-mx-24">
          <div className="absolute inset-y-0 left-0 w-12 md:w-56 bg-gradient-to-r from-stone-50 via-stone-50/80 to-transparent z-10 pointer-events-none" style={{ transform: 'translateZ(0)' }} />
          <div className="absolute inset-y-0 right-0 w-12 md:w-56 bg-gradient-to-l from-stone-50 via-stone-50/80 to-transparent z-10 pointer-events-none" style={{ transform: 'translateZ(0)' }} />

          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-6 md:gap-12 overflow-x-auto scroll-smooth no-scrollbar pb-32 pt-4 px-6 md:px-56 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((t: any, i: number) => (
              <article
                key={i}
                className={`min-w-[280px] md:min-w-[400px] bg-white border border-neutral-100/60 rounded-[2rem] md:rounded-[3rem] p-8 md:p-10 text-neutral-900 shadow-[0_30px_60px_rgba(0,0,0,0.03)] hover:shadow-[0_50px_100px_rgba(0,0,0,0.07)] hover:translate-y-[-5px] transition-all duration-300 snap-center group md:${testimonialsMetadata[i].rotate} will-change-transform`}
              >
                <div className="mb-8 opacity-15">
                  <svg width="32" height="28" viewBox="0 0 40 30" fill="none" className="text-accent">
                    <path d="M0 30V15C0 6.71573 6.71573 0 15 0V7.5C10.8579 7.5 7.5 10.8579 7.5 15H15V30H0ZM25 30V15C25 6.71573 31.7157 0 40 0V7.5C35.8579 7.5 32.5 10.8579 32.5 15H40V30H25Z" fill="currentColor" />
                  </svg>
                </div>
                <p className="text-lg md:text-xl text-neutral-800 tracking-tightest leading-[1.3] mb-8 font-medium italic">
                  {t.text}
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <Image
                      src={testimonialsMetadata[i].avatar}
                      alt={t.name}
                      fill
                      sizes="48px"
                      className="rounded-[1rem] object-cover shadow-2xl"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-accent border-[3px] border-white rounded-full shadow-lg" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold tracking-tight text-black">{t.name}</h4>
                    <span className="text-[10px] text-neutral-400 font-bold tracking-[0.2em] uppercase">{t.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="absolute -bottom-4 md:-bottom-6 right-12 md:right-24 flex items-center gap-6 z-20">
            <button
              onClick={() => scroll('left')}
              className={`w-16 h-16 rounded-full border border-stone-200 flex items-center justify-center transition-all duration-300 bg-white shadow-sm ${canScrollLeft ? 'opacity-100 hover:bg-white hover:scale-105 shadow-md cursor-pointer text-black' : 'opacity-30 cursor-not-allowed text-stone-300'}`}
              aria-label="Anterior"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={() => scroll('right')}
              className={`w-16 h-16 rounded-full bg-black text-white flex items-center justify-center transition-all duration-300 shadow-xl ${canScrollRight ? 'opacity-100 hover:bg-zinc-800 hover:scale-105 cursor-pointer' : 'opacity-30 cursor-not-allowed'}`}
              aria-label="Siguiente"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section >
  );
};

export default Blog;
