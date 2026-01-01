'use client';

import React from 'react';
import Hero from '@/components/Hero';
import FeaturedProjects from '@/components/FeaturedProjects';
import Services from '@/components/Services';
import MockupShowcase from '@/components/MockupShowcase';
import Blog from '@/components/Blog';

export default function Home() {
    return (
        <>
            <Hero />
            <FeaturedProjects />
            <Services />
            <MockupShowcase />
            <Blog />
        </>
    );
}
