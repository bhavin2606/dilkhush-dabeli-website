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

export default function MenuPage() {
  const { selectedCity } = useLocation();
  const { data: products = [], isLoading: loading } = useGetProductsQuery(undefined);
  const [activeCategory, setActiveCategory] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const uniqueCats = Array.from(new Set(products.map((p: any) => p.category?.name || "Uncategorized"))) as string[];
    return uniqueCats;
  }, [products]);

  // Set initial active category
  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0]);
    }
  }, [categories, activeCategory]);

  const filteredCategories = useMemo(() => {
    if (selectedCity === "Other") {
      // Only show categories that have at least one raw material
      return categories.filter(cat =>
        products.some(p => p.category?.name === cat && p.isRawMaterial)
      );
    }
    return categories;
  }, [categories, products, selectedCity]);

  // Adjust active category if it becomes unavailable
  useEffect(() => {
    if (filteredCategories.length > 0 && !filteredCategories.includes(activeCategory)) {
      setActiveCategory(filteredCategories[0]);
    }
  }, [filteredCategories, activeCategory]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = product.category?.name === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      // If "Other" city, only show raw materials
      if (selectedCity === "Other" && !product.isRawMaterial) return false;

      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery, selectedCity]);

  return (
    <main className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      {/* Header Section */}
      <div className="bg-brand-yellow pt-12 pb-24">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-heading font-black text-brand-maroon uppercase">
            {selectedCity === "Other" ? "India-Wide Delivery" : "FRESH & DELICIOUS"}
          </h1>
          <p className="text-brand-maroon/70 font-medium max-w-2xl mx-auto">
            {selectedCity === "Other"
              ? "We ship our famous Dilkhush Dabeli Masalas and Chutneys across India! Order now to taste the tradition at home."
              : "Authentic Katchi Dabeli delivered fresh to your doorstep. The original Kutch taste in every bite."}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 -mt-12 pb-24">
        {selectedCity === "Other" && (
          <div className="bg-brand-orange text-white p-4 rounded-3xl mb-8 flex items-center justify-center gap-3 shadow-lg">
            <Truck className="w-6 h-6 animate-bounce" />
            <span className="font-bold uppercase tracking-wider">Fast Shipping Across India!</span>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          {!loading && (
            <CategorySidebar
              categories={filteredCategories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          )}

          {/* Product Grid */}
          <div className="flex-grow space-y-8">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30 group-focus-within:text-brand-orange transition-colors" />
              <Input
                placeholder="Search for dabeli, drinks, masala..."
                className="bg-white border-brand-maroon/10 rounded-2xl h-14 pl-12 text-lg focus:ring-brand-orange/20"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {loading ? (
              <div className="py-20 flex justify-center"><Loader2 className="w-12 h-12 animate-spin text-brand-maroon/20" /></div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))
                  ) : (
                    <div className="col-span-full py-20 bg-white/50 rounded-3xl border-2 border-dashed border-brand-maroon/10 flex flex-col items-center justify-center space-y-4">
                      <Package className="w-16 h-16 text-brand-text/10" />
                      <p className="text-brand-maroon/40 font-bold uppercase tracking-widest">No products found</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

