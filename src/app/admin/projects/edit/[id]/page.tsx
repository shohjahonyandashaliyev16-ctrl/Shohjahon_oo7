'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { isSupabaseConfigured, supabase, portfolioService } from '@/lib/supabase';
import { Project } from '@/types/portfolio';
import { useDropzone } from 'react-dropzone';
import { 
  ArrowLeft, Upload, Sparkles, Plus, X, Globe, Save, HelpCircle 
} from 'lucide-react';

export default function EditProjectPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [isOffline, setIsOffline] = useState(true);
  const [loading, setLoading] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [fetchingProject, setFetchingProject] = useState(true);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'ai-art' | 'branding' | 'posters' | 'social' | 'thumbnails' | 'mockups'>('ai-art');
  const [description, setDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [client, setClient] = useState('');
  const [year, setYear] = useState('');
  const [behanceUrl, setBehanceUrl] = useState('');
  const [dribbbleUrl, setDribbbleUrl] = useState('');
  const [prompt, setPrompt] = useState('');
  const [published, setPublished] = useState(true);

  // Arrays/Tags states
  const [tools, setTools] = useState<string[]>([]);
  const [toolInput, setToolInput] = useState('');
  
  const [aiTools, setAiTools] = useState<string[]>([]);
  const [aiToolInput, setAiToolInput] = useState('');

  const [colors, setColors] = useState<string[]>([]);
  const [colorInput, setColorInput] = useState('');

  const [typography, setTypography] = useState<string[]>([]);
  const [typographyInput, setTypographyInput] = useState('');

  const [workflow, setWorkflow] = useState<string[]>([]);
  const [workflowInput, setWorkflowInput] = useState('');

  // Upload/Image states
  const [imageUrl, setImageUrl] = useState('');
  const [beforeImageUrl, setBeforeImageUrl] = useState('');
  const [images, setImages] = useState<string[]>([]);
  
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Auth Gate & Project Fetch
  useEffect(() => {
    const checkAuthAndLoad = async () => {
      const configured = isSupabaseConfigured();
      setIsOffline(!configured);

      if (configured) {
        const { data: { session } } = await supabase!.auth.getSession();
        if (!session) {
          router.push('/admin/login');
          return;
        }
      } else {
        const session = localStorage.getItem('admin_session');
        if (session !== 'mock_session_active') {
          router.push('/admin/login');
          return;
        }
      }
      setAuthChecking(false);
      
      // Fetch project
      try {
        setFetchingProject(true);
        const proj = await portfolioService.getProject(id);
        if (!proj) {
          alert('Loyiha topilmadi');
          router.push('/admin/dashboard');
          return;
        }

        // Set state
        setTitle(proj.title);
        setCategory(proj.category);
        setDescription(proj.description);
        setLongDescription(proj.longDescription || '');
        setClient(proj.client);
        setYear(proj.year);
        setBehanceUrl(proj.behanceUrl || '');
        setDribbbleUrl(proj.dribbbleUrl || '');
        setPrompt(proj.prompt || '');
        setPublished(proj.published ?? true);
        setTools(proj.tools);
        setAiTools(proj.aiTools || []);
        setColors(proj.colors || []);
        setTypography(proj.typography || []);
        setWorkflow(proj.workflow || []);
        setImageUrl(proj.imageUrl);
        setBeforeImageUrl(proj.beforeImageUrl || '');
        setImages(proj.images || []);
      } catch (err) {
        console.error(err);
        alert('Loyihani yuklashda xatolik yuz berdi');
        router.push('/admin/dashboard');
      } finally {
        setFetchingProject(false);
      }
    };

    checkAuthAndLoad();
  }, [id, router]);

  // Tag Add Helpers
  const addTag = (
    input: string, 
    setInput: React.Dispatch<React.SetStateAction<string>>, 
    tags: string[], 
    setTags: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    const value = input.trim();
    if (value && !tags.includes(value)) {
      setTags([...tags, value]);
      setInput('');
    }
  };

  const removeTag = (tagToRemove: string, tags: string[], setTags: React.Dispatch<React.SetStateAction<string[]>>) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  // Drag & Drop Configs
  const { getRootProps: getCoverProps, getInputProps: getCoverInputProps, isDragActive: isCoverActive } = useDropzone({
    accept: { 'image/*': [] },
    multiple: false,
    onDrop: async (acceptedFiles) => {
      if (acceptedFiles.length === 0) return;
      const file = acceptedFiles[0];
      try {
        setUploadError(null);
        const url = await portfolioService.uploadFile(file, (prog) => {
          setUploadProgress(prev => ({ ...prev, cover: prog }));
        });
        setImageUrl(url);
      } catch (err) {
        setUploadError('Cover rasmini yuklashda xatolik yuz berdi');
      }
    }
  });

  const { getRootProps: getBeforeProps, getInputProps: getBeforeInputProps, isDragActive: isBeforeActive } = useDropzone({
    accept: { 'image/*': [] },
    multiple: false,
    onDrop: async (acceptedFiles) => {
      if (acceptedFiles.length === 0) return;
      const file = acceptedFiles[0];
      try {
        setUploadError(null);
        const url = await portfolioService.uploadFile(file, (prog) => {
          setUploadProgress(prev => ({ ...prev, before: prog }));
        });
        setBeforeImageUrl(url);
      } catch (err) {
        setUploadError('Before rasmini yuklashda xatolik yuz berdi');
      }
    }
  });

  const { getRootProps: getGalleryProps, getInputProps: getGalleryInputProps, isDragActive: isGalleryActive } = useDropzone({
    accept: { 'image/*': [], 'video/*': [] },
    multiple: true,
    onDrop: async (acceptedFiles) => {
      setUploadError(null);
      for (let i = 0; i < acceptedFiles.length; i++) {
        const file = acceptedFiles[i];
        const key = `gallery-${i}-${Date.now()}`;
        try {
          const url = await portfolioService.uploadFile(file, (prog) => {
            setUploadProgress(prev => ({ ...prev, [key]: prog }));
          });
          setImages(prev => [...prev, url]);
        } catch (err) {
          setUploadError('Galereya rasmlarini yuklashda xatolik yuz berdi');
        }
      }
    }
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) {
      alert('Loyiha nomini kiriting!');
      return;
    }
    if (!imageUrl) {
      alert('Muqova (Cover) rasmini yuklashingiz kerak!');
      return;
    }

    setLoading(true);
    try {
      const categoryLabel = portfolioService.getCategoryLabel(category);
      await portfolioService.updateProject(id, {
        title,
        category,
        categoryLabel,
        description,
        longDescription,
        client,
        year,
        behanceUrl: behanceUrl || undefined,
        dribbbleUrl: dribbbleUrl || undefined,
        prompt: prompt || undefined,
        published,
        tools,
        aiTools,
        colors,
        typography,
        workflow,
        imageUrl,
        beforeImageUrl: beforeImageUrl || undefined,
        images
      });

      router.push('/admin/dashboard');
    } catch (err) {
      console.error(err);
      alert('Loyihani yangilashda xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  if (authChecking || fetchingProject) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans py-8 px-6">
      {/* Background Soft Glows */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-purple-600/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-600/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => router.push('/admin/dashboard')}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition duration-300 uppercase tracking-widest text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" /> Boshqaruvga qaytish
          </button>
          
          <div className="flex items-center gap-3">
            <span className="text-zinc-500 text-xs font-mono uppercase">Loyihani Tahrirlash</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          </div>
        </div>

        <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Columns - Form details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 space-y-5">
              <h2 className="text-lg font-bold tracking-wide uppercase border-b border-white/5 pb-3">
                Loyiha tafsilotlari
              </h2>

              {/* Title */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Loyiha Nomi *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Masalan: Neon Pantheon"
                  className="w-full px-4 py-3.5 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300"
                />
              </div>

              {/* Category & Client & Year */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Kategoriya *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Project['category'])}
                    className="w-full px-4 py-3.5 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300"
                  >
                    <option value="ai-art">AI Art</option>
                    <option value="branding">Branding</option>
                    <option value="posters">Poster Design</option>
                    <option value="social">Social Media</option>
                    <option value="mockups">Mockup & Visuals</option>
                    <option value="thumbnails">Thumbnails</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Mijoz nomi
                  </label>
                  <input
                    type="text"
                    value={client}
                    onChange={(e) => setClient(e.target.value)}
                    placeholder="Masalan: Satori Records"
                    className="w-full px-4 py-3.5 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Yil
                  </label>
                  <input
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="Masalan: 2026"
                    className="w-full px-4 py-3.5 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300"
                  />
                </div>
              </div>

              {/* Short Description */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Qisqacha ta&apos;rif (Karta uchun)
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Loyihaning bir qatorli qisqacha mazmuni..."
                  rows={2}
                  className="w-full px-4 py-3 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300 resize-none"
                />
              </div>

              {/* Long Description */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Batafsil ta&apos;rif (Sahifa uchun)
                </label>
                <textarea
                  value={longDescription}
                  onChange={(e) => setLongDescription(e.target.value)}
                  placeholder="Loyiha jarayoni, maqsadi va natijalari haqida batafsil ma'lumot..."
                  rows={5}
                  className="w-full px-4 py-3 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300 resize-y"
                />
              </div>
            </div>

            {/* Design Specifications Panel */}
            <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 space-y-5">
              <h2 className="text-lg font-bold tracking-wide uppercase border-b border-white/5 pb-3">
                Dizayn va Texnik xususiyatlar
              </h2>

              {/* Tools Tags */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Ishlatilgan Dizayn Vositalari
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={toolInput}
                    onChange={(e) => setToolInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(toolInput, setToolInput, tools, setTools))}
                    placeholder="Photoshop, Figma, C4D (Qo'shish uchun Enter bosing)"
                    className="flex-1 px-4 py-3.5 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => addTag(toolInput, setToolInput, tools, setTools)}
                    className="px-4 bg-zinc-900 border border-white/5 hover:bg-white hover:text-black rounded-xl text-xs uppercase tracking-wider font-semibold transition"
                  >
                    Qo&apos;shish
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {tools.map(tag => (
                    <span key={tag} className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/5 text-xs text-zinc-300 rounded-lg">
                      {tag}
                      <X className="w-3.5 h-3.5 hover:text-red-400 cursor-pointer" onClick={() => removeTag(tag, tools, setTools)} />
                    </span>
                  ))}
                </div>
              </div>

              {/* AI Tools Tags */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  AI Vositalari (ixtiyoriy)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={aiToolInput}
                    onChange={(e) => setAiToolInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(aiToolInput, setAiToolInput, aiTools, setAiTools))}
                    placeholder="Midjourney, Stable Diffusion (Enter bosing)"
                    className="flex-1 px-4 py-3.5 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => addTag(aiToolInput, setAiToolInput, aiTools, setAiTools)}
                    className="px-4 bg-zinc-900 border border-white/5 hover:bg-white hover:text-black rounded-xl text-xs uppercase tracking-wider font-semibold transition"
                  >
                    Qo&apos;shish
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {aiTools.map(tag => (
                    <span key={tag} className="flex items-center gap-1.5 px-3 py-1 bg-purple-500/5 border border-purple-500/10 text-xs text-purple-300 rounded-lg">
                      {tag}
                      <X className="w-3.5 h-3.5 hover:text-red-400 cursor-pointer" onClick={() => removeTag(tag, aiTools, setAiTools)} />
                    </span>
                  ))}
                </div>
              </div>

              {/* Prompts input (if AI Art category) */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Midjourney prompt (ixtiyoriy)
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="/imagine prompt: colossal statue..."
                  rows={2}
                  className="w-full px-4 py-3 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm font-mono text-cyan-200 outline-none transition duration-300"
                />
              </div>

              {/* Hex Color Palette tags */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Ranglar Palitrasi (HEX)
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={colorInput}
                      onChange={(e) => setColorInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(colorInput, setColorInput, colors, setColors))}
                      placeholder="#00FFFF, #8A2BE2 (Enter bosing)"
                      className="w-full px-4 py-3.5 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => addTag(colorInput, setColorInput, colors, setColors)}
                    className="px-4 bg-zinc-900 border border-white/5 hover:bg-white hover:text-black rounded-xl text-xs uppercase tracking-wider font-semibold transition"
                  >
                    Qo&apos;shish
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {colors.map(tag => (
                    <span 
                      key={tag} 
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-white/10 text-xs text-zinc-300 rounded-xl"
                    >
                      <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: tag }} />
                      {tag}
                      <X className="w-3.5 h-3.5 hover:text-red-400 cursor-pointer" onClick={() => removeTag(tag, colors, setColors)} />
                    </span>
                  ))}
                </div>
              </div>

              {/* Typography fonts */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Tipografiya (Shriftlar)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={typographyInput}
                    onChange={(e) => setTypographyInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(typographyInput, setTypographyInput, typography, setTypography))}
                    placeholder="Syne, Inter, Helvetica (Enter bosing)"
                    className="flex-1 px-4 py-3.5 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => addTag(typographyInput, setTypographyInput, typography, setTypography)}
                    className="px-4 bg-zinc-900 border border-white/5 hover:bg-white hover:text-black rounded-xl text-xs uppercase tracking-wider font-semibold transition"
                  >
                    Qo&apos;shish
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {typography.map(tag => (
                    <span key={tag} className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-white/5 text-xs text-zinc-300 rounded-lg font-mono">
                      {tag}
                      <X className="w-3.5 h-3.5 hover:text-red-400 cursor-pointer" onClick={() => removeTag(tag, typography, setTypography)} />
                    </span>
                  ))}
                </div>
              </div>

              {/* External Links */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Behance Link (ixtiyoriy)
                  </label>
                  <input
                    type="url"
                    value={behanceUrl}
                    onChange={(e) => setBehanceUrl(e.target.value)}
                    placeholder="https://behance.net/..."
                    className="w-full px-4 py-3.5 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Dribbble Link (ixtiyoriy)
                  </label>
                  <input
                    type="url"
                    value={dribbbleUrl}
                    onChange={(e) => setDribbbleUrl(e.target.value)}
                    placeholder="https://dribbble.com/..."
                    className="w-full px-4 py-3.5 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300"
                  />
                </div>
              </div>
            </div>

            {/* Workflow steps */}
            <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 space-y-5">
              <h2 className="text-lg font-bold tracking-wide uppercase border-b border-white/5 pb-3">
                Ish jarayoni (Workflow)
              </h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={workflowInput}
                  onChange={(e) => setWorkflowInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(workflowInput, setWorkflowInput, workflow, setWorkflow))}
                  placeholder="Loyiha ustida qanday ish olib borilgandigi (Bosqichlar) - Enter bosing"
                  className="flex-1 px-4 py-3.5 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm outline-none transition duration-300"
                />
                <button
                  type="button"
                  onClick={() => addTag(workflowInput, setWorkflowInput, workflow, setWorkflow)}
                  className="px-4 bg-zinc-900 border border-white/5 hover:bg-white hover:text-black rounded-xl text-xs uppercase tracking-wider font-semibold transition"
                >
                  Qo&apos;shish
                </button>
              </div>
              <div className="space-y-2 mt-2">
                {workflow.map((step, idx) => (
                  <div key={idx} className="flex items-start justify-between gap-3 p-3 bg-zinc-900/30 border border-white/5 rounded-xl">
                    <span className="text-xs text-zinc-300 font-medium">
                      <span className="font-bold text-cyan-400 font-mono mr-2">{idx + 1}.</span> {step}
                    </span>
                    <X className="w-4 h-4 hover:text-red-400 cursor-pointer flex-shrink-0 mt-0.5" onClick={() => removeTag(step, workflow, setWorkflow)} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Media Uploads & Save controls */}
          <div className="space-y-6">
            {/* Save Controls Card */}
            <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 space-y-4">
              <h3 className="text-md font-bold uppercase tracking-wider text-zinc-300">Nashr etish</h3>
              
              <div className="flex items-center justify-between p-3 bg-zinc-900/40 border border-white/5 rounded-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Holat (Status)</span>
                <button
                  type="button"
                  onClick={() => setPublished(!published)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wide transition border duration-300 ${
                    published
                      ? 'bg-cyan-500/5 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/10'
                      : 'bg-zinc-900 text-zinc-500 border-white/5 hover:border-white/20'
                  }`}
                >
                  {published ? 'Nashr etiladi' : 'Qoralama (Draft)'}
                </button>
              </div>

              {uploadError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl text-center">
                  {uploadError}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full relative group/btn overflow-hidden rounded-xl bg-white text-black py-4 text-sm font-semibold tracking-wide flex items-center justify-center gap-2 hover:bg-gradient-to-r hover:from-purple-500 hover:to-cyan-500 hover:text-white transition-all duration-500 active:scale-98 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Save className="w-4 h-4" /> Loyihani Saqlash
                  </>
                )}
              </button>
            </div>

            {/* Cover Image upload */}
            <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Muqova Rasmi (Cover Image) *</h3>
              
              <div 
                {...getCoverProps()} 
                className={`relative aspect-video w-full border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-300 ${
                  isCoverActive ? 'border-cyan-400 bg-cyan-500/5' : 'border-white/5 hover:border-white/20 bg-zinc-900/30'
                }`}
              >
                <input {...getCoverInputProps()} />
                {imageUrl && (
                  imageUrl.toLowerCase().endsWith('.mp4') || imageUrl.toLowerCase().endsWith('.webm') || imageUrl.startsWith('data:video/') ? (
                    <video src={imageUrl} className="w-full h-full object-cover absolute inset-0" autoPlay loop muted playsInline />
                  ) : (
                    <img src={imageUrl} alt="Cover Preview" className="w-full h-full object-cover absolute inset-0" />
                  )
                )}
                {/* Always show a central glassmorphic frame with a + inside */}
                <div className="relative z-10 w-12 h-12 rounded-2xl bg-black/60 border border-white/10 flex items-center justify-center text-white hover:text-cyan-400 hover:scale-110 hover:border-cyan-400/50 hover:bg-black/80 backdrop-blur-md transition-all duration-300 shadow-lg">
                  <Plus className="w-6 h-6" />
                </div>
              </div>
              {uploadProgress.cover !== undefined && uploadProgress.cover < 100 && (
                <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-cyan-400 h-1.5 transition-all" style={{ width: `${uploadProgress.cover}%` }} />
                </div>
              )}
            </div>

            {/* Before image upload (optional comparison) */}
            <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                Before / Raw prompt rasm (Ixtiyoriy comparison)
              </h3>
              
              <div 
                {...getBeforeProps()} 
                className={`relative aspect-video w-full border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-300 ${
                  isBeforeActive ? 'border-purple-400 bg-purple-500/5' : 'border-white/5 hover:border-white/20 bg-zinc-900/30'
                }`}
              >
                <input {...getBeforeInputProps()} />
                {beforeImageUrl && (
                  beforeImageUrl.toLowerCase().endsWith('.mp4') || beforeImageUrl.toLowerCase().endsWith('.webm') || beforeImageUrl.startsWith('data:video/') ? (
                    <video src={beforeImageUrl} className="w-full h-full object-cover absolute inset-0" autoPlay loop muted playsInline />
                  ) : (
                    <img src={beforeImageUrl} alt="Before Preview" className="w-full h-full object-cover absolute inset-0" />
                  )
                )}
                {/* Always show a central glassmorphic frame with a + inside */}
                <div className="relative z-10 w-12 h-12 rounded-2xl bg-black/60 border border-white/10 flex items-center justify-center text-white hover:text-purple-400 hover:scale-110 hover:border-purple-400/50 hover:bg-black/80 backdrop-blur-md transition-all duration-300 shadow-lg">
                  <Plus className="w-6 h-6" />
                </div>
              </div>
              {uploadProgress.before !== undefined && uploadProgress.before < 100 && (
                <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-purple-500 h-1.5 transition-all" style={{ width: `${uploadProgress.before}%` }} />
                </div>
              )}
              {beforeImageUrl && (
                <button
                  type="button"
                  onClick={() => setBeforeImageUrl('')}
                  className="w-full py-2 bg-red-950/10 hover:bg-red-500 hover:text-white border border-red-900/30 text-red-400 rounded-xl text-xs transition uppercase font-semibold"
                >
                  Before rasmni o&apos;chirish
                </button>
              )}
            </div>

            {/* Gallery images (multiple upload support) */}
            <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Galereya (Qo&apos;shimcha rasmlar/videolar)</h3>
              
              <div className="grid grid-cols-3 gap-3">
                {images.map((url, idx) => (
                  <div key={idx} className="relative aspect-square bg-zinc-900 border border-white/5 rounded-xl overflow-hidden group/gal">
                    {url.toLowerCase().endsWith('.mp4') || url.toLowerCase().endsWith('.webm') || url.startsWith('data:video/') ? (
                      <video src={url} className="w-full h-full object-cover" autoPlay loop muted playsInline />
                    ) : (
                      <img src={url} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                    )}
                    <button
                      type="button"
                      onClick={() => setImages(images.filter((_, i) => i !== idx))}
                      className="absolute top-1.5 right-1.5 p-1 bg-black/60 hover:bg-red-500 text-white rounded-lg opacity-0 group-hover/gal:opacity-100 transition duration-200"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                
                <div 
                  {...getGalleryProps()} 
                  className={`relative aspect-square border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                    isGalleryActive ? 'border-cyan-400 bg-cyan-500/5' : 'border-white/5 hover:border-white/20 bg-zinc-900/30'
                  }`}
                >
                  <input {...getGalleryInputProps()} />
                  <div className="w-8 h-8 rounded-xl bg-black/60 border border-white/10 flex items-center justify-center text-white hover:scale-110 hover:border-cyan-400/50 hover:bg-black/80 backdrop-blur-sm transition duration-300 shadow-md">
                    <Plus className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
