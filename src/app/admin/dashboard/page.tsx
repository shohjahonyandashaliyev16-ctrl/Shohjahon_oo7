'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isSupabaseConfigured, supabase, portfolioService } from '@/lib/supabase';
import { Project } from '@/types/portfolio';
import { 
  Plus, Search, LogOut, Trash2, Edit, Eye, EyeOff, Globe, 
  BarChart3, Layers, FileText, Activity, AlertCircle 
} from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isOffline, setIsOffline] = useState(true);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await portfolioService.getProjects();
      setProjects(data);
    } catch (err) {
      console.error('Failed to load projects', err);
    } finally {
      setLoading(false);
    }
  };

  // Authentication check
  useEffect(() => {
    const checkAuth = async () => {
      const configured = isSupabaseConfigured();
      setIsOffline(!configured);

      if (configured) {
        // Supabase Auth Check
        const { data: { session } } = await supabase!.auth.getSession();
        if (!session) {
          router.push('/admin/login');
          return;
        }
      } else {
        // Mock Auth Check
        const session = localStorage.getItem('admin_session');
        if (session !== 'mock_session_active') {
          router.push('/admin/login');
          return;
        }
      }
      
      // Load projects if auth succeeded
      loadProjects();
    };

    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    if (!isOffline) {
      await supabase!.auth.signOut();
    } else {
      localStorage.removeItem('admin_session');
    }
    router.push('/admin/login');
  };

  const handleTogglePublish = async (id: string, currentStatus: boolean) => {
    try {
      const updated = await portfolioService.updateProject(id, { published: !currentStatus });
      setProjects(prev => prev.map(p => p.id === id ? updated : p));
    } catch (err) {
      alert('Nashr holatini o\'zgartirishda xatolik yuz berdi');
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`"${title}" loyihasini o'chirishni xohlaysizmi?`)) return;

    try {
      const success = await portfolioService.deleteProject(id);
      if (success) {
        setProjects(prev => prev.filter(p => p.id !== id));
      } else {
        alert('Loyihani o\'chirishda xatolik yuz berdi');
      }
    } catch (err) {
      alert('Loyihani o\'chirishda xatolik yuz berdi');
    }
  };

  // Filter projects
  const filteredProjects = projects.filter(proj => {
    const matchesSearch = proj.title.toLowerCase().includes(search.toLowerCase()) || 
                          proj.client.toLowerCase().includes(search.toLowerCase()) ||
                          proj.tools.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || proj.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Calculate statistics
  const totalProjects = projects.length;
  const publishedProjects = projects.filter(p => p.published !== false).length;
  const draftsCount = totalProjects - publishedProjects;
  
  // Custom mock analytics data (visitor stats)
  const totalImpressions = 14852;
  const growthRate = '+18.4%';

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
          <span className="text-md font-bold tracking-widest uppercase bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
            Portfolio Admin
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/')}
            className="px-4 py-2 bg-zinc-900 border border-white/5 rounded-xl text-xs font-semibold hover:bg-white hover:text-black transition duration-300 uppercase tracking-wider"
          >
            Saytni ko&apos;rish
          </button>
          <button
            onClick={handleLogout}
            className="p-2 bg-red-950/20 border border-red-900/30 rounded-xl text-red-400 hover:bg-red-500 hover:text-white transition duration-300"
            title="Chiqish"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Offline Alert Banner */}
        {isOffline && (
          <div className="mb-8 flex items-center justify-between bg-purple-500/5 border border-purple-500/20 rounded-2xl p-4 text-purple-300">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm">Sandbox Offline Mode</p>
                <p className="text-xs text-purple-400/80 mt-0.5">
                  Ma&apos;lumotlar hozircha brauzeringizning Local Storage-da saqlanmoqda. Supabase URL va Anon Key ni .env faylga qo&apos;shib ulashingiz mumkin.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Boshqaruv Paneli</h1>
            <p className="text-zinc-500 text-sm mt-1">Loyihalar, media va foydalanuvchilar faoliyatini boshqarish</p>
          </div>
          <button
            onClick={() => router.push('/admin/projects/new')}
            className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl text-sm font-semibold tracking-wide text-white shadow-lg shadow-purple-500/10 hover:shadow-cyan-500/20 hover:scale-[1.02] active:scale-98 transition-all duration-300"
          >
            <Plus className="w-4 h-4" /> Yangi Loyiha Qo&apos;shish
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {/* Card 1 */}
          <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition duration-300">
              <Layers className="w-16 h-16 text-cyan-400" />
            </div>
            <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Jami loyihalar</p>
            <p className="text-3xl font-bold mt-2">{totalProjects}</p>
            <p className="text-zinc-500 text-xs mt-1">Barcha yuklanganlar</p>
          </div>
          {/* Card 2 */}
          <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition duration-300">
              <Globe className="w-16 h-16 text-cyan-400" />
            </div>
            <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Nashr etilgan</p>
            <p className="text-3xl font-bold mt-2 text-cyan-400">{publishedProjects}</p>
            <p className="text-zinc-500 text-xs mt-1">Saytda jonli ko&apos;rinayotgan</p>
          </div>
          {/* Card 3 */}
          <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition duration-300">
              <FileText className="w-16 h-16 text-cyan-400" />
            </div>
            <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Qoralama (Draft)</p>
            <p className="text-3xl font-bold mt-2 text-purple-400">{draftsCount}</p>
            <p className="text-zinc-500 text-xs mt-1">Ommaga yopiq loyihalar</p>
          </div>
          {/* Card 4 */}
          <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition duration-300">
              <Activity className="w-16 h-16 text-cyan-400" />
            </div>
            <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Ko&apos;rishlar soni</p>
            <p className="text-3xl font-bold mt-2 text-emerald-400">{totalImpressions.toLocaleString()}</p>
            <p className="text-emerald-400 text-xs mt-1 font-semibold">{growthRate} o&apos;sish bu oyda</p>
          </div>
        </div>

        {/* Analytics Graph Mockup */}
        <div className="bg-zinc-950/60 border border-white/5 rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              <h2 className="text-md font-semibold tracking-wider uppercase">Tashrif buyuruvchilar tahlili</h2>
            </div>
            <span className="text-xs bg-zinc-900 border border-white/5 px-2.5 py-1 rounded-lg text-zinc-400">
              Oxirgi 7 kun
            </span>
          </div>
          
          {/* SVG Bar Chart representing modern dashboard aesthetics */}
          <div className="h-48 w-full flex items-end justify-between gap-2 pt-4 px-2">
            {[45, 62, 55, 80, 72, 95, 88].map((value, idx) => {
              const days = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sha', 'Yak'];
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="w-full relative bg-zinc-900 rounded-t-lg overflow-hidden h-32 flex items-end">
                    <div 
                      className="w-full bg-gradient-to-t from-purple-600 to-cyan-400 rounded-t-lg group-hover:brightness-125 transition-all duration-500" 
                      style={{ height: `${value}%` }} 
                    />
                    <div className="absolute inset-x-0 bottom-full mb-1 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="bg-white text-black text-[10px] px-1.5 py-0.5 rounded font-mono font-bold">
                        {value * 15}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-zinc-500 font-semibold">{days[idx]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Qidirish (Nomi, mijoz, ishlatilgan vosita)..."
              className="w-full pl-11 pr-4 py-3 bg-zinc-950/60 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm placeholder-zinc-600 outline-none transition duration-300"
            />
          </div>
          
          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mr-2 hidden md:inline">Kategoriya:</span>
            {[
              { id: 'all', label: 'Barchasi' },
              { id: 'ai-art', label: 'AI Art' },
              { id: 'branding', label: 'Branding' },
              { id: 'posters', label: 'Poster' },
              { id: 'social', label: 'Social' },
              { id: 'mockups', label: 'Mockup' },
              { id: 'thumbnails', label: 'Thumbnails' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition duration-300 border uppercase tracking-wider ${
                  categoryFilter === cat.id
                    ? 'bg-white text-black border-white'
                    : 'bg-zinc-950/40 text-zinc-400 border-white/5 hover:border-white/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-zinc-500 text-sm">Loyihalar yuklanmoqda...</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="bg-zinc-950/40 border border-white/5 rounded-2xl p-16 text-center">
            <Layers className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold">Hech qanday loyiha topilmadi</h3>
            <p className="text-zinc-500 text-xs mt-1">Boshqa kalit so&apos;z kiriting yoki yangi loyiha qo&apos;shing.</p>
          </div>
        ) : (
          <div className="bg-zinc-950/60 border border-white/5 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                    <th className="px-6 py-4">Loyiha</th>
                    <th className="px-6 py-4">Kategoriya</th>
                    <th className="px-6 py-4">Mijoz / Yil</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Amallar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredProjects.map((proj) => (
                    <tr key={proj.id} className="hover:bg-white/[0.02] transition duration-150">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-12 rounded-lg bg-zinc-900 border border-white/10 overflow-hidden flex-shrink-0">
                            {proj.imageUrl ? (
                              <img 
                                src={proj.imageUrl} 
                                alt={proj.title} 
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-xs text-zinc-700 font-bold uppercase">
                                No img
                              </div>
                            )}
                          </div>
                          <div>
                            <span className="font-semibold text-sm line-clamp-1">{proj.title}</span>
                            <span className="text-xs text-zinc-500 font-mono mt-0.5 block">{proj.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block px-2.5 py-1 bg-zinc-900 border border-white/5 rounded-lg text-xs text-zinc-400 uppercase tracking-wide">
                          {proj.categoryLabel}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="text-zinc-300 font-medium">{proj.client}</div>
                        <div className="text-zinc-500 text-xs font-semibold">{proj.year}</div>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleTogglePublish(proj.id, proj.published ?? true)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition border duration-300 ${
                            proj.published ?? true
                              ? 'bg-cyan-500/5 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/10'
                              : 'bg-zinc-900 text-zinc-500 border-white/5 hover:border-white/20'
                          }`}
                        >
                          {(proj.published ?? true) ? (
                            <>
                              <Globe className="w-3.5 h-3.5" /> Nashr etilgan
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3.5 h-3.5" /> Qoralama
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => router.push(`/portfolio/${portfolioService.generateSlug(proj.title)}`)}
                            className="p-2 bg-zinc-900 border border-white/5 rounded-lg text-zinc-400 hover:text-white transition duration-200"
                            title="Ko'rish"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => router.push(`/admin/projects/edit/${proj.id}`)}
                            className="p-2 bg-zinc-900 border border-white/5 rounded-lg text-cyan-400 hover:bg-cyan-500 hover:text-white transition duration-200"
                            title="Tahrirlash"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(proj.id, proj.title)}
                            className="p-2 bg-red-950/20 border border-red-900/20 rounded-lg text-red-400 hover:bg-red-500 hover:text-white transition duration-200"
                            title="O'chirish"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
