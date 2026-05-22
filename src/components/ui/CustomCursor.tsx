"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<"default" | "hover" | "click" | "hidden">("default");
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const outerSpringConfig = { damping: 30, stiffness: 180, mass: 0.8 };
  const innerSpringConfig = { damping: 15, stiffness: 450, mass: 0.1 };
  
  const cursorX = useSpring(mouseX, outerSpringConfig);
  const cursorY = useSpring(mouseY, outerSpringConfig);
  
  const innerCursorX = useSpring(mouseX, innerSpringConfig);
  const innerCursorY = useSpring(mouseY, innerSpringConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isLink = target.closest("a") || 
                     target.closest("button") || 
                     target.closest('[role="button"]') ||
                     target.closest('input') ||
                     target.closest('textarea') ||
                     target.closest('[data-cursor="pointer"]');

      if (isLink) {
        setCursorType("hover");
      } else {
        setCursorType("default");
      }
    };

    const handleMouseDown = () => setCursorType("click");
    const handleMouseUp = () => setCursorType("hover");
    const handleMouseLeave = () => setCursorType("hidden");
    const handleMouseEnter = () => setCursorType("default");

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  // Don't render cursor on touch screens or mobile
  const [isMobile, setIsMobile] = useState(true);
  useEffect(() => {
    const mobileCheck = () => {
      setIsMobile(
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        ('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0)
      );
    };
    mobileCheck();
    window.addEventListener("resize", mobileCheck);
    return () => window.removeEventListener("resize", mobileCheck);
  }, []);

  if (isMobile || cursorType === "hidden") return null;

  const outerVariants = {
    default: {
      width: 32,
      height: 32,
      borderColor: "rgba(0, 240, 255, 0.4)",
      backgroundColor: "rgba(0, 240, 255, 0.02)",
    },
    hover: {
      width: 64,
      height: 64,
      borderColor: "rgba(189, 0, 255, 0.8)",
      backgroundColor: "rgba(189, 0, 255, 0.06)",
    },
    click: {
      width: 20,
      height: 20,
      borderColor: "rgba(0, 255, 135, 0.9)",
      backgroundColor: "rgba(0, 255, 135, 0.15)",
    }
  };

  return (
    <>
      {/* Outer follow circle */}
      <motion.div
        className="fixed top-0 left-0 border rounded-full pointer-events-none z-[9999] flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={cursorType}
        variants={outerVariants}
        transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-neon-cyan rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
        style={{
          x: innerCursorX,
          y: innerCursorY,
        }}
        animate={{
          scale: cursorType === "hover" ? 1.8 : cursorType === "click" ? 0.6 : 1,
          backgroundColor: cursorType === "hover" ? "#bd00ff" : cursorType === "click" ? "#00ff87" : "#00f0ff",
        }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.1 }}
      />
    </>
  );
}
