"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: string; // radial overlay color
}

export default function GlowCard({
  children,
  className,
  glowColor = "rgba(0, 240, 255, 0.06)",
  ...props
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "glow-card group relative overflow-hidden rounded-2xl border border-glass-border bg-glass-bg p-6 backdrop-blur-xl transition-all duration-500 hover:border-neon-cyan/20",
        className
      )}
      {...props}
    >
      {/* Custom secondary glow spotlight */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(500px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), ${glowColor}, transparent 50%)`,
          zIndex: 1,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
