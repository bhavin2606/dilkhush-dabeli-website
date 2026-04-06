"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { CheckCircle2, Store, TrendingUp, Handshake, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { useCreateInquiryMutation } from "@/lib/redux/api";

import { ComingSoon } from "@/components/shared/ComingSoon";

export default function FranchisePage() {
  return (
    <main className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />
      <ComingSoon pageName="FRANCHISE INQUIRY" />
      <Footer />
    </main>
  );
}

function BenefitItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange flex-shrink-0">
        {icon}
      </div>
      <div className="space-y-1">
        <h4 className="font-bold text-brand-text text-xl">{title}</h4>
        <p className="text-brand-text/50 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
