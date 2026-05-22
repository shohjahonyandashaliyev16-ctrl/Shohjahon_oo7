"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Briefcase, Calendar, Wrench, Sparkles, FolderOpen, ArrowRight, Upload, Loader2, Plus } from "lucide-react";
import { portfolioProjects } from "@/data/portfolioData";
import { Project } from "@/types/portfolio";
import BeforeAfterImage from "@/components/ui/BeforeAfterImage";
import { portfolioService } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

const categories = [
  { id: "all" },
  { id: "ai-art" },
  { id: "branding" },
  { id: "posters" },
  { id: "mockups" },
  { id: "social" },
  { id: "thumbnails" }
];

export default function PortfolioShowcase() {
  const router = useRouter();
  const { t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [uploadingMap, setUploadingMap] = useState<Record<string, boolean>>({});
  const [addingProject, setAddingProject] = useState(false);

  const handleQuickAddProject = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAddingProject(true);
    try {
      const publicUrl = await portfolioService.uploadFile(file);
      
      const targetCategory = selectedCategory === "all" ? "posters" : selectedCategory;
      const categoryLabel = portfolioService.getCategoryLabel(targetCategory);
      
      const newProject = await portfolioService.createProject({
        title: `Yangi Poster #${projects.length + 1}`,
        category: targetCategory as any,
        categoryLabel: categoryLabel,
        description: "Yangi qo'shilgan poster tavsifi. Tahrirlash uchun bosing.",
        longDescription: "Yangi yuklangan posterning batafsil tavsifi.",
        client: "Shaxsiy Loyiha",
        year: new Date().getFullYear().toString(),
        tools: ["Midjourney", "Photoshop"],
        imageUrl: publicUrl,
        published: true,
        workflow: ["AI generatsiyasi", "Photoshop retush va rang berish"],
        images: []
      });

      setProjects((prev) => [newProject, ...prev]);
    } catch (err) {
      console.error("Failed to add project:", err);
      alert(t("portfolio.upload_error"));
    } finally {
      setAddingProject(false);
    }
  };

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await portfolioService.getProjects({ onlyPublished: true });
        setProjects(data);
      } catch (err) {
        console.error("Failed to fetch projects", err);
        setProjects(portfolioProjects);
      }
    };
    fetchProjects();
  }, []);

  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeProject]);

  const getCategoryLabelKey = (catId: string) => {
    switch (catId) {
      case "all": return "portfolio.filter_all";
      case "ai-art": return "portfolio.filter_ai";
      case "branding": return "portfolio.filter_branding";
      case "posters": return "portfolio.filter_posters";
      case "mockups": return "portfolio.filter_mockups";
      case "social": return "portfolio.filter_social";
      case "thumbnails": return "portfolio.filter_thumbnails";
      default: return "";
    }
  };

  const isVideoUrl = (url?: string) => {
    if (!url) return false;
    return url.toLowerCase().endsWith(".mp4") || url.toLowerCase().endsWith(".webm") || url.startsWith("data:video/");
  };

  const handleQuickUpload = async (e: React.ChangeEvent<HTMLInputElement>, projectId: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingMap((prev) => ({ ...prev, [projectId]: true }));
    try {
      const publicUrl = await portfolioService.uploadFile(file);
      const updated = await portfolioService.updateProject(projectId, { imageUrl: publicUrl });
      
      // Update local projects state
      setProjects((prev) => prev.map((p) => (p.id === projectId ? updated : p)));
      
      // Sync modal view if open
      if (activeProject && activeProject.id === projectId) {
        setActiveProject(updated);
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert(t("portfolio.upload_error"));
    } finally {
      setUploadingMap((prev) => ({ ...prev, [projectId]: false }));
    }
  };

  const filteredProjects = selectedCategory === "all"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="relative py-24 md:py-32 bg-dark-bg transition-colors duration-500">
      {/* Background dots decoration */}
      <div className="absolute inset-0 w-full h-full bg-grid-dots opacity-60 pointer-events-none -z-10" />

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FolderOpen size={16} className="text-neon-cyan" />
              <span className="text-xs font-bold tracking-widest uppercase text-neon-cyan">
                {t("portfolio.heading_pre")}
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold font-display uppercase tracking-tight text-white animate-pulse-subtle">
              {t("portfolio.heading")}
            </h2>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap gap-2 max-w-xl md:justify-end">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                  selectedCategory === cat.id ? "text-dark-bg z-10" : "text-white/60 hover:text-white border border-glass-border bg-white/5"
                }`}
              >
                <span>{t(getCategoryLabelKey(cat.id)) || cat.id}</span>
                {selectedCategory === cat.id && (
                  <motion.div
                    layoutId="activeFilterIndicator"
                    className="absolute inset-0 rounded-full bg-neon-cyan -z-10 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                onClick={() => setActiveProject(project)}
                className={`group relative overflow-hidden rounded-2xl border border-glass-border bg-dark-card cursor-pointer ${
                  index % 3 === 1 ? "md:h-[450px]" : "md:h-[380px]"
                } h-[320px]`}
              >
                {/* Media Container */}
                <div className="absolute inset-0 w-full h-full">
                  {isVideoUrl(project.imageUrl) ? (
                    <video
                      src={project.imageUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                  {/* Subtle dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                </div>

                {/* Direct Desktop Upload Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <label
                    className="flex items-center justify-center w-8 h-8 rounded-xl bg-dark-bg/85 hover:bg-neon-cyan hover:text-dark-bg border border-glass-border hover:border-transparent backdrop-blur-md text-white/80 hover:scale-110 transition-all duration-300 cursor-pointer shadow-lg"
                    onClick={(e) => e.stopPropagation()} // Prevent opening details modal
                    title={t("portfolio.upload_btn")}
                  >
                    {uploadingMap[project.id] ? (
                      <Loader2 size={14} className="animate-spin text-neon-cyan" />
                    ) : (
                      <Plus size={14} />
                    )}
                    <input
                      type="file"
                      accept="image/*,video/*"
                      className="hidden"
                      disabled={uploadingMap[project.id]}
                      onChange={(e) => handleQuickUpload(e, project.id)}
                    />
                  </label>
                </div>

                {/* Card Details Hover Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
                  <span className="text-[10px] font-bold text-neon-cyan tracking-widest uppercase mb-1">
                    {project.categoryLabel}
                  </span>
                  <h3 className="text-xl font-bold font-display uppercase tracking-wide text-white group-hover:text-neon-cyan transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 overflow-hidden transition-all duration-500 ease-out mt-3">
                    <p className="text-xs text-white/50 leading-relaxed font-light mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-white uppercase tracking-wider">
                      <span>{t("portfolio.view_project")}</span>
                      <ArrowRight size={12} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                    </div>
                  </div>
                </div>

                {/* Top Corner Ribbon (AI indicator) */}
                {project.category === "ai-art" && (
                  <div className="absolute top-4 right-4 z-20 flex items-center justify-center p-2 rounded-full bg-dark-bg/75 border border-neon-purple/30 backdrop-blur-sm">
                    <Sparkles size={14} className="text-neon-purple" />
                  </div>
                )}
              </motion.div>
            ))}

            {/* "Add New Project" Card */}
            <motion.div
              key="add-new-project-card"
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`group relative overflow-hidden rounded-2xl border-2 border-dashed border-glass-border hover:border-neon-cyan bg-dark-card/20 hover:bg-dark-card/40 cursor-pointer h-[320px] ${
                filteredProjects.length % 3 === 1 ? "md:h-[450px]" : "md:h-[380px]"
              } flex flex-col items-center justify-center p-6 text-center transition-all duration-300 shadow-[0_0_15px_rgba(0,240,255,0.01)] hover:shadow-[0_0_25px_rgba(0,240,255,0.08)]`}
            >
              <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer gap-4">
                <div className="w-16 h-16 rounded-2xl border border-glass-border bg-white/5 flex items-center justify-center text-white/50 group-hover:text-neon-cyan group-hover:border-neon-cyan/50 group-hover:scale-110 transition-all duration-300 shadow-md">
                  {addingProject ? (
                    <Loader2 className="w-8 h-8 animate-spin text-neon-cyan" />
                  ) : (
                    <Plus className="w-8 h-8" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold font-display uppercase tracking-wider text-white group-hover:text-neon-cyan transition-colors duration-300">
                    {t("portfolio.add_new_poster")}
                  </h3>
                  <p className="text-xs text-white/40 mt-2 max-w-[200px] mx-auto font-light leading-relaxed">
                    {t("portfolio.click_to_upload")}
                  </p>
                </div>
                <input
                  type="file"
                  accept="image/*,video/*"
                  className="hidden"
                  disabled={addingProject}
                  onChange={handleQuickAddProject}
                />
              </label>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Details Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-dark-bg/95 backdrop-blur-2xl flex justify-center py-10 px-4 sm:px-6"
          >
            {/* Modal Body Container */}
            <motion.div
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-4xl rounded-3xl border border-glass-border bg-dark-card/65 p-6 sm:p-10 backdrop-blur-xl shadow-2xl overflow-hidden self-start mt-6"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-6 right-6 z-40 p-2.5 rounded-full border border-glass-border bg-white/5 text-white/70 hover:text-white hover:border-white/20 transition-all"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              {/* Grid content split: Image/Slider & Metadata */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6">
                
                {/* Left Side: Before/After Slider or Standard Image/Video (7 cols) */}
                <div className="lg:col-span-7 space-y-4">
                  {activeProject.beforeImageUrl ? (
                    <div className="space-y-2 relative group/modal-media overflow-hidden rounded-2xl border border-glass-border">
                      <BeforeAfterImage
                        beforeImage={activeProject.beforeImageUrl}
                        afterImage={activeProject.imageUrl}
                      />
                      
                      {/* Floating overlay with a frame containing + to upload/replace */}
                      <label className="absolute inset-0 bg-black/40 opacity-0 group-hover/modal-media:opacity-100 flex items-center justify-center cursor-pointer transition-opacity duration-300">
                        <div className="w-14 h-14 rounded-2xl bg-dark-bg/80 border border-glass-border hover:border-neon-cyan/50 hover:bg-dark-bg text-white hover:text-neon-cyan flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg backdrop-blur-md">
                          {uploadingMap[activeProject.id] ? (
                            <Loader2 size={24} className="animate-spin text-neon-cyan" />
                          ) : (
                            <Plus size={24} />
                          )}
                        </div>
                        <input
                          type="file"
                          accept="image/*,video/*"
                          className="hidden"
                          disabled={uploadingMap[activeProject.id]}
                          onChange={(e) => handleQuickUpload(e, activeProject.id)}
                        />
                      </label>
                      <p className="text-[10px] text-white/30 text-center font-mono uppercase tracking-wider absolute bottom-2 left-0 right-0 pointer-events-none">
                        {t("portfolio.compare_note")}
                      </p>
                    </div>
                  ) : (
                    <div className="relative group/modal-media overflow-hidden rounded-2xl border border-glass-border">
                      {isVideoUrl(activeProject.imageUrl) ? (
                        <video
                          src={activeProject.imageUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full object-cover aspect-[16/10]"
                        />
                      ) : (
                        <img
                          src={activeProject.imageUrl}
                          alt={activeProject.title}
                          className="w-full object-cover aspect-[16/10]"
                        />
                      )}
                      
                      {/* Floating overlay with a frame containing + to upload/replace */}
                      <label className="absolute inset-0 bg-black/40 opacity-0 group-hover/modal-media:opacity-100 flex items-center justify-center cursor-pointer transition-opacity duration-300">
                        <div className="w-14 h-14 rounded-2xl bg-dark-bg/80 border border-glass-border hover:border-neon-cyan/50 hover:bg-dark-bg text-white hover:text-neon-cyan flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg backdrop-blur-md">
                          {uploadingMap[activeProject.id] ? (
                            <Loader2 size={24} className="animate-spin text-neon-cyan" />
                          ) : (
                            <Plus size={24} />
                          )}
                        </div>
                        <input
                          type="file"
                          accept="image/*,video/*"
                          className="hidden"
                          disabled={uploadingMap[activeProject.id]}
                          onChange={(e) => handleQuickUpload(e, activeProject.id)}
                        />
                      </label>
                    </div>
                  )}
                </div>

                {/* Right Side: Metadata (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="text-xs font-bold text-neon-cyan tracking-widest uppercase">
                      {activeProject.categoryLabel}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-display uppercase tracking-wide text-white mt-1">
                      {activeProject.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light">
                    {activeProject.longDescription || activeProject.description}
                  </p>

                  {/* Prompt Details Block */}
                  {activeProject.prompt && (
                    <div className="border border-neon-purple/20 bg-neon-purple/5 p-4 rounded-xl space-y-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-neon-purple tracking-widest uppercase">
                        <Sparkles size={12} />
                        <span>{t("portfolio.blueprint")}</span>
                      </div>
                      <p className="text-[11px] text-white/80 font-mono leading-relaxed bg-dark-bg/60 p-2.5 rounded border border-white/5 break-all select-all">
                        {activeProject.prompt}
                      </p>
                    </div>
                  )}

                  {/* Project Info Matrix */}
                  <div className="border-t border-glass-border pt-6 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-white/50">
                      <Briefcase size={14} className="text-neon-cyan" />
                      <span className="font-semibold text-white/80">{t("portfolio.client")}</span>
                      <span>{activeProject.client}</span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-white/50">
                      <Calendar size={14} className="text-neon-cyan" />
                      <span className="font-semibold text-white/80">{t("portfolio.year")}</span>
                      <span>{activeProject.year}</span>
                    </div>

                    <div className="flex items-start gap-3 text-xs text-white/50">
                      <Wrench size={14} className="text-neon-cyan mt-0.5" />
                      <div>
                        <span className="font-semibold text-white/80 block mb-1">{t("portfolio.tools")}</span>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {activeProject.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-bold text-white/70 uppercase tracking-widest"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* View Full Case Study CTA */}
                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setActiveProject(null);
                        router.push(`/portfolio/${portfolioService.generateSlug(activeProject.title)}`);
                      }}
                      className="w-full py-3.5 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 hover:from-purple-500 hover:to-cyan-500 border border-cyan-500/30 hover:border-transparent rounded-2xl text-xs font-extrabold uppercase tracking-widest text-cyan-300 hover:text-dark-bg transition-all duration-500 flex items-center justify-center gap-2 group shadow-[0_0_15px_rgba(0,240,255,0.05)]"
                    >
                      {t("portfolio.case_study")} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>

              </div>

              {/* Workflow breakdown footer */}
              {activeProject.workflow && activeProject.workflow.length > 0 && (
                <div className="mt-8 pt-8 border-t border-glass-border">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Sparkles size={12} className="text-neon-cyan" />
                    {t("portfolio.pipeline")}
                  </h4>
                  <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {activeProject.workflow.map((step, idx) => (
                      <li key={idx} className="flex gap-3 text-xs text-white/50 leading-relaxed font-light">
                        <span className="font-mono text-neon-cyan font-bold">0{idx + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
