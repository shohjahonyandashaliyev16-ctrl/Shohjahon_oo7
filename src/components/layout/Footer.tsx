"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/ui/MagneticButton";
import { useApp } from "@/context/AppContext";

const socialLinks = [
  { label: "Telegram", href: "https://t.me/chust_uz" },
  { label: "Instagram", href: "https://instagram.com/chust.uz" },
  { label: "Behance", href: "https://behance.net/chust_uz" },
  { label: "Dribbble", href: "https://dribbble.com/chust_uz" }
];

export default function Footer() {
  const { t, language } = useApp();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  const slogans = {
    uz: "Premium vizual konseptsiyalar, raqamli mahsulotlar va kino darajasidagi sun'iy intellekt orqali yaratilgan san'at asarlarini yaratish. Brendlarni yuqori sifatli tajribalarga ko'tarish.",
    en: "Crafting premium visual concepts, digital products, and cinematic AI-generated artworks. Elevating brands into high-fidelity experiences.",
    ru: "Создание визуальных концепций премиум-класса, цифровых продуктов и кинематографических произведений искусства, созданных ИИ."
  };

  const footerLinks = {
    admin: { uz: "Admin Panel", en: "Admin Panel", ru: "Админ-панель" },
    privacy: { uz: "Maxfiylik siyosati", en: "Privacy Policy", ru: "Политика конфиденциальности" },
    terms: { uz: "Foydalanish shartlari", en: "Terms of Service", ru: "Условия использования" }
  };

  return (
    <footer className="relative mt-24 border-t border-glass-border bg-dark-card/90 py-12 md:py-16 transition-colors duration-500">
      <div className="absolute inset-0 w-full h-full bg-radial-gradient-glow opacity-30 pointer-events-none -z-10" />

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center justify-between pb-12 border-b border-glass-border">
          {/* Brand/Slogan */}
          <div>
            <div className="flex items-center gap-1.5 text-xl font-extrabold tracking-wider font-display text-white mb-3">
              <span>CHUST<span className="text-neon-cyan">.UZ</span></span>
              <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
            </div>
            <p className="text-white/40 text-xs sm:text-sm max-w-md leading-relaxed">
              {slogans[language] || slogans.en}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 md:justify-end">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1 text-sm font-semibold tracking-wider text-white/50 hover:text-white transition-colors duration-300"
              >
                <span>{social.label}</span>
                <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 text-xs text-white/30 tracking-wider">
          <p>© {currentYear} CHUST.UZ. {t("footer.copyright")} {t("footer.rights")}</p>

          <div className="flex items-center gap-6">
            <Link href="/admin/dashboard" className="hover:text-white transition-colors duration-300 cursor-pointer">
              {footerLinks.admin[language] || footerLinks.admin.en}
            </Link>
            <span className="hover:text-white transition-colors duration-300 cursor-pointer">
              {footerLinks.privacy[language] || footerLinks.privacy.en}
            </span>
            <span className="hover:text-white transition-colors duration-300 cursor-pointer">
              {footerLinks.terms[language] || footerLinks.terms.en}
            </span>
            
            {/* Scroll to Top */}
            <Magnetic range={30} strength={0.4}>
              <button
                onClick={handleScrollToTop}
                className="flex items-center justify-center h-10 w-10 rounded-full border border-glass-border bg-white/5 text-white/60 hover:text-white hover:border-white/20 transition-all"
                aria-label="Scroll to top"
              >
                <ArrowUp size={16} />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  );
}
