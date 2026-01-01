'use client';

import React, { useRef, useState, useEffect, forwardRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Terminal } from '@/components/ui/Terminal';
import { Iphone } from '@/components/ui/Iphone';
import { AnimatedBeam } from '@/components/ui/AnimatedBeam';
import { DottedMap } from '@/components/ui/DottedMap';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

const MAP_MARKERS = [
    { lat: 40.7, lng: -74.0, size: 0.25, opacity: 1 },
    { lat: 25.2, lng: 55.2, size: 0.25, opacity: 1 }
];

const DesignSection: React.FC = () => {
    const { t } = useLanguage();
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    const propositoColor = "#4840bb";
    const scale = useTransform(scrollYProgress, [0.03, 0.12], [0.5, 1]);
    const logoOpacity = useTransform(scrollYProgress, [0.0, 0.03, 0.16, 0.20], [0, 1, 1, 0]);
    const logoFilter = useTransform(scrollYProgress, [0.03, 0.12], ["grayscale(100%)", "grayscale(0%)"]);
    const bgImageOpacity = useTransform(scrollYProgress, [0.0, 0.12, 0.16], [0.6, 0.6, 0]);
    const text1Opacity = useTransform(scrollYProgress, [0.16, 0.20], [1, 0]);
    const terminalOpacity = useTransform(scrollYProgress, [0.20, 0.25, 0.38, 0.48], [0, 1, 1, 0]);
    const terminalScale = useTransform(scrollYProgress, [0.20, 0.25, 0.38, 0.48], [0.8, 1, 1, 0.8]);
    const terminalY = useTransform(scrollYProgress, [0.20, 0.25, 0.38, 0.48], [50, 0, 0, -400]);
    const terminalBlur = useTransform(scrollYProgress, [0.38, 0.48], ["blur(0px)", "blur(10px)"]);
    const text2PersistOpacity = useTransform(scrollYProgress, [0.20, 0.25, 0.58, 0.62], [0, 1, 1, 0]);
    const text2PersistY = useTransform(scrollYProgress, [0.20, 0.25, 0.55, 0.62], [50, 0, 0, -300]);

    const line1Op = useTransform(scrollYProgress, [0.26, 0.27], [0, 1]);
    const line2Op = useTransform(scrollYProgress, [0.28, 0.29], [0, 1]);
    const line3Op = useTransform(scrollYProgress, [0.30, 0.31], [0, 1]);
    const line4Op = useTransform(scrollYProgress, [0.32, 0.33], [0, 1]);
    const line5Op = useTransform(scrollYProgress, [0.34, 0.35], [0, 1]);
    const line6Op = useTransform(scrollYProgress, [0.36, 0.37], [0, 1]);

    const iphoneOpacity = useTransform(scrollYProgress, [0.42, 0.46, 0.58, 0.62], [0, 1, 1, 0]);
    const iphoneScale = useTransform(scrollYProgress, [0.42, 0.50], [0.95, 1]);
    const iphoneY = useTransform(scrollYProgress, [0.42, 0.62], [250, -500]);

    const ecosystemOpacity = useTransform(scrollYProgress, [0.68, 0.72, 0.94, 1.0], [0, 1, 1, 0]);
    const mapOpacity = useTransform(scrollYProgress, [0.68, 0.72, 0.94, 1.0], [0, 1, 1, 0]);
    const mapScale = useTransform(scrollYProgress, [0.68, 0.75], [0.8, 1]);

    return (
        <section ref={sectionRef} className="h-[700vh] relative bg-white dark:bg-black transition-colors duration-500">
            <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
                <div className="relative z-10 flex flex-col items-center w-full max-w-4xl">
                    <div className="absolute left-1/2 ml-[140px] md:ml-[100px] top-1/2 -translate-y-1/2 w-80 text-left hidden md:block">
                        <motion.div style={{ opacity: text2PersistOpacity, y: text2PersistY }}>
                            <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 rounded-full mb-4">
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{t('servicesPage.phases.phase2.label')}</span>
                            </div>
                            <h2 className="text-6xl md:text-8xl font-medium tracking-tightest mb-2 text-black dark:text-white">{t('servicesPage.phases.phase2.title')}</h2>
                            <h3 className="text-xl md:text-2xl font-light text-gray-400 dark:text-gray-500">{t('servicesPage.phases.phase2.description.line1')} <br />{t('servicesPage.phases.phase2.description.line2')}</h3>
                        </motion.div>
                    </div>
                    <div className="md:hidden text-center mt-[450px] absolute w-full px-6">
                        <motion.div style={{ opacity: text2PersistOpacity, y: text2PersistY }}>
                            <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 rounded-full mb-3">
                                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent">{t('servicesPage.phases.phase2.label')}</span>
                            </div>
                            <h2 className="text-5xl font-medium tracking-tightest mb-2 text-black dark:text-white">{t('servicesPage.phases.phase2.title')}</h2>
                            <h3 className="text-lg font-light text-gray-400 dark:text-gray-500 leading-tight">{t('servicesPage.phases.phase2.description.line1')} {t('servicesPage.phases.phase2.description.line2')}</h3>
                        </motion.div>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none md:translate-x-[280px]">
                        <motion.div style={{ opacity: logoOpacity, filter: logoFilter }} className="relative flex items-center justify-center">
                            <motion.div
                                className="absolute w-[140%] h-[140%] max-w-none"
                                style={{
                                    opacity: bgImageOpacity,
                                    rotate: useTransform(scrollYProgress, [0.0, 0.2], [-8, 8])
                                }}
                            >
                                <Image src="/stage1-logos-bg.png" alt="Design Background" fill className="object-contain" />
                            </motion.div>
                            <motion.div style={{ scale }} className="relative z-10 w-28 h-28 md:w-[190px] md:h-[190px]">
                                <Image src="/custom-logo.png" alt="Logo" fill className="object-contain" />
                            </motion.div>
                        </motion.div>
                    </div>

                    <div className="absolute z-20 w-full max-w-lg px-4 md:px-0 md:translate-x-[-200px]">
                        <motion.div style={{ opacity: terminalOpacity, scale: terminalScale, y: terminalY, filter: terminalBlur }} className="w-full">
                            <Terminal sequence={false}>
                                <motion.div style={{ opacity: line1Op }} className="flex items-center gap-2 mb-1">
                                    <span className="text-green-400">➜</span>
                                    <span className="text-zinc-100">{t('servicesPage.phases.phase2.terminal.line1')}</span>
                                </motion.div>
                                <motion.div style={{ opacity: line2Op }} className="text-blue-400 mb-1">{t('servicesPage.phases.phase2.terminal.line2')}</motion.div>
                                <motion.div style={{ opacity: line3Op }} className="text-zinc-500 mb-1">{t('servicesPage.phases.phase2.terminal.line3')}</motion.div>
                                <motion.div style={{ opacity: line4Op }} className="text-green-500 mb-1">{t('servicesPage.phases.phase2.terminal.line4')}</motion.div>
                                <motion.div style={{ opacity: line5Op }} className="text-indigo-400 mb-1">{t('servicesPage.phases.phase2.terminal.line5')}</motion.div>
                                <motion.div style={{ opacity: line6Op }} className="text-green-400 font-bold mt-2">{t('servicesPage.phases.phase2.terminal.line6')}</motion.div>
                            </Terminal>
                        </motion.div>
                    </div>

                    <div className="absolute z-30 w-full max-w-[280px] md:max-w-[340px] flex justify-center items-center md:translate-x-[-200px]">
                        <motion.div style={{ opacity: iphoneOpacity, scale: iphoneScale, y: iphoneY }} className="w-full">
                            <Iphone src="/alas-mockup.png" />
                        </motion.div>
                    </div>

                    <motion.div style={{ opacity: text1Opacity }} className="absolute left-1/2 -ml-[320px] md:-ml-[310px] top-1/2 -translate-y-1/2 w-80 text-right hidden md:block">
                        <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 rounded-full mb-4">
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{t('servicesPage.phases.phase1.label')}</span>
                        </div>
                        <h2 className="text-6xl md:text-8xl font-medium tracking-tightest mb-2 text-black dark:text-white">{t('servicesPage.phases.phase1.title')}</h2>
                        <h3 className="text-xl md:text-2xl font-light text-gray-400 dark:text-gray-500">
                            {t('servicesPage.phases.phase1.description.text')} <br /><motion.span style={{ color: propositoColor }} className="font-medium">{t('servicesPage.phases.phase1.description.highlight')}</motion.span>
                        </h3>
                    </motion.div>
                    <motion.div style={{ opacity: text1Opacity }} className="md:hidden text-center mt-64 absolute">
                        <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 rounded-full mb-3">
                            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent">{t('servicesPage.phases.phase1.label')}</span>
                        </div>
                        <h2 className="text-5xl font-medium tracking-tightest mb-2 text-black dark:text-white">{t('servicesPage.phases.phase1.title')}</h2>
                        <h3 className="text-lg font-light text-gray-400 dark:text-gray-500">
                            {t('servicesPage.phases.phase1.description.text')} <motion.span style={{ color: propositoColor }} className="font-medium">{t('servicesPage.phases.phase1.description.highlight')}</motion.span>
                        </h3>
                    </motion.div>
                </div>

                <motion.div style={{ opacity: ecosystemOpacity }} className="absolute inset-0 z-40 pointer-events-none">
                    <div className="absolute left-1/2 top-1/2 -translate-y-1/2 md:ml-[80px] w-full max-w-[330px]">
                        <EcosystemVisualization />
                    </div>
                    <div className="absolute left-1/2 -ml-[320px] md:-ml-[480px] top-1/2 -translate-y-1/2 w-80 text-right hidden md:block">
                        <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 rounded-full mb-4">
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{t('servicesPage.phases.phase3.label')}</span>
                        </div>
                        <h2 className="text-6xl md:text-8xl font-medium tracking-tightest mb-2 text-black dark:text-white">{t('servicesPage.phases.phase3.title')}</h2>
                        <h3 className="text-xl md:text-2xl font-light text-gray-400 dark:text-gray-500">{t('servicesPage.phases.phase3.description.line1')} <br />{t('servicesPage.phases.phase3.description.line2')}</h3>
                    </div>
                    <div className="md:hidden text-center mt-32 absolute w-full px-6">
                        <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 rounded-full mb-3">
                            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent">{t('servicesPage.phases.phase3.label')}</span>
                        </div>
                        <h2 className="text-5xl font-medium tracking-tightest mb-2 text-black dark:text-white">{t('servicesPage.phases.phase3.title')}</h2>
                        <h3 className="text-lg font-light text-gray-400 dark:text-gray-500">{t('servicesPage.phases.phase3.description.line1')} {t('servicesPage.phases.phase3.description.line2')}</h3>
                    </div>
                </motion.div>

                <motion.div style={{ opacity: mapOpacity, scale: mapScale }} className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
                    <div className="w-[850px] max-w-none">
                        <DottedMap className="text-gray-300" mapSamples={150} markerColor="#f59e0b" markers={MAP_MARKERS} />
                    </div>
                </motion.div>
            </div>
            <motion.div style={{ opacity: useTransform(scrollYProgress, [0.85, 0.95], [0, 1]) }} className="absolute inset-0 z-0 bg-gradient-to-b from-white to-[#f9fafb] dark:from-black dark:to-[#0a0a0a] pointer-events-none" />
        </section>
    );
};

