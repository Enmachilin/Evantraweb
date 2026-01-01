'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

const Footer: React.FC = () => {
    const pathname = usePathname();
    const isHome = pathname === '/';
    const { t } = useLanguage();

    const navItems = [
        { name: t('header.services'), href: isHome ? '#services' : '/#services' },
        { name: t('header.projects'), href: isHome ? '#projects' : '/#projects' },
        { name: t('header.contact'), href: '/contacto' }
    ];

    return (
        <footer id="footer" className="relative bg-black text-white pt-16 pb-8 px-8 md:px-[12rem] rounded-t-[4rem] md:rounded-t-[6rem] overflow-hidden">

            {/* Optimized Lightweight Background Effects */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <div className="absolute -top-[20%] left-[10%] w-[600px] h-[600px] bg-accent/[0.15] rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[5%] w-[500px] h-[500px] bg-purple-900/[0.2] rounded-full blur-[100px]" />
            </div>

            {/* Content Container - z-index to sit above background */}
            <div className="relative z-10 max-w-[1600px] mx-auto pt-10">

                {/* Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-20 py-16 border-t border-white/10 backdrop-blur-sm">
                    {/* Column 1: Main Office */}
                    <address className="not-italic flex flex-col gap-6">
                        <div className="text-gray-500 uppercase tracking-widest text-[10px] font-bold">{t('footer.mainOffice')}</div>
                        <a
                            href="mailto:info@evantra.com"
                            className="cb-btn_cta -sm -white w-fit"
                            data-cursor="inverse"
                        >
                            <span className="cb-btn_cta-border"></span>
                            <span className="cb-btn_cta-ripple"><span></span></span>
                            <span className="cb-btn_cta-title">
                                <span data-text="info@evantra.com">info@evantra.com</span>
                            </span>
                        </a>
                        <div className="text-gray-300 text-lg leading-relaxed">
                            901 N Pitt Street<br />
                            Alexandria VA, 22314
                        </div>
                    </address>

                    {/* Column 2: Support & Hub */}
                    <address className="not-italic flex flex-col gap-6">
                        <div className="text-gray-500 uppercase tracking-widest text-[10px] font-bold">{t('footer.directSupport')}</div>
                        <a
                            href="tel:+13015499309"
                            className="cb-btn_cta -sm -white w-fit"
                            data-cursor="inverse"
                        >
                            <span className="cb-btn_cta-border"></span>
                            <span className="cb-btn_cta-ripple"><span></span></span>
                            <span className="cb-btn_cta-title">
                                <span data-text="+1 301 549 9309">+1 301 549 9309</span>
                            </span>
                        </a>
                        <div className="text-gray-300 text-lg leading-relaxed">
                            {t('footer.globalAttention')}<br />
                            {t('footer.hub')}
                        </div>
                    </address>

                    {/* Column 3: Navigation Grid */}
                    <nav className="grid grid-cols-1 gap-y-4 md:text-right md:justify-end">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-xl md:text-2xl font-light hover:text-accent transition-all duration-300 group w-fit md:ml-auto"
                            >
                                <span className="relative">
                                    {item.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full"></span>
                                </span>
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-gray-500 text-[12px] uppercase tracking-widest pt-12 border-t border-white/10 backdrop-blur-sm">
                    <div className="flex items-center gap-12">
                        <Image
                            src="/logo-isotype-white.webp"
                            alt="Evantra"
                            width={32}
                            height={32}
                            className="h-8 w-auto opacity-70"
                        />
                        <div className="flex gap-8">
                            <a href="#" className="hover:text-white transition-colors duration-300 underline underline-offset-4">{t('footer.privacy')}</a>
                            <p>evantra © 2026</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <span className="text-[10px] text-gray-600">{t('footer.followUs')}</span>
                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 group"
                            data-cursor="inverse"
                        >
                            <svg className="w-5 h-5 transition-transform duration-500 group-hover:rotate-12" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
