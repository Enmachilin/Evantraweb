'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { language, setLanguage, t } = useLanguage();

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const menuItems = [
    { name: t('header.services'), id: 'services', path: '/servicios' },
    { name: t('header.about'), id: 'about', path: '/nosotros' },
    { name: t('header.projects'), id: 'projects', path: '/casos-de-exito' }
  ];

  const isActive = (path: string) => {
    return pathname === path;
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, y: 20 },
    open: { opacity: 1, y: 0 }
  };

  return (
    <>
      <nav className="fixed top-6 left-0 w-full flex justify-center z-[100] px-4 pointer-events-none">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="pointer-events-auto glass-panel dark:bg-black/80 dark:border-white/10 rounded-full px-2 py-2 flex items-center shadow-lg shadow-black/5 transition-transform hover:scale-[1.02] duration-500 ease-expo"
        >
          {/* Logo */}
          <Link
            href="/"
            className="pl-6 pr-8 flex items-center group relative"
            data-cursor="inverse"
          >
            <div className="relative h-8 md:h-10 w-24 md:w-32 transition-all duration-500 group-hover:scale-105">
              <Image
                src="/logo-wordmark-black.webp"
                alt="Evantra"
                fill
                className="object-contain opacity-100 dark:hidden"
                priority
              />
              <Image
                src="/logo-wordmark-white.webp"
                alt="Evantra"
                fill
                className="object-contain opacity-100 hidden dark:block"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 bg-gray-100/50 dark:bg-white/10 rounded-full p-1">
            {menuItems.map((item) => (
              <Link
                key={item.id}
                href={item.path}
                className={cn(
                  "px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 relative",
                  isActive(item.path)
                    ? "text-black bg-white dark:text-black dark:bg-white"
                    : "text-gray-500 hover:text-black hover:bg-white dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/10"
                )}
                data-cursor="inverse"
              >
                {item.name}
                {isActive(item.path) && (
                  <motion.div
                    layoutId="active-dot"
                    className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href="/contacto"
            className="ml-2 md:ml-4 bg-accent hover:bg-black text-white px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 flex items-center gap-2 group"
            data-cursor="inverse"
          >
            <span>{t('header.contact')}</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="group-hover:translate-x-1 transition-transform"
            >
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          {/* Language Switcher */}


          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden ml-2 p-2 px-4 flex flex-col gap-[6px] justify-center items-center"
            data-cursor="inverse"
            aria-label="Menu"
          >
            <motion.div
              animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              className="w-5 h-[2px] bg-black origin-center dark:bg-white"
            />
            <motion.div
              animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="w-5 h-[2px] bg-black dark:bg-white"
            />
            <motion.div
              animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              className="w-5 h-[2px] bg-black origin-center dark:bg-white"
            />
          </button>
        </motion.div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-white/90 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center p-8 dark:bg-black/90"
          >
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col items-center gap-8 w-full"
            >
              {menuItems.map((item) => (
                <motion.div key={item.id} variants={itemVariants}>
                  <Link
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-4xl font-bold tracking-tightest transition-colors",
                      isActive(item.path) ? "text-accent" : "hover:text-accent dark:text-white"
                    )}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}

              <motion.div variants={itemVariants} className="w-full h-px bg-gray-100 dark:bg-white/10 my-4" />

              <Link
                href="/contacto"
                onClick={() => setIsOpen(false)}
                className="text-xl font-bold uppercase tracking-widest text-accent"
              >
                <motion.span variants={itemVariants}>
                  {t('header.startProject')}
                </motion.span>
              </Link>

              <button
                onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
                className="mt-4 px-6 py-2 rounded-full bg-gray-100 dark:bg-white/10 flex items-center gap-2"
              >
                <span className="text-2xl">{language === 'es' ? '🇪🇸' : '🇺🇸'}</span>
                <span className="font-bold text-sm uppercase tracking-widest text-black dark:text-white">
                  {language === 'es' ? 'Español' : 'English'}
                </span>
              </button>

              <motion.div variants={itemVariants} className="flex gap-6 mt-8">
                {['Instagram', 'LinkedIn', 'Behance'].map((social) => (
                  <a key={social} href="#" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white">
                    {social}
                  </a>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
