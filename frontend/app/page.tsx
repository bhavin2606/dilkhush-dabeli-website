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

      {/* Showcase / Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-brand-bg">
        {/* Abstract Backgrounds */}
        <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/4 -right-1/4 w-[1000px] h-[1000px] bg-brand-yellow rounded-full blur-[150px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.05, 0.1, 0.05],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-1/4 -left-1/4 w-[800px] h-[800px] bg-brand-orange rounded-full blur-[120px]"
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-20 space-y-6">

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={isReady ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-8xl font-heading font-black text-brand-maroon leading-[0.9] uppercase italic pt-10"
            >
              THE LEGENDARY <br />
              <span className="text-brand-orange drop-shadow-[0_4px_0_#4a0404]">TASTE OF</span> KATCHI DABELI
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={isReady ? { opacity: 1, width: "100%" } : {}}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-1 bg-brand-maroon/10 max-w-xs mx-auto rounded-full overflow-hidden"
            >
              <motion.div
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="h-full bg-brand-orange w-1/3"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isReady ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-brand-text/60 max-w-2xl mx-auto font-medium italic"
            >
              Experience the authentic essence of Kutch. We're refining our digital home to match our legendary flavors since 1990.
              <span className="text-brand-maroon block mt-4 font-bold tracking-widest uppercase text-sm not-italic opacity-50">Full Digital Experience Coming Soon</span>
            </motion.p>
          </div>

          {/* Staggered Image Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 pb-20">
            {SHOWCASE_ITEMS.map((item, index) => (
              <ShowcaseCard key={index} item={item} index={index} isReady={isReady} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isReady ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col items-center gap-8 py-20 border-t border-brand-maroon/5 mt-20"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="relative w-20 h-20">
                <Image src="/logo_plane.png" alt="Dilkhush Logo" fill className="object-contain" />
              </div>
              <div className="text-center">
                <h2 className="text-4xl font-heading font-black text-brand-maroon uppercase tracking-tighter italic">Dilkhush Dabeli</h2>
                <p className="text-brand-text/40 font-bold uppercase tracking-[0.4em] text-xs mt-1">Est. 1990 • Kutch Heritage</p>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "bg-brand-maroon hover:bg-brand-orange text-white rounded-2xl px-10 h-14 font-black shadow-2xl shadow-brand-maroon/20 group uppercase tracking-widest text-sm"
                  )}
                >
                  Franchise Inquiry
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/menu"
                  className={cn(
                    buttonVariants({ size: "lg", variant: "outline" }),
                    "border-brand-maroon/10 bg-white text-brand-maroon hover:bg-brand-maroon hover:text-white rounded-2xl px-10 h-14 font-black uppercase tracking-widest text-sm"
                  )}
                >
                  View Full Menu
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <InstagramSection />
      <Footer />
    </main>
  );
}

const SHOWCASE_ITEMS = [
  { img: "/01.jpg", title: "The Original", category: "Katchi Dabeli", desc: "Our signature blend of 22 secret spices and fresh pomegranate." },
  { img: "/02.jpg", title: "Classic Crunch", category: "Katchi Dabeli", desc: "Perfectly roasted peanuts meet our buttery ladi pav." },
  { img: "/03.jpg", title: "Soul of Kutch", category: "Katchi Dabeli", desc: "Authentic recipe passed down through generations." },
  { img: "/04.jpg", title: "Cheesy Colegian", category: "Colegian", desc: "A modern twist with extra cheese and our special masala." },
  { img: "/05.jpg", title: "Masala Colegian", category: "Colegian", desc: "Spiced to perfection for those who love an extra kick." },
  { img: "/06.jpg", title: "Cold Chaas", category: "Refreshment", desc: "Refreshing buttermilk with freshly ground cumin and coriander." },
];

function ShowcaseCard({ item, index, isReady }: { item: any, index: number, isReady: boolean }) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, index % 2 === 0 ? -100 : 100]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 100, scale: 0.9 }}
      animate={isReady ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ 
        duration: 0.8, 
        delay: 0.4 + (index * 0.1),
        type: "spring",
        stiffness: 50,
        damping: 15
      }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] bg-white p-4 shadow-2xl shadow-brand-maroon/5 border border-brand-maroon/5 group-hover:border-brand-orange/20 transition-colors">
        <div className="relative w-full h-full overflow-hidden rounded-[30px]">
          <Image
            src={item.img}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Content Overlay */}
        <div className="absolute bottom-10 left-10 right-10 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
          <p className="text-brand-orange text-[10px] font-black uppercase tracking-[0.3em] mb-2">{item.category}</p>
          <h3 className="text-white text-3xl font-heading font-black uppercase italic leading-none">{item.title}</h3>
          <p className="text-white/60 text-sm mt-3 line-clamp-2 italic">{item.desc}</p>
        </div>

        {/* Category Badge (Visible) */}
        <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-lg border border-brand-maroon/5 group-hover:bg-brand-orange group-hover:text-white transition-all duration-500">
          <span className="text-[10px] font-black uppercase tracking-widest">{item.category}</span>
        </div>
      </div>
    </motion.div>
  );
}
