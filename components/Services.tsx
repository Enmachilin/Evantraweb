'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const servicesIcons = [
  (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 4l-2 16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
];

const Services: React.FC = () => {
  const { t } = useLanguage();
  const serviceItems = t('services.items');

  return (
    <section id="services" className="px-10 md:px-[10rem] bg-white dark:bg-black pb-10 md:pb-20 relative overflow-hidden transition-colors duration-500">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[30%] bg-accent/5 blur-[100px] rounded-full pointer-events-none" style={{ transform: 'translateZ(0)' }} />

      <div className="max-w-[1600px] mx-auto relative">
        <div className="mb-10 mt-20 relative">
          <h2 className="text-5xl md:text-[clamp(3.5rem,6vw,6rem)] font-medium tracking-tightest leading-[0.9] text-black dark:text-white">
            {t('services.title.line1')} <br /><span className="text-accent italic">{t('services.title.span')}</span>
          </h2>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-8">
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl font-light">
              {t('services.description')}
            </p>

            <div className="hidden md:flex flex-col items-center mr-24">
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                whileInView={{ height: 120, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                className="w-px bg-gradient-to-b from-accent to-transparent relative"
              >
                <motion.div
                  animate={{ y: [0, 120], opacity: [0, 1, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute top-0 left-[-1.5px] w-1 h-8 bg-accent blur-[2px] rounded-full"
                />
              </motion.div>
            </div>
          </div>
        </div>

        <div className="flex justify-center md:justify-start md:ml-20 mb-10">
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: 40 }}
            viewport={{ once: true }}
            className="w-px bg-gray-200 dark:bg-gray-800"
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0 bg-surface-cards/80 dark:bg-white/5 rounded-[3rem] border border-black/5 dark:border-white/10 p-4 lg:p-0 transition-colors duration-500">
          {serviceItems.map((service: any, idx: number) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: "easeOut"
              }}
              className={`flex-1 p-8 md:p-16 flex flex-col justify-between relative group hover:bg-white dark:hover:bg-white/10 transition-colors duration-300 rounded-[2.5rem] lg:rounded-none min-h-[400px] md:min-h-[500px] will-change-transform
                ${idx < serviceItems.length - 1 ? 'lg:border-r lg:border-black/5 dark:lg:border-white/10' : ''}
                ${idx === 0 ? 'lg:rounded-l-[3rem]' : ''}
                ${idx === serviceItems.length - 1 ? 'lg:rounded-r-[3rem]' : ''}
              `}
              data-cursor="accent"
              data-cursor-text="SERVICIO"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="flex justify-between items-start mb-12">
                    <motion.span
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: (idx * 0.3) + 0.5 }}
                      className="text-xs font-bold tracking-[0.3em] text-gray-300 dark:text-gray-600 group-hover:text-accent transition-colors duration-500"
                    >
                      {service.step}
                    </motion.span>
                    <motion.div
                      initial={{ opacity: 0, rotate: -20 }}
                      whileInView={{ opacity: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: (idx * 0.3) + 0.6 }}
                      className="w-12 h-12 flex items-center justify-center text-gray-400 group-hover:text-accent group-hover:scale-110 transition-all duration-500"
                    >
                      {servicesIcons[idx]}
                    </motion.div>
                  </div>

                  <div className="inline-block px-3 py-1 rounded-full bg-accent/5 text-[10px] font-bold uppercase tracking-widest text-accent mb-6">
                    {service.tag}
                  </div>

                  <h3 className="text-2xl md:text-4xl font-medium mb-8 leading-tight tracking-tight text-black dark:text-white">
                    {service.title}
                  </h3>

                  <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed font-light group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-500">
                    {service.description}
                  </p>
                </div>

                <div className="mt-12 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <Link
            href="/servicios"
            className="group flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-accent transition-colors duration-500"
          >
            <span>{t('services.cta')}</span>
            <div className="w-12 h-px bg-gray-200 group-hover:w-16 group-hover:bg-accent transition-all duration-500" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
