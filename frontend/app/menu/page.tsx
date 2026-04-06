"use client";
import React, { useState, useEffect, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CategorySidebar } from "@/components/menu/CategorySidebar";
import { ProductCard } from "@/components/menu/ProductCard";
import { useLocation } from "@/lib/context/LocationContext";
import { Product } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Search, Truck, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useGetProductsQuery } from "@/lib/redux/api";

import { ComingSoon } from "@/components/shared/ComingSoon";

export default function MenuPage() {
  return (
    <main className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />
      <ComingSoon pageName="OUR MENU" />
      <Footer />
    </main>
  );
}

