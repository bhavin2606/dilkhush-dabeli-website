"use client";

import React, { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/menu/ProductCard";
import { useGetProductsQuery } from "@/lib/redux/api";
import { Loader2, Search, Sparkles, Truck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";

export default function RawMaterialsPage() {
  const { data: products = [], isLoading } = useGetProductsQuery(true);
  const [searchQuery, setSearchQuery] = useState("");

  const rawMaterials = useMemo(() => {
    return products.filter((p: any) => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  return (
    <main className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-brand-maroon text-brand-bg py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange opacity-20 blur-[100px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-yellow opacity-20 blur-[100px] -ml-48 -mb-48" />
        
        <div className="container mx-auto px-4 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            Direct from Bardoli
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-black uppercase leading-tight">
            TASTE OF TRADITION <br />
            <span className="text-brand-orange">IN EVERY JAR</span>
          </h1>
          <p className="max-w-2xl mx-auto text-brand-bg/60 text-lg">
            We source and blend our masalas using authentic recipes. 
            Now available to order online with pan-India shipping.
          </p>
          <div className="flex items-center justify-center gap-3 text-brand-yellow font-bold">
            <Truck className="w-6 h-6 animate-pulse" />
            SHIPPING ACROSS INDIA
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16 flex-grow">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <h2 className="text-3xl font-heading font-black text-brand-maroon uppercase">Available Products</h2>
          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30 group-focus-within:text-brand-orange transition-colors" />
            <Input 
              placeholder="Search masala, chutney..." 
              className="bg-white border-brand-maroon/10 rounded-2xl h-12 pl-12 focus:ring-brand-orange/20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {isLoading ? (
             <div className="col-span-full py-20 flex justify-center"><Loader2 className="w-12 h-12 animate-spin text-brand-maroon/20" /></div>
          ) : (
            <AnimatePresence mode="popLayout">
              {rawMaterials.map((product: any) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {!isLoading && rawMaterials.length === 0 && (
          <div className="py-32 text-center space-y-6">
            <div className="w-24 h-24 bg-brand-maroon/5 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-12 h-12 text-brand-maroon/20" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-brand-maroon">No products found</h3>
              <p className="text-brand-text/60">Try searching with a different keyword.</p>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
