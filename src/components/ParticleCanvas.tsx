"use client";

import { useEffect } from "react";
import { useRef, useState } from "react";

export function ParticleCanvas({
  particleCount = 30,
  colors = ["#00B4F0", "#67E8F9", "#A5F3FC", "#CFEFFF"],
  size = 2,
}: {
  particleCount?: number;
  colors?: string[];
  size?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d")!;

    // Set canvas size
    const resize = () => {
      canvas.width = canvas.parentElement!.clientWidth;
      canvas.height = canvas.parentElement!.clientHeight;
      setDimensions({
        width: canvas.width,
        height: canvas.height,
      });
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize particles
    const initParticles = () => {
      const particles: Particle[] = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * size + 1,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      setParticles(particles);
    };

    initParticles();

    // Animation loop
    let animationId: number;
    let rafId: number;
    let isRunning = true;

    const animate = () => {
      if (!isRunning) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const newParticles: Particle[] = [];

      particles.forEach((p, i) => {
        // Update position
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Connect to nearby particles
        particles.forEach((p2, j) => {
          if (i === j) return;
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color.replace(")", ")").replace("rgb", "rgba").replace("0.", "0.1").replace(" 1", " 0.1") || "rgba(0, 180, 240, 0.1)";
            ctx.stroke();
          }
        });

        newParticles.push(p);
      });

      setParticles(newParticles);
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      isRunning = false;
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [particleCount, colors, size, canvasRef]);

  return null;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}
