'use client';

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { ScrollVelocityContainer, ScrollVelocityRow } from './ui/scroll-based-velocity';

const imagesRow1 = [
    '/mobile_app_mockup_premium.webp',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    '/laptop_web_design_mockup.webp',
    'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800',
    '/branding_identity_mockup.webp',
];

const imagesRow2 = [
    'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=800',
    '/mobile_app_mockup_premium.webp',
    'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800',
    '/laptop_web_design_mockup.webp',
    '/branding_identity_mockup.webp',
];

const MockupShowcase: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className={`pt-[7rem] pb-[10rem] bg-white dark:bg-black overflow-hidden ${isVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000 transition-colors duration-500`}
            id="mockup-showcase"
        >
            <div className="relative rotate-[-6deg] scale-100 md:scale-110 origin-center -mx-[10%]">
                <ScrollVelocityContainer className="w-full">
                    <ScrollVelocityRow baseVelocity={3} direction={1} className="py-4 md:py-8">
                        {imagesRow1.map((img, i) => (
                            <div
                                key={`row1-${i}`}
                                className="mx-4 md:mx-6 flex-shrink-0 w-[260px] md:w-[315px] aspect-[16/10] bg-gray-100 dark:bg-neutral-800 rounded-[1.5rem] overflow-hidden shadow-xl border border-black/5 dark:border-white/10 transform-gpu transition-colors duration-500 relative"
                            >
                                <Image
                                    src={img}
                                    alt="Mockup"
                                    fill
                                    className="object-cover"
                                    unoptimized={img.startsWith('http')}
                                    sizes="(max-width: 768px) 260px, 315px"
                                />
                            </div>
                        ))}
                    </ScrollVelocityRow>
                    <ScrollVelocityRow baseVelocity={3} direction={-1} className="py-4 md:py-8">
                        {imagesRow2.map((img, i) => (
                            <div
                                key={`row2-${i}`}
                                className="mx-4 md:mx-6 flex-shrink-0 w-[260px] md:w-[315px] aspect-[16/10] bg-gray-200 dark:bg-neutral-800 rounded-[1.5rem] overflow-hidden shadow-xl border border-black/5 dark:border-white/10 transform-gpu transition-colors duration-500 relative"
                            >
                                <Image
                                    src={img}
                                    alt="Mockup"
                                    fill
                                    className="object-cover"
                                    unoptimized={img.startsWith('http')}
                                    sizes="(max-width: 768px) 260px, 315px"
                                />
                            </div>
                        ))}
                    </ScrollVelocityRow>
                </ScrollVelocityContainer>
            </div>
        </section>
    );
};

export default MockupShowcase;
