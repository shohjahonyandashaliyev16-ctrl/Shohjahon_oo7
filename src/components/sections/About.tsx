"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Brain, Cpu, Compass, History, Terminal } from "lucide-react";
import { skillsData, timelineExperience } from "@/data/portfolioData";
import GlowCard from "@/components/ui/GlowCard";
import { useApp } from "@/context/AppContext";

export default function About() {
  const { t } = useApp();
  const [activeTab, setActiveTab] = useState<'design' | 'ai-tools' | 'motion-ui'>('design');

  const filteredSkills = skillsData.filter(skill => skill.category === activeTab);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden bg-dark-bg">
      {/* Background radial lines and ambient glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none -z-10" />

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
            <Brain size={16} className="text-neon-cyan" />
            <span className="text-xs font-bold tracking-widest uppercase text-neon-cyan">{t("about.heading_pre")}</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-extrabold font-display uppercase tracking-tight text-white"
          >
            {t("about.heading")}
          </motion.h2>
        </div>

        {/* Biography & Skills Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          {/* Column 1: Bio & Philosophy (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6 text-white/70 text-sm sm:text-base leading-relaxed font-light"
            >
              <p>
                {t("about.bio_p1")}
              </p>
              <p>
                {t("about.bio_p2")}
              </p>
            </motion.div>

            {/* Philosophy Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlowCard glowColor="rgba(var(--glow-rgb), 0.08)" className="border-neon-purple/20">
                <div className="flex gap-4">
                  <Compass className="text-neon-purple flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="text-sm font-extrabold font-display text-white uppercase tracking-wider mb-2">
                      {t("about.perspective_title")}
                    </h4>
                    <p className="text-xs text-white/50 leading-relaxed italic">
                      {t("about.perspective_text")}
                    </p>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          </div>

          {/* Column 2: Tabbed Skills (5 cols) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="rounded-2xl border border-glass-border bg-glass-bg/30 p-6 backdrop-blur-md"
            >
              <h3 className="text-base font-extrabold font-display text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                <Cpu size={16} className="text-neon-cyan" />
                {t("about.matrix_title")}
              </h3>

              {/* Skills Tab Buttons */}
              <div className="flex border-b border-glass-border mb-6">
                {(['design', 'ai-tools', 'motion-ui'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className="relative flex-1 pb-3 text-[10px] sm:text-xs font-bold tracking-wider uppercase text-white/40 hover:text-white transition-colors"
                  >
                    <span>
                      {tab === 'design' 
                        ? t("about.matrix_tabs.design") 
                        : tab === 'ai-tools' 
                        ? t("about.matrix_tabs.ai") 
                        : t("about.matrix_tabs.motion")}
                    </span>
                    {activeTab === tab && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-neon-cyan shadow-[0_0_8px_rgba(var(--glow-rgb),0.8)]"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Skills List */}
              <motion.div
                key={activeTab}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-5"
              >
                {filteredSkills.map((skill) => (
                  <motion.div key={skill.name} variants={itemVariants} className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-white/80 font-medium">{skill.name}</span>
                      <span className="text-neon-cyan font-bold font-mono">{skill.level}%</span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple shadow-[0_0_10px_rgba(var(--glow-rgb),0.4)]"
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>

        </div>

        {/* Experience Timeline Section */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-12"
          >
            <History size={16} className="text-neon-cyan" />
            <span className="text-xs font-bold tracking-widest uppercase text-neon-cyan">{t("about.chronicles_title")}</span>
          </motion.div>

          <div className="relative border-l border-glass-border pl-6 sm:pl-8 space-y-12 max-w-4xl">
            {timelineExperience.map((item, index) => {
              // Localized role and description based on item index
              const role = t(`about.timeline.role${index + 1}`);
              const description = t(`about.timeline.desc${index + 1}`);

              return (
                <motion.div
                  key={item.company}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Timeline node circle */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border border-neon-cyan bg-dark-bg flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-ping absolute" />
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <span className="text-xs font-bold text-neon-purple font-mono uppercase tracking-widest">
                        {item.year}
                      </span>
                      <h3 className="text-lg font-bold text-white font-display uppercase tracking-wide">
                        {role}
                      </h3>
                    </div>
                    <span className="self-start sm:self-center px-3 py-1 rounded border border-glass-border bg-white/5 text-[10px] font-bold text-white/60 tracking-widest uppercase">
                      {item.company}
                    </span>
                  </div>
                  
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-light">
                    {description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* AI Tools Badge Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20 border border-glass-border bg-glass-bg/15 rounded-2xl p-6 md:p-8"
        >
          <div className="flex items-center gap-2 mb-6">
            <Terminal size={16} className="text-neon-cyan" />
            <h3 className="text-sm font-extrabold font-display text-white uppercase tracking-widest">
              {t("about.stack_title")}
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {['Midjourney v6', 'Stable Diffusion XL', 'ControlNet', 'Loras', 'Magnific AI', 'Photoshop Generative Fill', 'Firefly', 'DALL-E 3', 'Runway Gen-2', 'Luma Dream Machine'].map((tool) => (
              <span 
                key={tool} 
                className="px-4 py-2 rounded-full border border-glass-border bg-white/5 text-xs text-white/70 font-medium hover:border-neon-cyan/40 hover:text-white transition-colors duration-300 cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
