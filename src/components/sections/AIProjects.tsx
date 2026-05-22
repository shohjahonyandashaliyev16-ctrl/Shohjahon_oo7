"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Terminal, Copy, Check, Sliders, Cpu } from "lucide-react";
import BeforeAfterImage from "@/components/ui/BeforeAfterImage";
import { useApp } from "@/context/AppContext";

interface AIProjectItem {
  id: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  prompt: string;
  params: {
    model: string;
    aspectRatio: string;
    cfgScale?: string;
    stylize?: string;
    seed: string;
  };
  tools: string[];
}

const aiProjectsList: AIProjectItem[] = [
  {
    id: "ai-1",
    title: "NEON PANTHEON: ZEUS SYNTHETIC",
    description: "Fusing classical marble sculpture assets with glowing digital fiber-optics. Post-processed to integrate precise light bounces and chromatic aberration.",
    beforeImage: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1000&auto=format&fit=crop&q=80",
    afterImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80",
    prompt: "/imagine prompt: a colossal marble statue of Zeus integrated with glowing neon fiber-optics and mechanical copper wiring, dark brutalist temple background, cinematic lighting, dramatic shadows, octane render, photorealistic, 8k resolution, raw style --ar 16:9 --style raw --v 6.0",
    params: {
      model: "Midjourney v6.0",
      aspectRatio: "16:9",
      stylize: "250",
      seed: "88294729104"
    },
    tools: ["Midjourney v6", "Stable Diffusion Inpainting", "Photoshop CC"]
  },
  {
    id: "ai-2",
    title: "PROJECT RONIN: CYBER SAMURAI",
    description: "Achieving high-fidelity carbon-fiber textures and rain-spattered reflective visors directly from raw diffusion seeds, upscaled via specialized neural models.",
    beforeImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1000&auto=format&fit=crop&q=80",
    afterImage: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1000&auto=format&fit=crop&q=80",
    prompt: "/imagine prompt: hyper-detailed close up of a modern samurai warrior wearing a glossy black carbon-fiber helmet, neon magenta visor reflecting Tokyo streetlights, volumetric steam, rain droplets, shot on 35mm anamorphic lens, depth of field, photorealistic, Unreal Engine 5 --ar 16:9 --style raw --v 6.0",
    params: {
      model: "Midjourney v6.0",
      aspectRatio: "16:9",
      stylize: "180",
      seed: "33894029472"
    },
    tools: ["Midjourney v6", "Magnific AI", "Photoshop CC"]
  },
  {
    id: "ai-3",
    title: "LIQUID CHROME CHROMATICITY",
    description: "An exploration of fluid refraction and iridescent lighting, rendering liquid metal textures that bend neon highlights organically.",
    beforeImage: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1000&auto=format&fit=crop&q=80",
    afterImage: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=1000&auto=format&fit=crop&q=80",
    prompt: "abstract 3d rendering of morphing chrome liquid, iridescent neon reflections, cinema 4d render, octane shader, dark futuristic background, raytraced glass --ar 16:10 --v 6.0",
    params: {
      model: "Stable Diffusion XL (Custom Model)",
      aspectRatio: "16:10",
      cfgScale: "8.0",
      seed: "4059284729"
    },
    tools: ["Stable Diffusion XL", "ControlNet (Depth)", "Lightroom CC"]
  }
];