const Circle = forwardRef<HTMLDivElement, { className?: string; children?: React.ReactNode }>(({ className, children }, ref) => {
    return (
        <div ref={ref} className={cn("z-10 flex size-12 items-center justify-center rounded-full border-2 bg-white dark:bg-white dark:border-white/10 p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)] dark:shadow-[0_0_20px_-12px_rgba(255,255,255,0.2)] transition-colors duration-500 text-black", className)}>
            {children}
        </div>
    )
})
Circle.displayName = "Circle"

const EcosystemVisualization = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const div1Ref = useRef<HTMLDivElement>(null)
    const div2Ref = useRef<HTMLDivElement>(null)
    const div3Ref = useRef<HTMLDivElement>(null)
    const div4Ref = useRef<HTMLDivElement>(null)
    const div6Ref = useRef<HTMLDivElement>(null)

    return (
        <div className="relative flex size-full w-full max-w-[330px] flex-row items-stretch justify-between gap-10 py-10" ref={containerRef}>
            <div className="flex flex-col justify-center">
                <Circle ref={div6Ref} className="size-[84px] border-accent/20">
                    <div className="relative w-full h-full">
                        <Image src="/custom-logo.png" alt="Evantra Logo" fill className="object-contain p-3" />
                    </div>
                </Circle>
            </div>
            <div className="flex flex-col justify-center gap-2">
                <Circle ref={div1Ref}><Icons.google /></Circle>
                <Circle ref={div2Ref}><Icons.instagram /></Circle>
                <Circle ref={div3Ref}><Icons.facebook /></Circle>
                <Circle ref={div4Ref}><Icons.youtube /></Circle>
            </div>
            <AnimatedBeam containerRef={containerRef} fromRef={div6Ref} toRef={div1Ref} duration={2} reverse={true} curvature={-80} />
            <AnimatedBeam containerRef={containerRef} fromRef={div6Ref} toRef={div2Ref} duration={2} reverse={true} curvature={-40} />
            <AnimatedBeam containerRef={containerRef} fromRef={div6Ref} toRef={div3Ref} duration={2} reverse={true} curvature={40} />
            <AnimatedBeam containerRef={containerRef} fromRef={div6Ref} toRef={div4Ref} duration={2} reverse={true} curvature={80} />
        </div>
    )
}

