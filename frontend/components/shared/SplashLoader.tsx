"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function SplashLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.1,
            filter: "blur(20px)",
            transition: { duration: 0.8, ease: "circOut" }
          }}
          className="fixed inset-0 z-[100] bg-brand-bg flex items-center justify-center p-6"
        >
          <div className="relative flex flex-col items-center gap-12">
            <motion.div
              initial={{ scale: 0.5, opacity: 0, y: 40 }}
              animate={{
                scale: 1,
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 1,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="relative w-56 h-56 md:w-72 md:h-72"
            >
              <img
                src="/logo_plane.png"
                alt="Dilkhush Dabeli Logo"
                className="w-full h-full object-contain filter drop-shadow-[0_0_60px_rgba(255,165,0,0.2)]"
              />

              {/* Spinning Glow Effect */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-20%] border-2 border-dashed border-brand-orange/20 rounded-full"
              />
            </motion.div>

            <div className="flex flex-col items-center gap-6">
              <div className="relative w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="h-full bg-gradient-to-r from-transparent via-brand-orange to-transparent"
                />
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-3"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
                <p className="text-brand-yellow font-heading font-medium tracking-[0.5em] uppercase text-[10px]">
                  Legacy Since 1990
                </p>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
