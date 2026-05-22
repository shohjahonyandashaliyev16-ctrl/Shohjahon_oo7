"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Layers, Monitor, Tv, Image, Check, HeartHandshake } from "lucide-react";
import { servicesData } from "@/data/portfolioData";
import { useApp } from "@/context/AppContext";
import { translations } from "@/data/translations";

const iconMap = {
  Sparkles: Sparkles,
  Layers: Layers,
  Monitor: Monitor,
  Tv: Tv,
  Image: Image
};

export default function Services() {
  const { t, language } = useApp();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate tilt angles (maximum 12 degrees)
    const rotateX = ((centerY - y) / centerY) * 12;
    const rotateY = ((x - centerX) / centerX) * 12;
    
    card.style.setProperty("--rotate-x", `${rotateX}deg`);
    card.style.setProperty("--rotate-y", `${rotateY}deg`);
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.setProperty("--rotate-x", "0deg");
    card.style.setProperty("--rotate-y", "0deg");
  };

  return (
    <section id="services" className="relative py-24 md:py-32 bg-dark-bg">
      {/* Background neon blur orb */}
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-neon-cyan/5 blur-[150px] pointer-events-none -z-10" />

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="mb-16 md:mb-20 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center md:justify-start gap-2 mb-3"
          >
            <HeartHandshake size={16} className="text-neon-cyan" />
            <span className="text-xs font-bold tracking-widest uppercase text-neon-cyan">
              {t("services.heading_pre")}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-extrabold font-display uppercase tracking-tight text-white"
          >
            {t("services.heading")}
          </motion.h2>
        </div>

        {/* 3D Services Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.iconName as keyof typeof iconMap] || Sparkles;
            
            // Localize title, desc and features array
            const title = t(`services.s${index + 1}_title`);
            const description = t(`services.s${index + 1}_desc`);
            
            const currentTranslations = translations[language] || translations["en"];
            const featKey = `s${index + 1}_feat` as keyof typeof currentTranslations.services;
            const features = currentTranslations.services[featKey] as string[] || service.features;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="group select-none"
                style={{
                  perspective: "1000px"
                }}
              >
                {/* 3D Tilting Inner Card Wrapper */}
                <div
                  className="glow-card h-full flex flex-col justify-between p-8 rounded-3xl border border-glass-border bg-glass-bg/40 backdrop-blur-xl transition-all duration-300 group-hover:border-neon-cyan/30"
                  style={{
                    transform: "rotateX(var(--rotate-x, 0deg)) rotateY(var(--rotate-y, 0deg))",
                    transformStyle: "preserve-3d",
                    transition: "transform 0.15s ease-out, border-color 0.3s ease"
                  }}
                >
                  <div style={{ transform: "translateZ(30px)" }} className="space-y-6">
                    {/* Icon with glow */}
                    <div className="relative inline-flex items-center justify-center p-4 rounded-2xl bg-white/5 border border-glass-border text-neon-cyan group-hover:text-white group-hover:bg-neon-cyan/20 group-hover:border-neon-cyan/30 transition-all duration-500">
                      <IconComponent size={24} />
                      <div className="absolute inset-0 bg-neon-cyan/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                    </div>

                    <h3 className="text-xl font-bold font-display uppercase tracking-wide text-white">
                      {title}
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-light">
                      {description}
                    </p>
                  </div>

                  {/* Bullet features list */}
                  <div style={{ transform: "translateZ(20px)" }} className="mt-8 pt-6 border-t border-glass-border space-y-2.5">
                    {features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2.5 text-xs text-white/70">
                        <Check size={14} className="text-neon-cyan" />
                        <span className="font-light">{feat}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
