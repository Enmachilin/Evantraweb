
'use client';

import React, { useEffect, useRef } from 'react';

const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let particleCount = 800;
    const particles: Particle[] = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let mode = 0; // 0: Grid, 1: Random, 2: Wave
    let lastTime = 0;
    let modeTimer = 0;

    class Particle {
      x: number;
      y: number;
      targetX: number;
      targetY: number;
      size: number;
      baseSize: number;

      constructor(w: number, h: number) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.targetX = this.x;
        this.targetY = this.y;
        this.size = 2.2;
        this.baseSize = 2.2;
      }

      update() {
        // Suavizado de movimiento
        this.x += (this.targetX - this.x) * 0.05;
        this.y += (this.targetY - this.y) * 0.05;

        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 180) {
          this.size = this.baseSize * 1.3 + (180 - dist) / 120;
        } else {
          this.size += (this.baseSize - this.size) * 0.1;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = 'rgba(121, 61, 206, 0.35)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const calculateTargets = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const margin = 0; // Permitir que las partículas lleguen hasta los bordes

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const progress = i / particles.length;

        if (mode === 0) { // Grid
          const cols = Math.floor(Math.sqrt(particles.length * (width / height)));
          const rows = Math.ceil(particles.length / cols);
          const spacingX = (width - margin * 2) / cols;
          const spacingY = (height - margin * 2) / rows;
          p.targetX = margin + (i % cols) * spacingX + spacingX / 2;
          p.targetY = margin + Math.floor(i / cols) * spacingY + spacingY / 2;
        } else if (mode === 1) { // Random
          p.targetX = margin + Math.random() * (width - margin * 2);
          p.targetY = margin + Math.random() * (height - margin * 2);
        } else if (mode === 2) { // Curva Ascendente Líquida (Wave)
          p.targetX = margin + progress * (width - margin * 2);
          const baseY = (height * 0.8) - (progress * height * 0.6);
          const wave = Math.sin(progress * 8 + Date.now() * 0.0015) * 50;
          p.targetY = Math.max(margin, Math.min(height - margin, baseY + wave));
        }
      }
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      calculateTargets();
    };

    const animate = (timestamp: number) => {
      const dt = timestamp - lastTime;
      lastTime = timestamp;
      modeTimer += dt;

      // Cambia entre los 3 modos disponibles cada 6 segundos
      if (modeTimer > 6000) {
        mode = (mode + 1) % 3;
        modeTimer = 0;
        calculateTargets();
      }

      // Actualiza objetivos si el modo es dinámico (Wave)
      if (mode === 2) calculateTargets();

      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    // Inicialización de partículas
    const initialRect = canvas.getBoundingClientRect();
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(initialRect.width, initialRect.height));
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();
    requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-0 block pointer-events-none"
      style={{ mixBlendMode: 'normal', background: 'transparent' }}
    />
  );
};

export default ParticleBackground;
