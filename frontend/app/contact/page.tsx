"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MapPin, Phone, MessageSquare, Mail, Globe, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCreateInquiryMutation, useGetBranchesQuery } from "@/lib/redux/api";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

import { ComingSoon } from "@/components/shared/ComingSoon";

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />
      <ComingSoon pageName="CONTACT US" />
      <Footer />
    </main>
  );
}

function SocialItem({ icon, name, href }: { icon: React.ReactNode, name: string, href: string }) {
  return (
    <a 
      href={href}
      className="flex flex-col items-center gap-4 group"
    >
      <div className="w-16 h-16 rounded-3xl bg-brand-bg/10 flex items-center justify-center group-hover:bg-brand-orange group-hover:scale-110 transition-all text-white">
        <div className="w-8 h-8">
          {icon}
        </div>
      </div>
      <span className="font-bold text-sm uppercase tracking-widest">{name}</span>
    </a>
  );
}
