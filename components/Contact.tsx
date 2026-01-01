'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const Contact: React.FC = () => {
    const [step, setStep] = useState(0); // 0: Choice, 1: Form, 2: Success
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const { t } = useLanguage();

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep(2);
    };

    return (
        <section id="contact" className="relative w-full min-h-screen flex flex-col justify-start pt-24 md:pt-28 px-6 md:px-[4rem] lg:px-[8rem] bg-white dark:bg-black overflow-hidden pb-12 transition-colors duration-500">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[10%] -right-[5%] w-[500px] h-[500px] bg-accent/5 blur-[100px]" />
                <div className="absolute -bottom-[10%] -left-[5%] w-[400px] h-[400px] bg-accent/5 blur-[80px]" />
            </div>

            <div className="w-full max-w-[1100px] mx-auto relative z-10">
                <AnimatePresence mode="wait">
                    {step === 0 && (
                        <motion.div key="step0" className="flex flex-col items-center text-center">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                                className="px-3 py-1 border border-accent/20 bg-accent/5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] text-accent mb-4"
                            >
                                {t('contactPage.startProjectTag')}
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
                                className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tightest leading-none mb-6 text-black dark:text-white"
                            >
                                {t('contactPage.title.line1')} <br /> <span className="text-accent italic">{t('contactPage.title.span')}</span>
                            </motion.h2>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mt-4"
                            >
                                <motion.button
                                    whileHover={{ y: -5 }}
                                    onClick={() => setStep(1)}
                                    className="group relative bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 p-8 md:p-10 rounded-[2.5rem] text-left hover:border-accent/30 dark:hover:border-accent/30 transition-all duration-500 shadow-xl shadow-black/[0.01]"
                                >
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-accent/5 to-transparent pointer-events-none rounded-tr-[2.5rem]" />
                                    <div className="w-10 h-10 bg-accent/5 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-500">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-medium mb-3 text-black dark:text-white">{t('contactPage.formButton.title')}</h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{t('contactPage.formButton.description')}</p>
                                    <div className="mt-6 flex items-center gap-2 text-accent font-bold text-[9px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                                        {t('contactPage.formButton.cta')} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    </div>
                                </motion.button>

                                <motion.a
                                    href="https://wa.me/13015499309"
                                    target="_blank"
                                    whileHover={{ y: -5 }}
                                    className="group relative bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 p-8 md:p-10 rounded-[2.5rem] text-left hover:border-green-500/30 dark:hover:border-green-500/30 transition-all duration-500 shadow-xl shadow-black/[0.01]"
                                >
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-green-500/5 to-transparent pointer-events-none rounded-tr-[2.5rem]" />
                                    <div className="w-10 h-10 bg-green-500/5 rounded-xl flex items-center justify-center text-green-500 mb-6 group-hover:scale-110 transition-transform duration-500">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-10.6 8.38 8.38 0 0 1 3.8.9L22 4l-2.1 4.7z" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-medium mb-3 text-black dark:text-white">{t('contactPage.whatsappButton.title')}</h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{t('contactPage.whatsappButton.description')}</p>
                                    <div className="mt-6 flex items-center gap-2 text-green-500 font-bold text-[9px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                                        {t('contactPage.whatsappButton.cta')} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    </div>
                                </motion.a>
                            </motion.div>
                        </motion.div>
                    )}

                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.5 }}
                            className="w-full max-w-4xl mx-auto"
                        >
                            <button onClick={() => setStep(0)} className="flex items-center gap-2 text-gray-400 hover:text-black transition-colors mb-4 text-xs font-medium">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" /></svg> {t('contactPage.form.back')}
                            </button>
                            <div className="bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-black/[0.02] relative overflow-hidden transition-colors duration-500">
                                <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 blur-[60px] pointer-events-none rounded-full -mr-24 -mt-24" />
                                <div className="grid grid-cols-1 md:grid-cols-[1fr_1.8fr] gap-12 items-start">
                                    <div>
                                        <h2 className="text-3xl font-medium tracking-tight leading-tight mb-4 text-black dark:text-white">
                                            {t('contactPage.form.formTitle')} <br /> <span className="text-accent italic">{t('contactPage.form.formSpan')}</span>.
                                        </h2>
                                        <p className="text-gray-400 text-sm leading-relaxed max-w-[240px]">{t('contactPage.form.description')}</p>
                                    </div>
                                    <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold ml-1">{t('contactPage.form.nameLabel')}</label>
                                                <input required type="text" placeholder={t('contactPage.form.namePlaceholder')} className="bg-transparent border-b border-black/10 dark:border-white/10 py-2 focus:border-accent dark:focus:border-accent outline-none transition-all duration-500 text-base text-black dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                                            </div>
                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold ml-1">{t('contactPage.form.emailLabel')}</label>
                                                <input required type="email" placeholder={t('contactPage.form.emailPlaceholder')} className="bg-transparent border-b border-black/10 dark:border-white/10 py-2 focus:border-accent dark:focus:border-accent outline-none transition-all duration-500 text-base text-black dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-1.5">
                                            <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold ml-1">{t('contactPage.form.messageLabel')}</label>
                                            <textarea required rows={1} placeholder={t('contactPage.form.messagePlaceholder')} className="bg-transparent border-b border-black/10 dark:border-white/10 py-2 focus:border-accent dark:focus:border-accent outline-none transition-all duration-500 text-base resize-none text-black dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600 min-h-[44px]" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                                        </div>
                                        <button type="submit" className="cb-btn_cta -black w-full mt-2" data-cursor="inverse">
                                            <span className="cb-btn_cta-border"></span>
                                            <span className="cb-btn_cta-ripple"><span></span></span>
                                            <span className="cb-btn_cta-title"><span data-text={t('contactPage.form.submit')}>{t('contactPage.form.submit')}</span></span>
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div key="step2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center">
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.1 }} className="w-20 h-20 bg-accent rounded-full flex items-center justify-center text-white mb-8 shadow-2xl shadow-accent/20">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17L4 12" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </motion.div>
                            <h2 className="text-4xl md:text-5xl font-medium tracking-tightest mb-4 text-black dark:text-white">{t('contactPage.success.title')}{formData.name.split(' ')[0]}!</h2>
                            <p className="text-lg text-gray-500 max-w-xs mx-auto leading-relaxed mb-10">{t('contactPage.success.message')}</p>
                            <button onClick={() => setStep(0)} className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent border-b border-accent/20 pb-1 hover:border-accent transition-all">{t('contactPage.success.back')}</button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Contact;
