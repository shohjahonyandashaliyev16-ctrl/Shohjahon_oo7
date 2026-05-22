"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, CheckCircle2, MessageSquareCode, ArrowRight, Send, AlertTriangle } from "lucide-react";
import Magnetic from "@/components/ui/MagneticButton";
import GlowCard from "@/components/ui/GlowCard";
import { useApp } from "@/context/AppContext";

const socialLinks = [
  { label: "Telegram", handle: "@chust_uz", href: "https://t.me/chust_uz", color: "text-[#0088cc]" },
  { label: "Instagram", handle: "@chust.uz", href: "https://instagram.com/chust.uz", color: "text-[#e1306c]" },
  { label: "Behance", handle: "be.net/chust_uz", href: "https://behance.net/chust_uz", color: "text-[#0057ff]" },
  { label: "Dribbble", handle: "dribbble.com/chust_uz", href: "https://dribbble.com/chust_uz", color: "text-[#ea4c89]" }
];

export default function Contact() {
  const { t, language } = useApp();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "branding", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const getValidationError = (field: string) => {
    const errorMap: Record<string, Record<string, string>> = {
      nameRequired: {
        uz: "Ism kiritilishi shart",
        en: "Name is required",
        ru: "Имя обязательно для заполнения"
      },
      emailRequired: {
        uz: "Elektron pochta kiritilishi shart",
        en: "Email is required",
        ru: "Email обязателен для заполнения"
      },
      emailInvalid: {
        uz: "Yaroqsiz elektron pochta manzili",
        en: "Invalid email address",
        ru: "Некорректный адрес электронной почты"
      },
      messageRequired: {
        uz: "Xabar kiritilishi shart",
        en: "Message is required",
        ru: "Сообщение обязательно для заполнения"
      }
    };
    return errorMap[field]?.[language] || errorMap[field]?.en;
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      tempErrors.name = getValidationError("nameRequired");
    }
    if (!formData.email.trim()) {
      tempErrors.email = getValidationError("emailRequired");
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      tempErrors.email = getValidationError("emailInvalid");
    }
    if (!formData.message.trim()) {
      tempErrors.message = getValidationError("messageRequired");
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    // Simulate API request delay
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "branding", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-dark-bg overflow-hidden transition-colors duration-500">
      {/* Background glow node */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-neon-purple/5 blur-[150px] pointer-events-none -z-10" />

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
            <MessageSquareCode size={16} className="text-neon-cyan" />
            <span className="text-xs font-bold tracking-widest uppercase text-neon-cyan">
              {t("contact.heading_pre")}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-extrabold font-display uppercase tracking-tight text-white"
          >
            {t("contact.heading")}
          </motion.h2>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Info & Socials (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold font-display uppercase tracking-wider text-white">
                {t("contact.touch_title")}
              </h3>
              <p className="text-sm text-white/50 leading-relaxed font-light">
                {t("contact.subtitle")}
              </p>
            </div>

            {/* Email link with card */}
            <div className="border border-glass-border bg-glass-bg/15 rounded-2xl p-5 flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan">
                <Mail size={18} />
              </div>
              <div>
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-wider block">
                  {t("contact.touch_desc")}
                </span>
                <a href="mailto:hello@chust.uz" className="text-sm font-semibold text-white hover:text-neon-cyan transition-colors">
                  hello@chust.uz
                </a>
              </div>
            </div>

            {/* Social Grid List */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white/30 uppercase tracking-widest block mb-4">
                {t("contact.socials_title")}
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border border-glass-border bg-glass-bg/20 hover:border-white/20 rounded-xl p-4 flex flex-col justify-between h-[100px] transition-all duration-300"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-white/70 group-hover:text-white transition-colors">
                        {social.label}
                      </span>
                      <ArrowRight size={12} className="text-white/30 -rotate-45 group-hover:rotate-0 group-hover:text-neon-cyan transition-all duration-300" />
                    </div>
                    <span className="text-[11px] font-mono text-white/40 group-hover:text-white/60 transition-colors">
                      {social.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Form Wrapper (7 cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <GlowCard glowColor="rgba(189, 0, 255, 0.08)" className="border-neon-purple/15 p-6 sm:p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      
                      {/* Name input */}
                      <div className="relative">
                        <label className="text-[10px] font-bold text-white/55 uppercase tracking-widest block mb-2">
                          {t("contact.field_name")}
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder={language === "uz" ? "Masalan: Alisher Qodirov" : language === "ru" ? "Например: Алекс Картер" : "e.g. Alex Carter"}
                          className={`w-full rounded-xl border px-4 py-3 text-xs bg-dark-bg/50 text-white placeholder-white/20 focus:outline-none transition-all duration-300 ${
                            errors.name ? "border-red-500/50 focus:border-red-500" : "border-glass-border focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.05)]"
                          }`}
                        />
                        {errors.name && (
                          <div className="flex items-center gap-1 mt-1.5 text-[10px] text-red-400 font-medium">
                            <AlertTriangle size={10} />
                            <span>{errors.name}</span>
                          </div>
                        )}
                      </div>

                      {/* Email input */}
                      <div className="relative">
                        <label className="text-[10px] font-bold text-white/55 uppercase tracking-widest block mb-2">
                          {t("contact.field_email")}
                        </label>
                        <input
                          type="text"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. alex@example.com"
                          className={`w-full rounded-xl border px-4 py-3 text-xs bg-dark-bg/50 text-white placeholder-white/20 focus:outline-none transition-all duration-300 ${
                            errors.email ? "border-red-500/50 focus:border-red-500" : "border-glass-border focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.05)]"
                          }`}
                        />
                        {errors.email && (
                          <div className="flex items-center gap-1 mt-1.5 text-[10px] text-red-400 font-medium">
                            <AlertTriangle size={10} />
                            <span>{errors.email}</span>
                          </div>
                        )}
                      </div>

                      {/* Project Subject Select */}
                      <div>
                        <label className="text-[10px] font-bold text-white/55 uppercase tracking-widest block mb-2">
                          {t("contact.field_project")}
                        </label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-glass-border px-4 py-3 text-xs bg-dark-card text-white/80 focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.05)] transition-all duration-300"
                        >
                          <option value="branding">{t("contact.select_branding")}</option>
                          <option value="ai-art">{t("contact.select_ai")}</option>
                          <option value="web">{t("contact.select_web")}</option>
                          <option value="other">{t("contact.select_other")}</option>
                        </select>
                      </div>

                      {/* Message textarea */}
                      <div className="relative">
                        <label className="text-[10px] font-bold text-white/55 uppercase tracking-widest block mb-2">
                          {t("contact.field_message")}
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder={language === "uz" ? "Loyiha doirasi, maqsadlari, muddati va vizual ko'rinishini tasvirlab bering..." : language === "ru" ? "Опишите рамки проекта, цели, сроки и видение..." : "Describe the scope, objectives, timeline, and vision..."}
                          className={`w-full rounded-xl border px-4 py-3 text-xs bg-dark-bg/50 text-white placeholder-white/20 focus:outline-none transition-all duration-300 resize-none ${
                            errors.message ? "border-red-500/50 focus:border-red-500" : "border-glass-border focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,240,255,0.05)]"
                          }`}
                        />
                        {errors.message && (
                          <div className="flex items-center gap-1 mt-1.5 text-[10px] text-red-400 font-medium">
                            <AlertTriangle size={10} />
                            <span>{errors.message}</span>
                          </div>
                        )}
                      </div>

                      {/* Submit Button */}
                      <Magnetic range={30} strength={0.2}>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full sm:w-auto relative group flex items-center justify-center gap-2 rounded-xl bg-neon-purple hover:bg-white text-white hover:text-dark-bg px-8 py-3.5 text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(189,0,255,0.15)] disabled:opacity-50"
                        >
                          <span>{submitting ? t("contact.btn_sending") : t("contact.btn_submit")}</span>
                          {!submitting && <Send size={12} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />}
                        </button>
                      </Magnetic>

                    </form>
                  </GlowCard>
                </motion.div>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <GlowCard glowColor="rgba(0, 255, 135, 0.08)" className="border-neon-green/20 p-10 text-center space-y-6">
                    <div className="mx-auto h-16 w-16 rounded-full bg-neon-green/10 border border-neon-green/20 flex items-center justify-center text-neon-green">
                      <CheckCircle2 size={32} className="animate-bounce" />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold font-display uppercase tracking-wider text-white">
                        {language === "uz" ? "Xabar yuborildi" : language === "ru" ? "Сообщение отправлено" : "Message Sent"}
                      </h3>
                      <p className="text-sm text-white/50 max-w-sm mx-auto leading-relaxed font-light">
                        {t("contact.msg_success")}
                      </p>
                    </div>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-full border border-glass-border bg-white/5 text-[10px] font-bold text-white/60 hover:text-white tracking-widest uppercase hover:border-white/20 transition-all"
                    >
                      {language === "uz" ? "Yana bir xabar yuborish" : language === "ru" ? "Отправить еще одно сообщение" : "Send Another Message"}
                    </button>
                  </GlowCard>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
