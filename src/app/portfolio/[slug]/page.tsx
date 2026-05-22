'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { portfolioService } from '@/lib/supabase';
import { Project } from '@/types/portfolio';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BeforeAfterImage from '@/components/ui/BeforeAfterImage';
import { useApp } from '@/context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Calendar, User, ExternalLink, Sparkles, 
  Check, Copy, Wrench, Eye, X, ChevronLeft, ChevronRight 
} from 'lucide-react';


export default function ProjectDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const { t } = useApp();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null); // Lightbox index

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const data = await portfolioService.getProject(slug);
        setProject(data);
      } catch (err) {
        console.error('Error fetching project:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [slug]);

  const copyToClipboard = (text: string, type: 'color' | 'prompt') => {
    navigator.clipboard.writeText(text);
    if (type === 'color') {
      setCopiedColor(text);
      setTimeout(() => setCopiedColor(null), 2000);
    } else {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg text-white flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono">{t('project_details.loading')}</p>
      </div>
    );
  }

  if (!project) {
    return (
      <>
        <Navbar />
        <div className="min-h-[70vh] bg-dark-bg text-white flex flex-col items-center justify-center gap-6 px-4">
          <h2 className="text-3xl font-extrabold font-display uppercase text-zinc-500 tracking-wider">{t('project_details.not_found')}</h2>
          <p className="text-zinc-400 text-sm text-center max-w-md">{t('project_details.not_found_desc')}</p>
          <button
            onClick={() => router.push('/')}
            className="px-5 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-zinc-200 transition"
          >
            {t('project_details.back_home')}
          </button>
        </div>
        <Footer />
      </>
    );
  }

  const allImages = [project.imageUrl, ...(project.images || [])];

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-dark-bg text-white pt-24 font-sans overflow-hidden">
        {/* Cinematic Header Background Banner */}
        <div className="relative w-full h-[55vh] md:h-[65vh] flex items-end">
          {/* Blurred Background Cover */}
          <div className="absolute inset-0 bg-black overflow-hidden">
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-full object-cover blur-[40px] opacity-35 scale-105"
            />
            {/* Dark vignettes */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-black/50" />
            <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-transparent to-dark-bg" />
          </div>

          <div className="max-w-6xl mx-auto w-full px-6 pb-12 z-10 relative">
            {/* Back Arrow */}
            <button
              onClick={() => router.push('/')}
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition duration-300 uppercase tracking-widest text-xs font-bold mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> {t('project_details.go_back')}
            </button>

            {/* Title / Category Glassmorphism Panel */}
            <div className="max-w-3xl space-y-4">
              <span className="inline-block px-3 py-1 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-cyan-500/20 text-xs font-extrabold uppercase text-cyan-400 tracking-wider rounded-lg">
                {project.categoryLabel}
              </span>
              <h1 className="text-4xl md:text-6xl font-black font-display tracking-tight uppercase leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400">
                {project.title}
              </h1>
              
              {/* Meta Grid */}
              <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
                {project.client && (
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-purple-400" />
                    <span>{t('project_details.client')}: <span className="text-white">{project.client}</span></span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                  <span>{t('project_details.year')}: <span className="text-white">{project.year}</span></span>
                </div>
                {(project.behanceUrl || project.dribbbleUrl) && (
                  <div className="flex items-center gap-4 border-l border-white/10 pl-6">
                    {project.behanceUrl && (
                      <a 
                        href={project.behanceUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 hover:text-white text-cyan-400 transition"
                      >
                        Behance <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {project.dribbbleUrl && (
                      <a 
                        href={project.dribbbleUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 hover:text-white text-purple-400 transition"
                      >
                        Dribbble <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Project Content Area */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column (2/3 width) - Long Description & Workflow */}
            <div className="lg:col-span-2 space-y-12">
              {/* About Project */}
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold uppercase tracking-widest font-display text-white">{t('project_details.about')}</h2>
                <p className="text-zinc-400 leading-relaxed text-md font-sans">
                  {project.longDescription || project.description}
                </p>
              </div>

              {/* Workflow Steps */}
              {project.workflow && project.workflow.length > 0 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-extrabold uppercase tracking-widest font-display text-white">{t('project_details.workflow')}</h2>
                  <div className="relative border-l border-white/5 pl-6 space-y-8 ml-3">
                    {project.workflow.map((step, idx) => (
                      <div key={idx} className="relative group">
                        {/* Timeline node */}
                        <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-400 border border-dark-bg shadow-[0_0_10px_rgba(0,240,255,0.8)] group-hover:scale-125 transition duration-300" />
                        
                        <div className="bg-zinc-950/40 border border-white/5 p-5 rounded-2xl group-hover:border-white/10 transition">
                          <span className="text-[10px] font-bold text-cyan-400 font-mono tracking-widest uppercase block mb-1">
                            {t('project_details.step')} {idx + 1}
                          </span>
                          <p className="text-zinc-300 text-sm font-medium">{step}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column (1/3 width) - Tools, Colors, Typography */}
            <div className="space-y-8 lg:sticky lg:top-28 h-fit">
              {/* Tools list */}
              <div className="bg-zinc-950/50 border border-white/5 p-6 rounded-3xl space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-cyan-400" /> {t('project_details.tools_used')}
                </h3>
                
                {/* Design tools */}
                <div className="flex flex-wrap gap-2">
                  {project.tools.map(tool => (
                    <span key={tool} className="px-3 py-1.5 bg-zinc-900 border border-white/5 rounded-xl text-xs text-zinc-300 font-medium">
                      {tool}
                    </span>
                  ))}
                </div>

                {/* AI Tools */}
                {project.aiTools && project.aiTools.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">{t('project_details.ai_tech')}:</span>
                    <div className="flex flex-wrap gap-2">
                      {project.aiTools.map(ai => (
                        <span key={ai} className="px-3 py-1.5 bg-purple-500/5 border border-purple-500/10 rounded-xl text-xs text-purple-300 font-semibold font-mono">
                          {ai}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Color Palette Spec */}
              {project.colors && project.colors.length > 0 && (
                <div className="bg-zinc-950/50 border border-white/5 p-6 rounded-3xl space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">{t('project_details.design_colors')}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {project.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => copyToClipboard(color, 'color')}
                        className="flex items-center gap-2 p-2 bg-zinc-900 border border-white/5 rounded-xl hover:border-white/10 text-left transition duration-200"
                      >
                        <span 
                          className="w-6 h-6 rounded-lg border border-white/20 flex-shrink-0"
                          style={{ backgroundColor: color }}
                        />
                        <div className="min-w-0">
                          <span className="text-[10px] font-mono text-zinc-400 uppercase block">HEX</span>
                          <span className="text-xs font-semibold font-mono text-zinc-200 block truncate">{color}</span>
                        </div>
                        {copiedColor === color ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400 ml-auto flex-shrink-0" />
                        ) : (
                          <Copy className="w-3 h-3 text-zinc-600 ml-auto flex-shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Typography Spec */}
              {project.typography && project.typography.length > 0 && (
                <div className="bg-zinc-950/50 border border-white/5 p-6 rounded-3xl space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">{t('project_details.typography')}</h3>
                  <div className="space-y-3 font-mono">
                    {project.typography.map((font, i) => (
                      <div key={i} className="p-3 bg-zinc-900 border border-white/5 rounded-xl">
                        <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Font {i + 1}</span>
                        <div className="text-sm font-semibold mt-1 text-white">{font}</div>
                        <div className="text-[10px] text-zinc-400 mt-1 uppercase font-normal tracking-wide">
                          ABCDEFGHIJKLMNOPQRSTUVWXYZ <br />
                          abcdefghijklmnopqrstuvwxyz
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Prompt engineering showcase (if AI art prompt is set) */}
        {project.prompt && (
          <section className="max-w-6xl mx-auto px-6 py-8">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/30 to-cyan-500/30 rounded-3xl blur opacity-30 group-hover:opacity-40 transition duration-1000" />
              <div className="relative bg-zinc-950/80 border border-purple-500/10 rounded-3xl p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-purple-400">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                    <h3 className="text-xs font-bold uppercase tracking-widest">AI Prompt Specification</h3>
                  </div>
                  <button
                    onClick={() => copyToClipboard(project.prompt || '', 'prompt')}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-white/5 rounded-xl text-xs hover:bg-white hover:text-black transition duration-200"
                  >
                    {copiedPrompt ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> {t('project_details.copied')}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> {t('project_details.copy_prompt')}
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 bg-dark-bg border border-white/5 rounded-2xl font-mono text-xs md:text-sm text-cyan-200/90 leading-relaxed overflow-x-auto select-all">
                  {project.prompt}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Before After Slider (if before image is set) */}
        {project.beforeImageUrl && (
          <section className="max-w-6xl mx-auto px-6 py-12">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-extrabold uppercase tracking-widest font-display text-white">{t('project_details.slider_title')}</h2>
                <p className="text-zinc-500 text-xs mt-1">{t('project_details.slider_desc')}</p>
              </div>
              <BeforeAfterImage 
                beforeImage={project.beforeImageUrl} 
                afterImage={project.imageUrl}
                beforeLabel={t('project_details.before_label')}
                afterLabel={t('project_details.after_label')}
                className="w-full max-h-[60vh] object-cover"
              />
            </div>
          </section>
        )}

        {/* Masonry / Gallery grid of extra images */}
        {project.images && project.images.length > 0 && (
          <section className="max-w-6xl mx-auto px-6 py-12 border-t border-white/5">
            <div className="space-y-6">
              <h2 className="text-xl font-extrabold uppercase tracking-widest font-display text-white">{t('project_details.gallery_title')}</h2>
              
              {/* Grid Images */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {allImages.map((img, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => setActiveImageIndex(idx)}
                    className="relative aspect-[4/3] rounded-2xl border border-white/5 overflow-hidden group cursor-pointer"
                  >
                    <img 
                      src={img} 
                      alt={`${project.title} Preview ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                      <div className="p-3 bg-white text-black rounded-full shadow-lg">
                        <Eye className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Lightbox / Fullscreen Image Preview */}
        <AnimatePresence>
          {activeImageIndex !== null && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
              onClick={() => setActiveImageIndex(null)}
            >
              {/* Close Button */}
              <button 
                onClick={() => setActiveImageIndex(null)}
                className="absolute top-6 right-6 p-2 bg-zinc-900 border border-white/10 hover:bg-white hover:text-black rounded-full text-zinc-400 transition"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev Button */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIndex(prev => (prev! === 0 ? allImages.length - 1 : prev! - 1));
                }}
                className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-zinc-900 border border-white/10 hover:bg-white hover:text-black rounded-full text-zinc-400 transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Next Button */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIndex(prev => (prev! === allImages.length - 1 ? 0 : prev! + 1));
                }}
                className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-zinc-900 border border-white/10 hover:bg-white hover:text-black rounded-full text-zinc-400 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Image Frame */}
              <div 
                className="relative max-w-4xl max-h-[80vh] w-full h-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img 
                  src={allImages[activeImageIndex]} 
                  alt="Lightbox Preview" 
                  className="max-w-full max-h-full object-contain rounded-xl select-none"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      <Footer />
    </>
  );
}
