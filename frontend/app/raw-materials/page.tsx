"use client";

import React, { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/menu/ProductCard";
import { useGetProductsQuery } from "@/lib/redux/api";
import { Loader2, Search, Sparkles, Truck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";

import { ComingSoon } from "@/components/shared/ComingSoon";

export default function RawMaterialsPage() {
  return (
    <main className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />
      <ComingSoon pageName="OUR PRODUCTS" />
      <Footer />
    </main>
  );
}
