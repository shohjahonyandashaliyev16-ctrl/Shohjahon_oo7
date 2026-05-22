"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import Magnetic from "@/components/ui/MagneticButton";
import { useApp } from "@/context/AppContext";

export default function Hero() {
  const { t } = useApp();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] // Custom premium ease-out curve
      }
    }
  };

  const backgroundVariants: Variants = {
    animate: {
      scale: [1, 1.1, 0.95, 1],
      x: [0, 40, -30, 0],
      y: [0, -30, 40, 0],
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-bg pt-24"
    >
      {/* Cinematic Ambient Glow Nodes */}
      <motion.div
        variants={backgroundVariants}
        animate="animate"
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-neon-cyan/10 blur-[100px] md:blur-[180px] pointer-events-none -z-10"
      />
      <motion.div
        animate={{
          scale: [1, 0.9, 1.1, 1],
          x: [0, -50, 30, 0],
          y: [0, 50, -40, 0],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-neon-purple/10 blur-[100px] md:blur-[180px] pointer-events-none -z-10"
      />

      {/* Grid lines overlay */}
      <div className="absolute inset-0 w-full h-full bg-grid-dots pointer-events-none -z-10" />

      {/* Inner Hero Content */}
      <div className="container mx-auto px-6 max-w-6xl text-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center"
        >
          {/* Availability Tag */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-glass-border bg-white/5 backdrop-blur-md mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-white/80">
              {t("hero.availability")}
            </span>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-xs sm:text-sm font-extrabold tracking-[0.25em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-purple mb-4"
          >
            {t("hero.subtitle")}
          </motion.p>

          {/* Large Display Typography Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black font-display tracking-tight text-white mb-6 uppercase leading-none select-none"
          >
            CHUST<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-white/30">
              .UZ
            </span>
          </motion.h1>

          {/* Tagline/Intro */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base md:text-lg text-white/50 max-w-xl leading-relaxed font-light mb-10"
          >
            {t("hero.tagline")}
          </motion.p>

          {/* CTA Group */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-5"
          >
            {/* View Work (Cyan neon button) */}
            <Magnetic range={35} strength={0.25}>
              <button
                onClick={() => handleScrollTo("portfolio")}
                className="group relative flex items-center gap-2 rounded-full bg-neon-cyan hover:bg-white text-dark-bg px-8 py-4 text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-[0_0_30px_rgba(var(--glow-rgb),0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
              >
                <span>{t("hero.explore_work")}</span>
                <Sparkles size={14} className="group-hover:rotate-12 transition-transform duration-300" />
              </button>
            </Magnetic>

            {/* Let's Talk (Outline button) */}
            <Magnetic range={35} strength={0.25}>
              <button
                onClick={() => handleScrollTo("contact")}
                className="rounded-full border border-glass-border hover:border-white/30 bg-white/5 hover:bg-white/10 px-8 py-4 text-xs font-bold tracking-widest uppercase text-white transition-all duration-300"
              >
                {t("hero.collaborate")}
              </button>
            </Magnetic>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Scroll Down Prompt */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: "reverse" }}
        onClick={() => handleScrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
      >
        <span className="text-[10px] font-bold tracking-widest uppercase">{t("hero.scroll")}</span>
        <ArrowDown size={14} />
      </motion.div>
    </section>
  );
}
