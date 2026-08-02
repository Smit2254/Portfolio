import React, { useEffect, useRef } from 'react';
import { ThemeMode } from '../types';

interface BackgroundCanvasProps {
  theme: ThemeMode;
}

export const BackgroundCanvas: React.FC<BackgroundCanvasProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes
    const particleCount = Math.min(Math.floor(width / 25), 45);
    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      alpha: number;
      alphaSpeed: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.8 + 0.8,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
        alphaSpeed: (Math.random() - 0.5) * 0.005,
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Determine palette by theme
      let primaryColor = '59, 130, 246'; // blue
      let secondaryColor = '139, 92, 246'; // purple
      if (theme === 'light') {
        primaryColor = '99, 102, 241';
        secondaryColor = '236, 72, 153';
      } else if (theme === 'midnight') {
        primaryColor = '14, 165, 233';
        secondaryColor = '168, 85, 247';
      } else if (theme === 'luxe') {
        primaryColor = '234, 179, 8';
        secondaryColor = '249, 115, 22';
      }

      // Render soft glowing gradient background orbs
      const grad1 = ctx.createRadialGradient(
        mouseX * 0.15 + width * 0.2,
        mouseY * 0.15 + height * 0.2,
        10,
        width * 0.3,
        height * 0.3,
        Math.max(width, height) * 0.6
      );
      grad1.addColorStop(0, `rgba(${primaryColor}, ${theme === 'light' ? 0.06 : 0.12})`);
      grad1.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(
        width - mouseX * 0.1,
        height - mouseY * 0.1,
        20,
        width * 0.8,
        height * 0.7,
        Math.max(width, height) * 0.5
      );
      grad2.addColorStop(0, `rgba(${secondaryColor}, ${theme === 'light' ? 0.05 : 0.1})`);
      grad2.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Draw particle mesh
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.alphaSpeed;

        if (p.alpha <= 0.1 || p.alpha >= 0.6) p.alphaSpeed = -p.alphaSpeed;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${primaryColor}, ${p.alpha * (theme === 'light' ? 0.6 : 0.8)})`;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const lineAlpha = (1 - dist / 110) * 0.12 * (theme === 'light' ? 0.5 : 0.8);
            ctx.strokeStyle = `rgba(${primaryColor}, ${lineAlpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
    />
  );
};
