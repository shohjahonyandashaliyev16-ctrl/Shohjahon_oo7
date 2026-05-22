"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, MessageSquare } from "lucide-react";
import { clientTestimonials } from "@/data/portfolioData";
import GlowCard from "@/components/ui/GlowCard";
import { useApp } from "@/context/AppContext";

export default function Testimonials() {
  const { t } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % clientTestimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + clientTestimonials.length) % clientTestimonials.length);
  };

  const activeTestimonial = clientTestimonials[currentIndex];

  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-dark-bg overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none -z-10" />

      <div className="container mx-auto px-6 max-w-4xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <MessageSquare size={16} className="text-neon-cyan" />
            <span className="text-xs font-bold tracking-widest uppercase text-neon-cyan">
              {t("testimonials.heading_pre")}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-extrabold font-display uppercase tracking-tight text-white"
          >
            {t("testimonials.heading")}
          </motion.h2>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[380px] sm:min-h-[320px] flex flex-col justify-between">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <GlowCard glowColor="rgba(var(--glow-rgb), 0.08)" className="border-neon-cyan/10 p-8 sm:p-12">
                {/* Quote watermark */}
                <Quote size={56} className="absolute top-6 right-8 text-white/5 opacity-[0.08] pointer-events-none" />

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  {/* Client Avatar */}
                  <img
                    src={activeTestimonial.avatarUrl}
                    alt={activeTestimonial.name}
                    className="w-16 h-16 rounded-full border border-glass-border object-cover shadow-[0_0_15px_rgba(0,0,0,0.3)]"
                    loading="lazy"
                  />

                  {/* Testimonial Core Content */}
                  <div className="flex-1 space-y-4 text-center sm:text-left">
                    <p className="text-sm sm:text-base leading-relaxed text-white/80 font-light italic">
                      &ldquo;{t(`testimonials.t${currentIndex + 1}_text`)}&rdquo;
                    </p>

                    <div>
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                        {activeTestimonial.name}
                      </h4>
                      <p className="text-[10px] font-bold text-neon-purple uppercase tracking-widest mt-0.5">
                        {activeTestimonial.role} — <span className="text-white/40 font-normal">{activeTestimonial.company}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          </AnimatePresence>

          {/* Slider Interface Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Pagination Indicators */}
            <div className="flex gap-2">
              {clientTestimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    currentIndex === idx ? "w-6 bg-neon-cyan shadow-[0_0_8px_rgba(var(--glow-rgb),0.8)]" : "w-1.5 bg-white/10"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="flex items-center justify-center h-10 w-10 rounded-full border border-glass-border bg-white/5 text-white/60 hover:text-white hover:border-white/20 transition-all"
                aria-label="Previous testimonial"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                onClick={handleNext}
                className="flex items-center justify-center h-10 w-10 rounded-full border border-glass-border bg-white/5 text-white/60 hover:text-white hover:border-white/20 transition-all"
                aria-label="Next testimonial"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
