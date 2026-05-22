"use client";

import React, { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";
import { motion, AnimatePresence } from "framer-motion";
import CustomCursor from "@/components/ui/CustomCursor";
import StarryBackground from "@/components/ui/StarryBackground";
import { AppContextProvider, useApp } from "@/context/AppContext";

interface ClientProviderProps {
  children: React.ReactNode;
}

function PreloaderAndChildren({ children }: { children: React.ReactNode }) {
  const { t } = useApp();
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Lock scroll on body while loading
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isLoading]);

  useEffect(() => {
    // Fast progress simulator
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500); // soft exit delay
          return 100;
        }
        // Increment randomly between 5 and 15%
        const increment = Math.floor(Math.random() * 10) + 6;
        return prev + increment > 100 ? 100 : prev + increment;
      });
    }, 80);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <ReactLenis root>
      {/* Dynamic Screen Preloader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ y: "-100vh", opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[99999] bg-dark-bg flex flex-col items-center justify-center text-white"
          >
            {/* Ambient grid inside loader */}
            <div className="absolute inset-0 w-full h-full bg-grid-dots opacity-40 pointer-events-none" />

            <div className="relative flex flex-col items-center gap-6 z-10">
              {/* Futuristic Spinning Rings */}
              <div className="relative h-20 w-20 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-neon-cyan animate-spin" style={{ animationDuration: "1s" }} />
                <div className="absolute inset-2 rounded-full border-b-2 border-l-2 border-neon-purple animate-pulse" />
                <span className="text-[10px] font-bold font-mono text-white/50 tracking-wider">
                  {t("preloader.init")}
                </span>
              </div>

              {/* Title & Progress indicators */}
              <div className="text-center space-y-3">
                <div>
                  <h2 className="text-lg font-black font-display tracking-widest uppercase text-white">
                    CHUST.UZ
                  </h2>
                  <p className="text-[9px] font-bold text-white/40 tracking-[0.2em] uppercase font-sans mt-1">
                    {t("preloader.subtitle")}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="h-[2px] w-32 bg-white/5 mx-auto rounded overflow-hidden border border-white/5">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                
                {/* Numeric percent counter */}
                <p className="text-[9px] font-mono tracking-widest uppercase text-neon-cyan shadow-neon-cyan/20">
                  {t("preloader.ready")} {progress}%
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Site Container */}
      <div 
        style={{ 
          opacity: isLoading ? 0 : 1, 
          visibility: isLoading ? "hidden" : "visible", 
          transition: "opacity 0.6s ease, visibility 0.6s ease" 
        }}
      >
        <CustomCursor />
        <StarryBackground />
        {children}
      </div>
    </ReactLenis>
  );
}

export default function ClientProvider({ children }: ClientProviderProps) {
  return (
    <AppContextProvider>
      <PreloaderAndChildren>{children}</PreloaderAndChildren>
    </AppContextProvider>
  );
}