export default function AIProjects() {
  const { t, language } = useApp();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPrompt = (promptText: string, id: string) => {
    navigator.clipboard.writeText(promptText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const localLabels = {
    raw: { uz: "Neyrotarmoq xomaki varianti", en: "Raw AI Render", ru: "Исходный рендер ИИ" },
    final: { uz: "Yakuniy ishlov berilgan", en: "Final Retouch", ru: "Финальная ретушь" },
    compare: {
      uz: "Rasm va yakuniy dizaynni solishtirish uchun tutqichni torting",
      en: "Drag the slider to compare raw generation with completed composition",
      ru: "Перетаскивайте ползунок для сравнения исходной генерации и композиции"
    },
    console: { uz: "Prompt dvigateli konsoli", en: "Prompt Engine Console", ru: "Консоль генерации промптов" },
    copy: { uz: "Promptdan nusxa olish", en: "Copy Prompt", ru: "Копировать промпт" },
    copied: { uz: "Nusxalandi!", en: "Copied!", ru: "Скопировано!" },
    matrix: { uz: "Generatsiya matritsasi", en: "Generation Matrix", ru: "Матрица генерации" },
    pipeline: { uz: "Ishlov berish zanjiri", en: "Refining Pipeline", ru: "Цепочка постобработки" }
  };

  return (
    <section id="ai-projects" className="relative py-24 md:py-32 bg-dark-bg overflow-hidden transition-colors duration-500">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-neon-cyan/5 blur-[150px] pointer-events-none -z-10" />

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
            <Sparkles size={16} className="text-neon-purple animate-pulse" />
            <span className="text-xs font-bold tracking-widest uppercase text-neon-purple">
              {t("ai_art.heading_pre")}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-extrabold font-display uppercase tracking-tight text-white"
          >
            {t("ai_art.heading")}
          </motion.h2>
        </div>

        {/* AI Projects List */}
        <div className="space-y-24 md:space-y-32">
          {aiProjectsList.map((project, index) => (
            <div
              key={project.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center`}
            >
              {/* Left Side: Before/After slider (6 columns) */}
              <div className={`lg:col-span-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <BeforeAfterImage
                    beforeImage={project.beforeImage}
                    afterImage={project.afterImage}
                    beforeLabel={localLabels.raw[language] || localLabels.raw.en}
                    afterLabel={localLabels.final[language] || localLabels.final.en}
                  />
                  <p className="mt-3 text-[10px] text-center text-white/30 font-mono uppercase tracking-wider">
                    {localLabels.compare[language] || localLabels.compare.en}
                  </p>
                </motion.div>
              </div>

              {/* Right Side: Metadata / Prompts (6 columns) */}
              <div className={`lg:col-span-6 ${index % 2 === 1 ? "lg:order-1" : ""} space-y-6`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="space-y-4"
                >
                  <h3 className="text-2xl font-extrabold font-display uppercase tracking-wider text-white">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed font-light">
                    {project.description}
                  </p>
                </motion.div>

                {/* Prompt Console Block */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="border border-glass-border bg-glass-bg/40 rounded-2xl p-5 relative overflow-hidden backdrop-blur-md"
                >
                  <div className="flex items-center justify-between border-b border-glass-border pb-3 mb-4">
                    <div className="flex items-center gap-2 text-white/40">
                      <Terminal size={14} className="text-neon-cyan" />
                      <span className="text-[10px] font-bold font-mono tracking-widest uppercase">
                        {localLabels.console[language] || localLabels.console.en}
                      </span>
                    </div>

                    <button
                      onClick={() => handleCopyPrompt(project.prompt, project.id)}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-glass-border text-[9px] font-bold text-white/60 hover:text-white transition-colors duration-300"
                    >
                      {copiedId === project.id ? (
                        <>
                          <Check size={10} className="text-neon-green" />
                          <span className="text-neon-green">
                            {localLabels.copied[language] || localLabels.copied.en}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy size={10} />
                          <span>
                            {localLabels.copy[language] || localLabels.copy.en}
                          </span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] font-mono text-white/90 leading-relaxed bg-dark-bg/60 p-3 rounded border border-white/5 break-all select-all">
                    {project.prompt}
                  </p>
                </motion.div>

                {/* Parameter Badge matrix & tools */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="grid grid-cols-2 gap-4"
                >
                  {/* Parameter Stats */}
                  <div className="border border-glass-border bg-glass-bg/25 rounded-xl p-4 flex gap-3 items-center">
                    <Sliders size={16} className="text-neon-cyan flex-shrink-0" />
                    <div>
                      <span className="text-[9px] font-bold text-white/30 block uppercase tracking-widest">
                        {localLabels.matrix[language] || localLabels.matrix.en}
                      </span>
                      <div className="text-[10px] text-white/70 font-mono leading-tight mt-1 space-y-0.5">
                        <p>Model: {project.params.model}</p>
                        <p>AR: {project.params.aspectRatio}</p>
                        {project.params.stylize && <p>Stylize: {project.params.stylize}</p>}
                        {project.params.cfgScale && <p>CFG: {project.params.cfgScale}</p>}
                        <p>Seed: {project.params.seed}</p>
                      </div>
                    </div>
                  </div>

                  {/* Creative Tools */}
                  <div className="border border-glass-border bg-glass-bg/25 rounded-xl p-4 flex gap-3 items-center">
                    <Cpu size={16} className="text-neon-purple flex-shrink-0" />
                    <div>
                      <span className="text-[9px] font-bold text-white/30 block uppercase tracking-widest">
                        {localLabels.pipeline[language] || localLabels.pipeline.en}
                      </span>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {project.tools.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[8px] font-bold text-white/60 uppercase tracking-wide"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
