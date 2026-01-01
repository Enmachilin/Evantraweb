'use client';

import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import Link from 'next/link';
import { ShineBorder } from '@/components/ui/ShineBorder';
import {
    SiAdobephotoshop, SiAdobeillustrator, SiFigma, SiAdobexd,
    SiReact, SiTypescript, SiWordpress, SiElementor, SiSupabase, SiNodedotjs,
    SiMeta, SiGoogleads, SiGoogleanalytics, SiGooglesearchconsole
} from 'react-icons/si';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutPage() {
    const { t } = useLanguage();
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const pillars = t('aboutPage.pillars.items') as any[];
    const stats = t('aboutPage.stats') as any[];

    return (
        <div ref={containerRef} className="bg-white dark:bg-black min-h-screen relative overflow-hidden transition-colors duration-500">
            <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
                <div className="relative z-10 container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6 block">
                            {t('aboutPage.hero.label')}
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tightest leading-tight mb-8 text-black dark:text-white">
                            {t('aboutPage.hero.title.line1')} <br />
                            <span className="text-gray-400 dark:text-gray-500">{t('aboutPage.hero.title.span')}</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed">
                            {t('aboutPage.hero.description')}
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-[10px] uppercase tracking-widest text-gray-400">{t('aboutPage.hero.scrollLabel')}</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-gray-300 dark:from-white/20 to-transparent"></div>
                </motion.div>
            </section>

            <section className="py-12 md:py-20 px-6 bg-white dark:bg-black relative flex items-center min-h-[80vh] transition-colors duration-500">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="lg:sticky lg:top-32"
                        >
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3 block">
                                {t('aboutPage.skills.label')}
                            </span>
                            <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-4 text-black dark:text-white">
                                {t('aboutPage.skills.title.line1')} <br />
                                <span className="italic text-gray-400">{t('aboutPage.skills.title.span')}</span>
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed mb-6 max-w-md">
                                {t('aboutPage.skills.description')}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={{
                                    visible: { transition: { staggerChildren: 0.1 } }
                                }}
                                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                            >
                                <div className="group p-5 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl hover:border-purple-200 dark:hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/5 transition-all duration-300">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                                        <h3 className="font-bold text-gray-900 dark:text-white text-sm">{t('aboutPage.skills.design')}</h3>
                                    </div>
                                    <div className="grid grid-cols-4 gap-3">
                                        {[
                                            { Icon: SiAdobephotoshop, name: "Photoshop", color: "hover:text-[#31A8FF]", hex: "#31A8FF" },
                                            { Icon: SiAdobeillustrator, name: "Illustrator", color: "hover:text-[#FF9A00]", hex: "#FF9A00" },
                                            { Icon: SiFigma, name: "Figma", color: "hover:text-[#F24E1E]", hex: "#F24E1E" },
                                            { Icon: SiAdobexd, name: "Adobe XD", color: "hover:text-[#FF61F6]", hex: "#FF61F6" }
                                        ].map((tool, i) => (
                                            <motion.div
                                                key={i}
                                                variants={{
                                                    hidden: { scale: 1, color: "#9CA3AF" },
                                                    visible: {
                                                        scale: [1, 1.2, 1],
                                                        color: ["#9CA3AF", tool.hex],
                                                        transition: { duration: 0.8, times: [0, 1] }
                                                    }
                                                }}
                                                className="flex flex-col items-center gap-1 group/icon"
                                            >
                                                <div className={`p-2 bg-gray-50 dark:bg-white/10 rounded-lg text-xl transition-colors duration-300 ${tool.color} group-hover/icon:bg-white dark:group-hover/icon:bg-white/20 group-hover/icon:shadow-sm`}>
                                                    <tool.Icon />
                                                </div>
                                                <span className="text-[9px] font-medium text-gray-400 group-hover/icon:text-gray-600 dark:group-hover/icon:text-gray-300 transition-colors text-center leading-tight">{tool.name}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                <div className="group p-5 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl hover:border-green-200 dark:hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/5 transition-all duration-300">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                        <h3 className="font-bold text-gray-900 dark:text-white text-sm">{t('aboutPage.skills.marketing')}</h3>
                                    </div>
                                    <div className="grid grid-cols-4 gap-3">
                                        {[
                                            { Icon: SiMeta, name: "Meta Ads", color: "hover:text-[#0668E1]", hex: "#0668E1" },
                                            { Icon: SiGoogleads, name: "Google Ads", color: "hover:text-[#4285F4]", hex: "#4285F4" },
                                            { Icon: SiGoogleanalytics, name: "GA4", color: "hover:text-[#E37400]", hex: "#E37400" },
                                            { Icon: SiGooglesearchconsole, name: "SEO", color: "hover:text-[#4285F4]", hex: "#4285F4" }
                                        ].map((tool, i) => (
                                            <motion.div
                                                key={i}
                                                variants={{
                                                    hidden: { scale: 1, color: "#9CA3AF" },
                                                    visible: {
                                                        scale: [1, 1.2, 1],
                                                        color: ["#9CA3AF", tool.hex],
                                                        transition: { duration: 0.8, times: [0, 1] }
                                                    }
                                                }}
                                                className="flex flex-col items-center gap-1 group/icon"
                                            >
                                                <div className={`p-2 bg-gray-50 dark:bg-white/10 rounded-lg text-xl transition-colors duration-300 ${tool.color} group-hover/icon:bg-white dark:group-hover/icon:bg-white/20 group-hover/icon:shadow-sm`}>
                                                    <tool.Icon />
                                                </div>
                                                <span className="text-[9px] font-medium text-gray-400 group-hover/icon:text-gray-600 dark:group-hover/icon:text-gray-300 transition-colors text-center leading-tight">{tool.name}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                <div className="col-span-1 sm:col-span-2 group p-5 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl hover:border-blue-200 dark:hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                        <h3 className="font-bold text-gray-900 dark:text-white text-sm">{t('aboutPage.skills.development')}</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-4 justify-between">
                                        {[
                                            { Icon: SiReact, name: "React", color: "hover:text-[#61DAFB]", hex: "#61DAFB" },
                                            { Icon: SiTypescript, name: "TypeScript", color: "hover:text-[#3178C6]", hex: "#3178C6" },
                                            { Icon: SiWordpress, name: "WordPress", color: "hover:text-[#21759B]", hex: "#21759B" },
                                            { Icon: SiElementor, name: "Elementor", color: "hover:text-[#92003B]", hex: "#92003B" },
                                            { Icon: SiSupabase, name: "Supabase", color: "hover:text-[#3ECF8E]", hex: "#3ECF8E" },
                                            { Icon: SiNodedotjs, name: "Node.js", color: "hover:text-[#339933]", hex: "#339933" }
                                        ].map((tool, i) => (
                                            <motion.div
                                                key={i}
                                                variants={{
                                                    hidden: { scale: 1, color: "#9CA3AF" },
                                                    visible: {
                                                        scale: [1, 1.2, 1],
                                                        color: ["#9CA3AF", tool.hex],
                                                        transition: { duration: 0.8, times: [0, 1] }
                                                    }
                                                }}
                                                className="flex flex-col items-center gap-1 group/icon"
                                            >
                                                <div className={`p-2 bg-gray-50 dark:bg-white/10 rounded-lg text-2xl transition-colors duration-300 ${tool.color} group-hover/icon:bg-white dark:group-hover/icon:bg-white/20 group-hover/icon:shadow-sm`}>
                                                    <tool.Icon />
                                                </div>
                                                <span className="text-[10px] font-medium text-gray-300 group-hover/icon:text-gray-500 dark:group-hover/icon:text-gray-300 transition-colors">{tool.name}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-[#0a0a0a] text-white overflow-hidden">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-5xl md:text-[clamp(3.2rem,5.6vw,5.6rem)] font-medium tracking-tightest leading-[0.85] overflow-hidden flex flex-col items-center justify-center">
                            <motion.span
                                initial={{ y: "100%" }}
                                whileInView={{ y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                className="block mb-4 md:mb-6"
                            >
                                {t('aboutPage.pillars.prefix')}
                            </motion.span>
                            <span className="flex items-center gap-4 md:gap-8">
                                <motion.div
                                    initial={{ width: 0, opacity: 0 }}
                                    whileInView={{ width: "clamp(100px, 16vw, 200px)", opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                                    className="h-8 md:h-16 bg-white/5 rounded-full overflow-hidden relative border border-white/10 flex items-center justify-center px-5 gap-3"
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
                                        {t('aboutPage.pillars.main')}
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
                                    {t('aboutPage.pillars.suffix')}
                                </motion.span>
                            </span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {pillars.map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="relative p-8 border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors duration-300 group overflow-hidden"
                            >
                                <ShineBorder
                                    className="text-center text-2xl font-bold capitalize"
                                    shineColor={["#793DCE", "#A07CFE", "#FFFFFF"]}
                                />
                                <div className="relative z-10">
                                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform">
                                        <span className="font-bold text-xl">{index + 1}</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                                    <p className="text-gray-400 font-light leading-relaxed text-sm">
                                        {value.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white dark:bg-black border-b border-gray-100 dark:border-white/10 overflow-hidden relative transition-colors duration-500">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.02),transparent)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.02),transparent)] pointer-events-none"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between divide-y md:divide-y-0 md:divide-x divide-gray-100 dark:divide-white/10">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                className="flex-1 flex flex-col items-center justify-center p-8 md:p-12 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors duration-500 group"
                            >
                                <h3 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-b from-gray-900 to-gray-500 dark:from-white dark:to-gray-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500 ease-out">
                                    {stat.number}
                                </h3>
                                <div className="h-1 w-8 bg-accent/30 rounded-full mb-4 group-hover:w-16 transition-all duration-300"></div>
                                <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm uppercase tracking-[0.2em] font-medium group-hover:text-accent transition-colors duration-300">
                                    {stat.label}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-32 px-6 text-center">
                <div className="container mx-auto max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-medium tracking-tightest mb-8 text-black dark:text-white">
                            {t('aboutPage.cta.title.line1')} <br />
                            <span className="text-accent">{t('aboutPage.cta.title.span')}</span>
                        </h2>
                        <p className="text-xl text-gray-500 dark:text-gray-400 font-light mb-12 max-w-2xl mx-auto">
                            {t('aboutPage.cta.description')}
                        </p>
                        <Link
                            href="/servicios"
                            className="cb-btn_cta -black"
                            data-cursor="inverse"
                        >
                            <span className="cb-btn_cta-border"></span>
                            <span className="cb-btn_cta-ripple"><span></span></span>
                            <span className="cb-btn_cta-title">
                                <span data-text={t('aboutPage.cta.button')}>{t('aboutPage.cta.button')}</span>
                            </span>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
