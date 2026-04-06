"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Lock, User, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

import { ComingSoon } from "@/components/shared/ComingSoon";

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen bg-brand-bg flex items-center justify-center p-4 relative overflow-hidden">
      <ComingSoon pageName="ADMIN PORTAL" />
    </main>
  );
}
