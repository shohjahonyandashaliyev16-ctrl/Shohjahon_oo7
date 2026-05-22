'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { Lock, Mail, ArrowRight, ShieldCheck, Info } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsOffline(!isSupabaseConfigured());
    }, 0);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!email || !password) {
      setError('Iltimos, barcha maydonlarni to\'ldiring.');
      setLoading(false);
      return;
    }

    if (isOffline) {
      // Offline mode login mock
      if (email === 'admin@portfolio.com' && password === 'admin') {
        // Save session locally
        localStorage.setItem('admin_session', 'mock_session_active');
        router.push('/admin/dashboard');
      } else {
        setError('Email yoki parol noto\'g\'ri (Sinov rejimi: admin@portfolio.com / admin)');
      }
      setLoading(false);
    } else {
      // Supabase Login
      try {
        const { error: authError } = await supabase!.auth.signInWithPassword({
          email,
          password,
        });

        if (authError) throw authError;

        router.push('/admin/dashboard');
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Xatolik yuz berdi. Iltimos qaytadan urinib ko\'ring.';
        setError(errorMsg);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden px-4">
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-cyan-600/10 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="w-full max-w-md z-10">
        {/* Logo / Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-white/10 mb-4 shadow-[0_0_20px_rgba(168,85,247,0.15)]">
            <ShieldCheck className="w-8 h-8 text-cyan-400 animate-pulse" />
          </div>
          <h1 className="text-3xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400 uppercase font-sans">
            Admin Panel
          </h1>
          <p className="text-zinc-500 text-sm mt-2">
            Tizimga kirish uchun hisob ma&apos;lumotlarini kiriting
          </p>
        </div>

        {/* Login Form Card */}
        <div className="relative group">
          {/* Card Border Glow */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
          
          <div className="relative bg-zinc-950/70 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
            {isOffline && (
              <div className="mb-6 flex items-start gap-3 bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-3 text-cyan-300 text-xs">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Local Sandbox Mode Faol</p>
                  <p className="mt-0.5 text-cyan-400/80">
                    Supabase sozlanmagan. Tizimga kirish: <br />
                    <span className="font-mono text-white select-all">admin@portfolio.com</span> paroli: <span className="font-mono text-white select-all">admin</span>
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl text-center">
                  {error}
                </div>
              )}

              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Parol
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-white/5 focus:border-cyan-500/40 rounded-xl text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full relative group/btn overflow-hidden rounded-xl bg-white text-black py-3.5 text-sm font-semibold tracking-wide flex items-center justify-center gap-2 hover:bg-gradient-to-r hover:from-purple-500 hover:to-cyan-500 hover:text-white transition-all duration-500 active:scale-98 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Kirish <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <button 
            onClick={() => router.push('/')}
            className="text-zinc-500 text-xs hover:text-white transition duration-300 uppercase tracking-widest"
          >
            ← Saytga qaytish
          </button>
        </div>
      </div>
    </div>
  );
}
