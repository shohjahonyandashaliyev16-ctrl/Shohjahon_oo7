"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, Palette, Check, Sparkles, Flame, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import Magnetic from "@/components/ui/MagneticButton";
import { useApp } from "@/context/AppContext";

const navLinks = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Showcase" },
  { id: "ai-projects", label: "Creative AI" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" }
];

export default function Navbar() {
  const { language, mood, setLanguage, setMood, t } = useApp();
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Dropdown states for Desktop
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [moodDropdownOpen, setMoodDropdownOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const moodRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Active section tracking with intersection observer
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px", // triggers when section occupies center screen
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navLinks.forEach((link) => {
      const element = document.getElementById(link.id);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
      if (moodRef.current && !moodRef.current.contains(event.target as Node)) {
        setMoodDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getTranslationKey = (id: string) => {
    if (id === "hero") return "nav.home";
    return `nav.${id.replace("-", "_")}`;
  };

  const languages = [
    { code: "uz", label: "O'zbekcha" },
    { code: "en", label: "English" },
    { code: "ru", label: "Русский" }
  ] as const;

  const moods = [
    { code: "cyber", label: "Cyberpunk", icon: Sparkles, color: "text-cyan-400" },
    { code: "crimson", label: "Crimson Red", icon: Flame, color: "text-rose-500" },
    { code: "glass", label: "Silver Glass", icon: Moon, color: "text-slate-300" }
  ] as const;

  const currentMoodObj = moods.find((m) => m.code === mood) || moods[0];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl rounded-full border border-glass-border bg-glass-bg/60 px-5 py-3 transition-all duration-500",
          scrolled ? "backdrop-blur-xl py-2 bg-glass-bg/85 shadow-[0_20px_50px_rgba(0,0,0,0.4)]" : "backdrop-blur-md"
        )}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleScrollTo("hero")}
            className="text-md sm:text-lg font-extrabold tracking-wider font-display text-white cursor-pointer select-none group flex items-center gap-1.5"
          >
            <span>CHUST<span className="text-neon-cyan group-hover:text-neon-purple transition-colors duration-300">.UZ</span></span>
            <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan group-hover:bg-neon-purple transition-colors duration-300" />
            <span className="hidden xs:inline text-[9px] font-medium text-white/40 tracking-normal font-sans uppercase">
              {t("footer.branding")}
            </span>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleScrollTo(link.id)}
                className={cn(
                  "relative px-3 py-1.5 text-[11px] font-bold tracking-wider uppercase transition-colors duration-300 text-white/60 hover:text-white",
                  activeSection === link.id && "text-white"
                )}
              >
                {t(getTranslationKey(link.id))}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute inset-0 rounded-full -z-10 bg-white/5 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.02)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Controls, CTA & Mobile trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Selector */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => {
                  setLangDropdownOpen(!langDropdownOpen);
                  setMoodDropdownOpen(false);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-glass-border bg-white/5 text-[10px] font-bold text-white/80 hover:text-white hover:border-white/20 transition-all uppercase"
                title="Select Language"
              >
                <Globe size={12} className="text-neon-cyan" />
                <span>{language}</span>
              </button>

              <AnimatePresence>
                {langDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-32 rounded-xl border border-glass-border bg-dark-card/95 backdrop-blur-xl p-1.5 shadow-2xl z-50"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setLangDropdownOpen(false);
                        }}
                        className={cn(
                          "w-full flex items-center justify-between px-3 py-2 text-left text-xs rounded-lg transition-colors hover:bg-white/5",
                          language === lang.code ? "text-neon-cyan font-bold" : "text-white/70"
                        )}
                      >
                        <span>{lang.label}</span>
                        {language === lang.code && <Check size={12} />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mood Switcher */}
            <div className="relative" ref={moodRef}>
              <button
                onClick={() => {
                  setMoodDropdownOpen(!moodDropdownOpen);
                  setLangDropdownOpen(false);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-glass-border bg-white/5 text-[10px] font-bold text-white/80 hover:text-white hover:border-white/20 transition-all"
                title="Select Mood"
              >
                <Palette size={12} className="text-neon-purple" />
                <span className={currentMoodObj.color}>{currentMoodObj.label}</span>
              </button>

              <AnimatePresence>
                {moodDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-40 rounded-xl border border-glass-border bg-dark-card/95 backdrop-blur-xl p-1.5 shadow-2xl z-50"
                  >
                    {moods.map((m) => {
                      const MoodIcon = m.icon;
                      return (
                        <button
                          key={m.code}
                          onClick={() => {
                            setMood(m.code);
                            setMoodDropdownOpen(false);
                          }}
                          className={cn(
                            "w-full flex items-center justify-between px-3 py-2 text-left text-xs rounded-lg transition-colors hover:bg-white/5",
                            mood === m.code ? "font-bold text-neon-cyan" : "text-white/70"
                          )}
                        >
                          <div className="flex items-center gap-2">
                            <MoodIcon size={12} className={m.color} />
                            <span className={m.color}>{m.label}</span>
                          </div>
                          {mood === m.code && <Check size={12} />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* CTA Button */}
            <div className="hidden sm:block">
              <Magnetic range={40} strength={0.3}>
                <button
                  onClick={() => handleScrollTo("contact")}
                  className="relative overflow-hidden rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple p-[1px] hover:shadow-[0_0_20px_rgba(var(--glow-rgb),0.3)] transition-all duration-300"
                >
                  <span className="block rounded-full bg-dark-bg hover:bg-transparent px-4 py-1.5 text-[10px] font-bold tracking-widest text-white uppercase transition-colors duration-300">
                    {t("nav.hire_us")}
                  </span>
                </button>
              </Magnetic>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex lg:hidden items-center justify-center p-2 rounded-full border border-glass-border bg-white/5 text-white/80 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-dark-bg/95 backdrop-blur-xl lg:hidden flex flex-col items-center justify-center px-6"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 w-full h-full bg-radial-gradient-glow opacity-60 pointer-events-none -z-10" />

            {/* Close Button on Top Right of Drawer */}
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-8 right-8 p-2 rounded-full border border-glass-border bg-white/5 text-white/70"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col gap-6 text-center w-full max-w-xs">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.id}
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.04, ease: "easeOut" }}
                  onClick={() => handleScrollTo(link.id)}
                  className="text-xl font-bold tracking-widest uppercase font-display text-white/70 hover:text-white active:text-neon-cyan transition-colors"
                >
                  <span className="relative">
                    {t(getTranslationKey(link.id))}
                    {activeSection === link.id && (
                      <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-1 rounded-full bg-neon-cyan" />
                    )}
                  </span>
                </motion.button>
              ))}

              {/* Language Selector for Mobile */}
              <motion.div
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: navLinks.length * 0.04 }}
                className="mt-4 pt-4 border-t border-glass-border flex flex-col items-center gap-2"
              >
                <span className="text-[10px] font-bold text-white/40 tracking-wider uppercase flex items-center gap-1">
                  <Globe size={10} /> Choose Language
                </span>
                <div className="flex gap-2">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={cn(
                        "px-3 py-1.5 rounded-full border text-[11px] font-bold uppercase transition-all",
                        language === lang.code
                          ? "bg-neon-cyan text-dark-bg border-neon-cyan"
                          : "bg-white/5 border-glass-border text-white/60"
                      )}
                    >
                      {lang.code}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Mood Selector for Mobile */}
              <motion.div
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: navLinks.length * 0.04 + 0.05 }}
                className="pt-2 flex flex-col items-center gap-2"
              >
                <span className="text-[10px] font-bold text-white/40 tracking-wider uppercase flex items-center gap-1">
                  <Palette size={10} /> Choose Mood
                </span>
                <div className="grid grid-cols-3 gap-1.5 w-full">
                  {moods.map((m) => {
                    const MoodIcon = m.icon;
                    return (
                      <button
                        key={m.code}
                        onClick={() => setMood(m.code)}
                        className={cn(
                          "flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-[10px] font-bold transition-all gap-1",
                          mood === m.code
                            ? "bg-neon-purple/20 border-neon-purple text-white"
                            : "bg-white/5 border-glass-border text-white/60"
                        )}
                      >
                        <MoodIcon size={12} className={m.color} />
                        <span>{m.label.split(" ")[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: navLinks.length * 0.04 + 0.1 }}
                className="mt-6"
              >
                <button
                  onClick={() => handleScrollTo("contact")}
                  className="w-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple px-8 py-3 text-xs font-extrabold tracking-widest text-white uppercase shadow-lg shadow-neon-cyan/20"
                >
                  {t("nav.start_project")}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
