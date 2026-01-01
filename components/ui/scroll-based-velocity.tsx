'use client';

import React, { useRef, useLayoutEffect, useState } from "react";
import {
    motion,
    useMotionValue,
    useAnimationFrame,
    useInView,
    useTransform
} from "framer-motion";
import { cn } from "../../lib/utils";

export const wrap = (min: number, max: number, v: number) => {
    const rangeSize = max - min;
    return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

interface ScrollVelocityRowProps {
    children: React.ReactNode;
    baseVelocity: number;
    className?: string;
    direction?: number;
}

export function ScrollVelocityRow({
    children,
    baseVelocity = 100,
    className,
    direction = 1,
}: ScrollVelocityRowProps) {
    const baseX = useMotionValue(0);
    const [repeats, setRepeats] = useState(1);
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const calculateRepeats = () => {
            if (containerRef.current && textRef.current) {
                const containerWidth = containerRef.current.offsetWidth;
                const textWidth = textRef.current.offsetWidth;
                if (textWidth > 0) {
                    const newRepeats = Math.ceil(containerWidth / textWidth) + 2;
                    setRepeats(newRepeats);
                }
            }
        };

        calculateRepeats();
        window.addEventListener("resize", calculateRepeats);
        return () => window.removeEventListener("resize", calculateRepeats);
    }, [children]);

    const isInView = useInView(containerRef);
    const x = useTransform(baseX, (v) => `${wrap(-100 / repeats, 0, v)}%`);

    useAnimationFrame((t, delta) => {
        if (!isInView) return;

        // Constant velocity calculation, independent of scroll speed
        let moveBy = direction * baseVelocity * (delta / 1000);
        baseX.set(baseX.get() + moveBy);
    });

    return (
        <div
            className={cn("w-full overflow-hidden whitespace-nowrap", className)}
            ref={containerRef}
        >
            <motion.div className="flex" style={{ x, willChange: "transform" }}>
                {Array.from({ length: repeats }).map((_, i) => (
                    <div key={i} ref={i === 0 ? textRef : null} className="flex">
                        {children}
                    </div>
                ))}
            </motion.div>
        </div>
    );
}

interface ScrollVelocityContainerProps {
    children: React.ReactNode;
    className?: string;
}

export function ScrollVelocityContainer({
    children,
    className,
}: ScrollVelocityContainerProps) {
    return (
        <div className={cn("w-full relative", className)}>
            {children}
        </div>
    );
}
