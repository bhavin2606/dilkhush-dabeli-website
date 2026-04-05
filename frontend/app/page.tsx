"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LocationModal } from "@/components/shared/LocationModal";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { InstagramSection } from "@/components/home/InstagramSection";
import { Button, buttonVariants } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Clock, MapPin, Sparkles, Truck, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { SplashLoader } from "@/components/shared/SplashLoader";

export default function HomePage() {
  const [isReady, setIsReady] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen flex flex-col selection:bg-brand-orange selection:text-white overflow-x-hidden">
      <SplashLoader />
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-brand-bg py-12 md:py-24">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-brand-yellow rounded-full blur-[120px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              x: [0, 50, 0],
              opacity: [0.05, 0.1, 0.05]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-brand-orange rounded-full blur-[100px]"
          />
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* Text Content */}
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isReady ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-md border border-brand-maroon/5 px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest text-brand-maroon shadow-2xl shadow-brand-maroon/5"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-orange"></span>
              </span>
              Est. 1990 • The Original Taste
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={isReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.9 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.3,
                  type: "spring",
                  stiffness: 100,
                  damping: 10
                }}
                className="text-6xl md:text-9xl font-heading font-black text-brand-maroon leading-[0.85] uppercase italic"
              >
                CRUNCH <br />
                <span className="text-brand-orange drop-shadow-[0_5px_0_theme(colors.brand-maroon)]">SPICE</span> <br />
                REPEA<span className="text-brand-yellow drop-shadow-[0_5px_0_theme(colors.brand-maroon)]">T</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl text-brand-text/60 max-w-lg leading-relaxed font-medium"
            >
              Serving Kutch&apos;s legendary Katchi Dabeli with a secret spice blend that&apos;s been winning hearts for over three decades.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-wrap gap-6 pt-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/menu"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "bg-brand-maroon hover:bg-brand-orange text-white rounded-2xl px-12 h-16 text-xl font-black shadow-2xl shadow-brand-maroon/30 group uppercase tracking-widest"
                  )}
                >
                  Order Now
                  <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/menu"
                  className={cn(
                    buttonVariants({ size: "lg", variant: "outline" }),
                    "border-brand-maroon/10 bg-white text-brand-maroon hover:bg-brand-maroon hover:text-white rounded-2xl px-12 h-16 text-xl font-black uppercase tracking-widest"
                  )}
                >
                  Menu
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -20 }}
              animate={isReady ? { opacity: 1, scale: 1, rotate: -5 } : { opacity: 0, scale: 0, rotate: -20 }}
              transition={{ 
                duration: 1.2, 
                delay: 0.4,
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              className="relative z-10 w-full max-w-[550px] mx-auto aspect-square rounded-[60px] bg-brand-yellow p-12 shadow-2xl shadow-brand-maroon/10 overflow-hidden group"
            >
              <motion.div
                animate={{
                  y: [0, -30, 0],
                  rotate: [-5, 5, -5]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full h-full"
              >
                <Image
                  src="/professional_dabeli_hero.jpg"
                  alt="Dilkhush Dabeli"
                  fill
                  style={{ maskImage: "radial-gradient(circle, black 50%, transparent 100%)" }}
                  className="object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.4)] group-hover:scale-110 transition-transform duration-1000 rounded-[60px]"
                  priority
                />
              </motion.div>

              {/* Decorative elements inside card */}
              <div className="absolute top-0 right-0 p-8 opacity-20">
                <Sparkles className="w-20 h-20 text-brand-maroon" />
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={isReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
              transition={{ 
                duration: 1, 
                delay: 0.8,
                type: "spring",
                stiffness: 100,
                damping: 20
              }}
              className="absolute -top-10 -right-10 bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-brand-maroon/5 flex items-center gap-4 z-20 hover:scale-110 transition-transform cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-orange flex items-center justify-center text-white">
                <Play className="w-6 h-6 fill-white" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-brand-text/40 font-black uppercase tracking-widest">Watch Story</div>
                <div className="text-lg font-heading font-black text-brand-maroon uppercase">Making Video</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={isReady ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
              transition={{ 
                duration: 1, 
                delay: 1,
                type: "spring",
                stiffness: 100,
                damping: 20
              }}
              className="absolute -bottom-10 -left-10 bg-brand-maroon p-8 rounded-[40px] shadow-2xl z-20"
            >
              <div className="text-center italic">
                <div className="text-4xl font-heading font-black text-brand-yellow leading-none">1M+</div>
                <div className="text-[10px] text-white/60 font-bold uppercase tracking-[0.2em] mt-1 line-clamp-1">Happy Smiles</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-20 bg-brand-bg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Clock className="w-8 h-8 text-brand-orange" />}
              title="Since 1990"
              description="Over 3 decades of serving authentic Katchi taste."
            />
            <FeatureCard
              icon={<MapPin className="w-8 h-8 text-brand-orange" />}
              title="2 Branches"
              description="Conveniently located in Station and Town areas."
            />
            <FeatureCard
              icon={<Sparkles className="w-8 h-8 text-brand-orange" />}
              title="Fresh Daily"
              description="Every Dabeli is made with freshly prepared masala."
            />
            <FeatureCard
              icon={<Truck className="w-8 h-8 text-brand-orange" />}
              title="Bulk Orders"
              description="Available for parties, events and catering."
            />
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 bg-brand-text text-brand-bg overflow-hidden">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop"
                alt="Our Heritage"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-yellow rounded-3xl -z-10 rotate-12" />
          </div>

          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-heading font-black uppercase text-brand-yellow leading-tight">
              A LEGACY OF FLAVOUR <br />
              FROM THE HEART OF KUTCH
            </h2>
            <p className="text-lg text-brand-bg/70 leading-relaxed">
              Dilkhush Dabeli started as a small cart in 1990 with a simple mission:
              to serve the best Katchi Dabeli in Kutch using grandmother&apos;s secret spice recipe.
              Today, we are a beloved household name, known for our consistency,
              quality, and that unmistakable &quot;Dilkhush&quot; smile we leave on our customers&apos; faces.
            </p>
            <Link
              href="/about"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "border-brand-yellow text-brand-yellow hover:bg-brand-yellow hover:text-brand-maroon rounded-full px-8 h-14 text-lg font-bold inline-flex items-center"
              )}
            >
              Read Our Story
            </Link>
          </div>
        </div>
      </section>

      <InstagramSection />
      <Footer />
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="p-8 bg-white rounded-3xl border border-brand-maroon/5 shadow-xl shadow-brand-maroon/5 space-y-4 text-center"
    >
      <div className="w-16 h-16 mx-auto bg-brand-bg rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-heading font-bold text-brand-maroon">{title}</h3>
      <p className="text-brand-text/60">{description}</p>
    </motion.div>
  );
}
