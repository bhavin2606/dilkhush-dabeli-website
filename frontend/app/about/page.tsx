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

import { ComingSoon } from "@/components/shared/ComingSoon";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />
      <ComingSoon pageName="ABOUT OUR STORY" />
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
