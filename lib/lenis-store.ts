
import Lenis from 'lenis';

let lenis: Lenis | null = null;
let rafId: number | null = null;

export const initLenis = () => {
    // If instance already exists, do nothing
    if (lenis) return;

    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);
};

export const destroyLenis = () => {
    if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
    }
    lenis?.destroy();
    lenis = null;
};

export const getLenis = () => lenis;
