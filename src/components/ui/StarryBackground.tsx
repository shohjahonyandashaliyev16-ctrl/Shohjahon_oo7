"use client";

import React, { useEffect, useRef } from "react";
import { useApp } from "@/context/AppContext";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  size: number;
  alpha: number;
  pulseSpeed: number;
  colorType: "primary" | "secondary";
}

export default function StarryBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { mood } = useApp();
  
  // Track mouse position and speed
  const mouseRef = useRef({
    x: -1000,
    y: -1000,
    prevX: -1000,
    prevY: -1000,
    vx: 0,
    vy: 0,
    active: false
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Parallax tracking variables
    let offsetX = 0;
    let offsetY = 0;
    let targetOffsetX = 0;
    let targetOffsetY = 0;

    // Dynamic color configurations based on mood
    const getColors = () => {
      switch (mood) {
        case "crimson":
          return {
            primary: "255, 0, 60",   // Crimson Red
            secondary: "255, 106, 0" // Orange/Amber
          };
        case "glass":
          return {
            primary: "255, 255, 255", // Silver White
            secondary: "142, 142, 159" // Slate Gray
          };
        case "cyber":
        default:
          return {
            primary: "0, 240, 255",  // Neon Cyan
            secondary: "189, 0, 255" // Neon Purple
          };
      }
    };

    const colors = getColors();

    const particles: Particle[] = [];
    const particleCount = Math.min(120, Math.floor((width * height) / 12000)); // Density based on screen area

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 0.2 + 0.05;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        baseVx: Math.cos(angle) * speed,
        baseVy: Math.sin(angle) * speed,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        colorType: Math.random() > 0.4 ? "primary" : "secondary"
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const mouse = mouseRef.current;
      mouse.active = true;

      // Calculate target 3D parallax offset based on cursor position relative to screen center
      targetOffsetX = (e.clientX - window.innerWidth / 2) * 0.06;
      targetOffsetY = (e.clientY - window.innerHeight / 2) * 0.06;

      if (mouse.prevX === -1000) {
        mouse.prevX = e.clientX;
        mouse.prevY = e.clientY;
      } else {
        mouse.prevX = mouse.x;
        mouse.prevY = mouse.y;
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      
      // Calculate mouse velocity
      mouse.vx = mouse.x - mouse.prevX;
      mouse.vy = mouse.y - mouse.prevY;
    };

    const handleMouseLeave = () => {
      const mouse = mouseRef.current;
      mouse.active = false;
      mouse.vx = 0;
      mouse.vy = 0;
      mouse.x = -1000;
      mouse.y = -1000;
      mouse.prevX = -1000;
      mouse.prevY = -1000;
      targetOffsetX = 0;
      targetOffsetY = 0;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      
      // Decay mouse velocity slowly for a smooth inertia lag
      mouse.vx *= 0.94;
      mouse.vy *= 0.94;

      // Interpolate parallax shift offset
      offsetX += (targetOffsetX - offsetX) * 0.05;
      offsetY += (targetOffsetY - offsetY) * 0.05;

      particles.forEach((p) => {
        // 1. Natural slow pulsation (twinkle)
        p.alpha += p.pulseSpeed;
        if (p.alpha > 0.85 || p.alpha < 0.15) {
          p.pulseSpeed = -p.pulseSpeed;
        }

        // 2. Physics & Interactions
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const activeRadius = 250;

          if (dist < activeRadius) {
            const ndx = dx / dist;
            const ndy = dy / dist;
            const force = (activeRadius - dist) / activeRadius;

            // Pull stars gently toward the cursor (gravitational pull)
            p.vx += ndx * force * 0.04;
            p.vy += ndy * force * 0.04;

            // Push/pull particles along with cursor velocity
            p.vx += mouse.vx * force * 0.06;
            p.vy += mouse.vy * force * 0.06;
          }

          // Global velocity drift: ALL particles sway in the direction of the cursor speed
          p.vx += mouse.vx * 0.004;
          p.vy += mouse.vy * 0.004;
        }

        // Apply friction to return particles to their slow base drift
        p.vx = p.vx * 0.94 + p.baseVx * 0.06;
        p.vy = p.vy * 0.94 + p.baseVy * 0.06;

        // Move particle coordinate
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around boundaries
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        // Apply 3D parallax displacement based on size
        const pFactor = p.size * 0.45;
        let drawX = p.x + offsetX * pFactor;
        let drawY = p.y + offsetY * pFactor;

        // Wrap drawing coordinate so stars don't clip at edges
        if (drawX < -20) drawX = width + 20;
        else if (drawX > width + 20) drawX = -20;
        
        if (drawY < -20) drawY = height + 20;
        else if (drawY > height + 20) drawY = -20;

        // 3. Render Star
        const rgb = p.colorType === "primary" ? colors.primary : colors.secondary;
        ctx.beginPath();
        ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${Math.max(0.1, Math.min(1, p.alpha))})`;
        
        // Add a subtle bloom glow to slightly larger stars
        if (p.size > 1.25) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = `rgba(${rgb}, ${p.alpha})`;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fill();
      });

      // Reset shadow blur
      ctx.shadowBlur = 0;

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, [mood]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none -z-20 w-full h-full"
    />
  );
}
