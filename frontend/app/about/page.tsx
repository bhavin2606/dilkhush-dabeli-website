"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Heart, ShieldCheck, Users } from "lucide-react";

const TIMELINE = [
  { year: "1990", title: "The Humble Beginning", description: "Started as a small cart near the station with Kutch's original Katchi Dabeli recipe." },
  { year: "2005", title: "Expanding Roots", description: "Opened our second branch in the Town area to serve our growing family of customers with the same Kutch flavour." },
  { year: "2024", title: "Digital Journey", description: "Launched our online ordering platform to deliver happiness directly to your doorstep." }
];

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      {/* Hero Section */}
      <section className="py-24 bg-brand-yellow relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading font-black text-brand-maroon uppercase mb-6"
          >
            OUR STORY
          </motion.h1>
          <p className="text-xl text-brand-maroon/70 max-w-2xl mx-auto font-medium">
            A tradition of taste, a legacy of love. The original Katchi Dabeli from Kutch since 1990.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl z-10 border-8 border-white">
                <Image
                  src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800&auto=format&fit=crop"
                  alt="Our Founder"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-orange rounded-2xl -z-0 rotate-12" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-maroon rounded-full -z-0" />
            </div>

            <div className="space-y-8">
              <h2 className="text-4xl font-heading font-black text-brand-maroon uppercase">More Than Just Food</h2>
              <p className="text-lg text-brand-text/70 leading-relaxed">
                At Dilkhush Dabeli, we believe that food is a universal language of happiness.
                For over three decades, we have been crafting the perfect Katchi Dabeli, bringing
                the authentic taste of Kutch with sweet, spicy, and tangy notes that linger on your palate.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Heart className="w-8 h-8 text-brand-orange" />
                  <h4 className="font-bold text-brand-maroon">Made with Love</h4>
                  <p className="text-sm text-brand-text/60">Every ingredient is handpicked for quality.</p>
                </div>
                <div className="space-y-2">
                  <ShieldCheck className="w-8 h-8 text-brand-orange" />
                  <h4 className="font-bold text-brand-maroon">Authentic Recipe</h4>
                  <p className="text-sm text-brand-text/60">Our spices are blended in-house weekly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-brand-text text-brand-bg">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-heading font-black text-center text-brand-yellow uppercase mb-20">The Dilkhush Timeline</h2>
          <div className="max-w-4xl mx-auto space-y-12">
            {TIMELINE.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex flex-col md:flex-row gap-8 items-start"
              >
                <div className="text-4xl font-heading font-black text-brand-orange md:w-32 flex-shrink-0">{item.year}</div>
                <div className="bg-brand-bg/5 p-8 rounded-3xl border border-brand-bg/10 flex-grow">
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-brand-bg/60 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-brand-yellow/20 rounded-full flex items-center justify-center mx-auto text-brand-maroon">
              <Users className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-brand-maroon">Kutch Heritage</h3>
            <p className="text-brand-text/60">We are proud to bring Kutch&apos;s vibrant food culture to your plate.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-brand-yellow/20 rounded-full flex items-center justify-center mx-auto text-brand-maroon">
              <Clock className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-brand-maroon">Consistent Quality</h3>
            <p className="text-brand-text/60">The same great taste you fell in love with in 1990.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-brand-yellow/20 rounded-full flex items-center justify-center mx-auto text-brand-maroon">
              <Sparkles className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-brand-maroon">Pure Happiness</h3>
            <p className="text-brand-text/60">Our goal is to put a smile on every customer&apos;s face.</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" />
    </svg>
  );
}