const Icons = {
    google: () => (
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
    ),
    instagram: () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
    ),
    facebook: () => (
        <svg viewBox="0 0 24 24" fill="#1877F2">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
    ),
    youtube: () => (
        <svg viewBox="0 0 24 24" fill="#FF0000">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
    )
};

export default function ServicesPage() {
    const { t } = useLanguage();
    const [hoveredService, setHoveredService] = useState<string | null>(null);
    const [isInitialLoaded, setIsInitialLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsInitialLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.8 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 1, ease: [0.19, 1, 0.22, 1] as any }
        }
    };

    return (
        <div className="bg-white dark:bg-black transition-colors duration-500">
            <section className="min-h-[92vh] md:h-screen flex items-center pt-32 md:pt-48 pb-12 md:pb-20 px-6 md:px-20 relative bg-white dark:bg-black text-white rounded-b-[3rem] md:rounded-b-[5rem] mx-4 md:mx-10 overflow-hidden transition-colors duration-500">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={isInitialLoaded ? {
                            scale: 1,
                            transition: { duration: 1.5, ease: [0.85, 0, 0.15, 1] }
                        } : {}}
                        className="w-[250vmax] h-[250vmax] bg-black z-0 rounded-full flex-shrink-0"
                    />
                </div>
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInitialLoaded ? { opacity: 0.5 } : {}}
                        transition={{ delay: 1.2, duration: 1 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,rgba(59,130,246,0.1)_0%,transparent_70%)]"
                    />
                </div>

                <motion.div variants={containerVariants} initial="hidden" animate={isInitialLoaded ? "visible" : "hidden"} className="max-w-7xl mx-auto relative z-10 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <div>
                            <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-medium leading-tight mb-8">
                                {t('servicesPage.hero.title.prefix')} <span className="text-accent">{t('servicesPage.hero.title.accent')}</span> {t('servicesPage.hero.title.connector')} <span className="italic">{t('servicesPage.hero.title.italic')}</span> {t('servicesPage.hero.title.suffix')}
                            </motion.h2>
                            <motion.p variants={itemVariants} className="text-lg text-gray-400 leading-relaxed max-w-lg mb-12">
                                {t('servicesPage.hero.description')}
                            </motion.p>
                            <motion.div variants={itemVariants} className="flex flex-row flex-wrap gap-8">
                                {[
                                    { key: 'design', label: t('servicesPage.hero.servicesList.design') },
                                    { key: 'development', label: t('servicesPage.hero.servicesList.development') },
                                    { key: 'marketing', label: t('servicesPage.hero.servicesList.marketing') }
                                ].map((item, idx) => (
                                    <motion.div
                                        key={item.key}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.2 }}
                                        className="flex items-center gap-3 group cursor-pointer"
                                        onMouseEnter={() => setHoveredService(item.label.toUpperCase())}
                                        onMouseLeave={() => setHoveredService(null)}
                                    >
                                        <div className={cn("w-6 h-6 rounded-full border transition-all duration-500 flex items-center justify-center", hoveredService === item.label.toUpperCase() ? "bg-accent border-accent shadow-[0_0_15px_rgba(var(--accent-rgb),0.5)]" : "border-white/20 group-hover:bg-accent group-hover:border-accent")}>
                                            <div className="w-1 h-1 bg-white rounded-full" />
                                        </div>
                                        <span className={cn("text-lg font-light tracking-wide transition-colors duration-500", hoveredService === item.label.toUpperCase() ? "text-white" : "text-gray-400 group-hover:text-white")}>{item.label}</span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                        <motion.div variants={itemVariants} className="relative aspect-square flex items-center justify-center">
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="w-full max-w-[380px] md:max-w-[420px] relative aspect-square">
                                <svg viewBox="0 0 200 200" className="w-full h-full">
                                    <defs>
                                        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" style={{ stopColor: '#793DCE', stopOpacity: 1 }} />
                                            <stop offset="100%" style={{ stopColor: '#8b5cf6', stopOpacity: 1 }} />
                                        </linearGradient>
                                    </defs>
                                    <circle cx="100" cy="100" r="80" fill="none" stroke="url(#grad1)" strokeWidth="0.5" strokeDasharray="5,5" />
                                    <motion.circle cx="100" cy="100" r="80" fill="none" stroke="#793DCE" strokeWidth="2" strokeDasharray="10 300" animate={{ strokeDashoffset: [0, -400] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} />
                                </svg>
                            </motion.div>
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                {[
                                    { label: t('servicesPage.hub.items.design'), angle: 0 },
                                    { label: t('servicesPage.hub.items.development'), angle: 120 },
                                    { label: t('servicesPage.hub.items.marketing'), angle: 240 }
                                ].map((item) => (
                                    <motion.div key={item.label} animate={{ rotate: [item.angle, item.angle + 360] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} style={{ position: 'absolute', width: '100%', height: '100%', maxWidth: '420px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                                            <motion.div
                                                animate={{
                                                    rotate: [-item.angle, -item.angle - 360],
                                                    scale: hoveredService === item.label ? 1.2 : 1,
                                                    boxShadow: hoveredService === item.label ? "0 0 30px rgba(121, 61, 206, 0.4)" : "0 20px 40px rgba(0,0,0,0.4)"
                                                }}
                                                transition={{ rotate: { duration: 40, repeat: Infinity, ease: "linear" }, scale: { duration: 0.4, ease: "easeOut" } }}
                                                className={cn("w-14 h-14 md:w-16 md:h-16 rounded-full backdrop-blur-md border transition-colors duration-500 flex items-center justify-center text-center p-2 translate-x-1/2", hoveredService === item.label ? "bg-accent border-accent text-white" : "bg-black/80 border-white/20 text-white")}
                                            >
                                                <span className="text-[7px] md:text-[8px] font-bold tracking-[0.1em] uppercase leading-tight">{item.label}</span>
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12 pointer-events-none">
                                <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 4, repeat: Infinity }} className="text-xs font-bold tracking-[.3em] uppercase text-accent mb-4">{t('servicesPage.hub.label')}</motion.span>
                                <p className="text-2xl md:text-3xl font-light italic">{t('servicesPage.hub.title.line1')} <br /> {t('servicesPage.hub.title.line2')}</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            <DesignSection />

            <section className="pt-32 pb-40 px-6 md:px-20 text-center bg-[#f9fafb] dark:bg-[#0a0a0a] relative overflow-hidden transition-colors duration-500">
                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } }} className="max-w-4xl mx-auto relative z-10">
                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="mb-6"><span className="text-xs font-bold uppercase tracking-[0.4em] text-accent">{t('servicesPage.cta.label')}</span></motion.div>
                    <motion.h2 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="text-5xl md:text-8xl font-medium mb-12 tracking-tightest text-black dark:text-white">{t('servicesPage.cta.title')}</motion.h2>
                    <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }} className="text-xl text-gray-500 dark:text-gray-400 mb-12 font-light max-w-2xl mx-auto leading-relaxed">{t('servicesPage.cta.description.text')} <span className="text-black dark:text-white font-medium">{t('servicesPage.cta.description.highlight')}</span></motion.p>
                    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
                        <Link href="/contacto" className="cb-btn_cta -black" data-cursor="inverse">
                            <span className="cb-btn_cta-border"></span>
                            <span className="cb-btn_cta-ripple"><span></span></span>
                            <span className="cb-btn_cta-title"><span data-text={t('servicesPage.cta.button')}>{t('servicesPage.cta.button')}</span></span>
                        </Link>
                    </motion.div>
                </motion.div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,rgba(59,130,246,0.03)_0%,transparent_70%)] pointer-events-none" />
            </section>
        </div>
    );
}

import Link from 'next/link';
