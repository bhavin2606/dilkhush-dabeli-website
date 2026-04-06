"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ComingSoon({ pageName }: { pageName: string }) {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative mb-12"
      >
        <div className="absolute inset-0 bg-brand-yellow/20 blur-[100px] -z-10 rounded-full" />
        <img
          src="/logo_plane.png"
          alt="Dilkhush Dabeli"
          className="w-32 h-32 md:w-48 md:h-48 object-contain opacity-20 grayscale"
        />
      </motion.div>

      <div className="max-w-2xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-brand-orange/10 px-4 py-1.5 rounded-full border border-brand-orange/20"
        >
          <Sparkles className="w-4 h-4 text-brand-orange" />
          <span className="text-[10px] font-black uppercase tracking-widest text-brand-orange">Coming Soon</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl md:text-6xl font-heading font-black text-brand-maroon uppercase italic italic leading-tight"
        >
          {pageName} IS <br />
          <span className="text-brand-orange">UNDER CRAFT</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg text-brand-text/60 font-medium"
        >
          We're mixing the perfect blend of spices for our new {pageName.toLowerCase()} experience. 
          Stay tuned for something delicious!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="pt-10"
        >
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "border-brand-maroon/10 bg-white text-brand-maroon hover:bg-brand-maroon hover:text-white rounded-2xl px-10 h-14 font-black uppercase tracking-widest text-sm group"
            )}
          >
            <ArrowLeft className="mr-3 w-5 h-5 group-hover:-translate-x-2 transition-transform" />
            Back to Showcase
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
