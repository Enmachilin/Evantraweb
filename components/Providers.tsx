'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { initLenis, destroyLenis, getLenis } from '@/lib/lenis-store';
import Loader from './Loader';
import MouseFollower from './MouseFollower';
import Header from './Header';
import Footer from './Footer';
import { AnimatedThemeToggler } from './ui/AnimatedThemeToggler';
import { FixedLanguageSwitcher } from './ui/FixedLanguageSwitcher';
import { LanguageProvider } from '@/context/LanguageContext';

export default function Providers({ children }: { children: React.ReactNode }) {
    const [loading, setLoading] = useState(true);
    const pathname = usePathname();

    useEffect(() => {
        initLenis();
        return () => {
            destroyLenis();
        };
    }, []);

    // Ensure scroll to top on every route change
    useEffect(() => {
        const lenis = getLenis();
        if (lenis) {
            lenis.scrollTo(0, { immediate: true });
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname]);

    useEffect(() => {
        if (loading) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [loading]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <LanguageProvider>
            <div className="relative min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-500 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
                <AnimatePresence mode="wait">
                    {loading && <Loader key="loader" />}
                </AnimatePresence>

                {!loading && (
                    <>
                        <MouseFollower />
                        <Header />
                        <FixedLanguageSwitcher />
                        <AnimatedThemeToggler className="fixed bottom-5 left-5 z-50 rounded-full w-12 h-12 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 text-black dark:text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg" />

                        <main>
                            {children}
                        </main>

                        <Footer />
                    </>
                )}
            </div>
        </LanguageProvider>
    );
}
