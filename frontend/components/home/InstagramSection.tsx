"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Heart, MessageCircle, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGetInstagramPostsQuery } from "@/lib/redux/api";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const IG_LINK = "https://www.instagram.com/dilkhush.dabeli/";

const DUMMY_POSTS = [
  { id: "d1", postUrl: "https://www.instagram.com/p/DWQ_wTJD5vl/?igsh=MWZ5ZTNvdWZ4eXN5YQ==", imagePreview: "/01.jpg" },
  { id: "d2", postUrl: "https://www.instagram.com/p/DWJRWrsj_ig/?igsh=MWRydnh4amtrOXUxYg==", imagePreview: "/02.jpg" },
  { id: "d3", postUrl: "https://www.instagram.com/p/DV8ZXyWAO9n/?igsh=MTk1NjN0OGNhN3Joag==", imagePreview: "/03.jpg" },
  { id: "d4", postUrl: "https://www.instagram.com/p/DUiWUqfgnvg/?igsh=YmFjOXE1ZDdkam9i", imagePreview: "/04.jpg" },
  { id: "d5", postUrl: "https://www.instagram.com/p/DS2JbzfgQfc/?igsh=ODFjMDQ5eHpyb3B5", imagePreview: "/05.jpg" },
  { id: "d6", postUrl: "https://www.instagram.com/p/DR4VFL0jCs4/?igsh=a2RuZzFvZjczbDlx", imagePreview: "/06.jpg" },
];

export function InstagramSection() {
  const { data: instagramPosts = [], isLoading } = useGetInstagramPostsQuery();
  
  const posts = React.useMemo(() => {
    const fetchedPosts = instagramPosts.filter((p: any) => p.isVisible);
    return fetchedPosts.length > 0 ? fetchedPosts.slice(0, 6) : DUMMY_POSTS;
  }, [instagramPosts]);

  return (
    <section className="py-24 bg-brand-bg relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative">
        <header className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 text-brand-orange font-black uppercase tracking-widest text-sm"
            >
              <InstagramIcon className="w-5 h-5" />
              Join the Dabeli Cult
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-heading font-black text-brand-maroon leading-[0.9] uppercase italic"
            >
              Meme-O-<span className="text-brand-orange">Graphy</span>
            </motion.h2>
            <p className="text-brand-text/60 font-medium text-lg">
              Follow us @dilkhush.dabeli for your daily dose of spice, crunch, and relatable hunger.
            </p>
          </div>
          <motion.a
            href={IG_LINK}
            target="_blank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-maroon text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm shadow-2xl shadow-brand-maroon/20"
          >
            Follow on IG
          </motion.a>
        </header>

        {isLoading ? (
          <div className="h-64 flex items-center justify-center font-black text-brand-maroon/10 uppercase tracking-widest">Loading Feed...</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {posts.map((post, i) => {
              // Ensure URL is correctly formatted for embed
              const embedUrl = post.postUrl.split("?")[0].replace(/\/$/, "") + "/embed";

              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, scale: 0.9, rotate: (i % 2 === 0 ? -1 : 1) * 2 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: (i % 2 === 0 ? -1 : 1) * 1 }}
                  whileHover={{ scale: 1.02, rotate: 0, zIndex: 10 }}
                  className="relative group bg-white shadow-xl shadow-brand-maroon/5 transition-all duration-500 overflow-hidden rounded-xl"
                >
                  <iframe
                    src={embedUrl}
                    className="w-full aspect-[4/5] md:aspect-square pointer-events-auto"
                    frameBorder="0"
                    scrolling="no"
                    allowTransparency={true}
                    allow="encrypted-media"
                  />
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Floating Taglines */}
        <div className="mt-24 overflow-hidden py-10 border-y-2 border-brand-maroon/5 rotate-1">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap gap-12 text-6xl md:text-9xl font-heading font-black text-brand-maroon/5 uppercase"
          >
            <span>Dabeli is Emotion • Katchi Dabeli • Original Taste of Kutch • Dilkhush Forever • Kutch Special • Original Crust •</span>
            <span>Dabeli is Emotion • Katchi Dabeli • Original Taste of Kutch • Dilkhush Forever • Kutch Special • Original Crust •</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
