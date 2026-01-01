"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FixedLanguageSwitcherProps {
    className?: string;
}

export const FixedLanguageSwitcher = ({ className }: FixedLanguageSwitcherProps) => {
    const { language, setLanguage } = useLanguage();

    return (
        <button
            onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
            className={cn(
                "fixed bottom-24 left-5 z-50 rounded-full w-12 h-12 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 text-black dark:text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg",
                className
            )}
            aria-label={`Switch to ${language === 'es' ? 'English' : 'Spanish'}`}
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={language}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <span className="text-2xl leading-none">
                        {language === 'es' ? '🇪🇸' : '🇺🇸'}
                    </span>
                </motion.div>
            </AnimatePresence>
        </button>
    );
};
