"use client";

import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface BeforeAfterImageProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export default function BeforeAfterImage({
  beforeImage,
  afterImage,
  beforeLabel = "Original Gen",
  afterLabel = "Final Masterpiece",
  className
}: BeforeAfterImageProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0-100
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    const { left, width } = container.getBoundingClientRect();
    const x = clientX - left;
    const percentage = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current && e.buttons !== 1) return; // only drag on click
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => {
      isDragging.current = false;
    };

    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);

    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      className={cn(
        "relative aspect-[16/10] w-full select-none overflow-hidden rounded-2xl border border-glass-border bg-dark-card shadow-2xl cursor-ew-resize",
        className
      )}
    >
      {/* After Image (Full background) */}
      <img
        src={afterImage}
        alt="After retouching"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute right-4 bottom-4 z-20 rounded bg-dark-bg/70 px-3 py-1.5 text-[10px] font-semibold tracking-wider uppercase text-neon-cyan backdrop-blur-sm border border-neon-cyan/20">
        {afterLabel}
      </div>

      {/* Before Image (Clipped overlay) */}
      <div
        className="absolute inset-0 z-10 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt="Before retouching"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute left-4 bottom-4 z-20 rounded bg-dark-bg/70 px-3 py-1.5 text-[10px] font-semibold tracking-wider uppercase text-neon-purple backdrop-blur-sm border border-neon-purple/20 whitespace-nowrap">
          {beforeLabel}
        </div>
      </div>

      {/* Slider Divider Bar */}
      <div
        className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-white/80 shadow-[0_0_12px_rgba(0,240,255,0.8)]"
        style={{ left: `${sliderPosition}%` }}
      />

      {/* Interactive Slider Handle */}
      <div
        onMouseDown={(e) => {
          e.preventDefault();
          isDragging.current = true;
        }}
        onTouchStart={() => {
          isDragging.current = true;
        }}
        className="absolute top-1/2 z-30 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-dark-bg/95 text-white shadow-[0_0_15px_rgba(0,0,0,0.5)] backdrop-blur-md flex items-center justify-center cursor-grab active:cursor-grabbing transition-transform hover:scale-110 touch-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-neon-cyan animate-pulse"
        >
          <path d="m9 18-6-6 6-6" />
          <path d="m15 6 6 6-6 6" />
        </svg>
      </div>
    </div>
  );
}
