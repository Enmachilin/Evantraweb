'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getLenis } from '@/lib/lenis-store';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

const projectMedia: Record<number, string> = {
    1: '/laptop_web_design_mockup.png',
    2: '/mobile_app_mockup_premium.png',
    3: '/branding_identity_mockup.png',
    4: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80',
    5: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80',
    6: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80'
};

export default function SuccessStories() {
    const { t } = useLanguage();
    const categoriesList = [
        { key: 'all', label: t('caseStudiesPage.categories.all') },
        { key: 'web', label: t('caseStudiesPage.categories.web') },
        { key: 'apps', label: t('caseStudiesPage.categories.apps') },
        { key: 'branding', label: t('caseStudiesPage.categories.branding') }
    ];

    const [activeCategoryKey, setActiveCategoryKey] = useState('all');
    const filterRef = React.useRef<HTMLDivElement>(null);

    const handleCategoryClick = (key: string) => {
        setActiveCategoryKey(key);

        if (filterRef.current) {
            const yOffset = -100;
            const element = filterRef.current;
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;

            const lenis = getLenis();
            if (lenis) {
                lenis.scrollTo(y, {
                    duration: 1.2,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
                });
            } else {
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        }
    };

    // Cast the items from t() to the expected type because t() returns any. 
    // Ideally we would have stronger types for the dictionary return.
    const projects = t('caseStudiesPage.items') as any[];

    const filteredProjects = activeCategoryKey === 'all'
        ? projects
        : projects.filter(p => p.categoryKey === activeCategoryKey);

    return (
        <div className="min-h-screen pt-40 pb-20 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                        className="text-6xl md:text-8xl font-bold tracking-tightest mb-8"
                    >
                        {t('caseStudiesPage.title.line1')} <span className="italic text-accent">{t('caseStudiesPage.title.span')}</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed"
                    >
                        {t('caseStudiesPage.description')}
                    </motion.p>
                </div>

                <div ref={filterRef} className="flex flex-wrap gap-4 mb-20 scroll-mt-32">
                    {categoriesList.map((category, index) => (
                        <motion.button
                            key={category.key}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                            onClick={() => handleCategoryClick(category.key)}
                            className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-500 ${activeCategoryKey === category.key
                                ? 'bg-black text-white dark:bg-white dark:text-black'
                                : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-black dark:bg-white/5 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white'
                                }`}
                            data-cursor="inverse"
                        >
                            {category.label}
                        </motion.button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                    <AnimatePresence mode='sync'>
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                                className="group cursor-pointer"
                                data-cursor="project"
                                data-cursor-text="VER MÁS"
                            >
                                <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] bg-gray-100 dark:bg-white/5 mb-8">
                                    <Image
                                        src={projectMedia[project.id]}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        unoptimized={projectMedia[project.id].startsWith('http')}
                                    />
                                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-500" />

                                    <div className="absolute top-6 left-6">
                                        <span className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-black shadow-sm">
                                            {project.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <h3 className="text-3xl font-medium tracking-tight mb-1">{project.title}</h3>
                                            <p className="text-gray-400 text-lg font-light">{project.client}</p>
                                        </div>
                                        <div className="w-12 h-12 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all duration-500">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {filteredProjects.length === 0 && (
                    <div className="py-40 text-center">
                        <p className="text-gray-400 text-xl font-light">{t('caseStudiesPage.emptyState')}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
