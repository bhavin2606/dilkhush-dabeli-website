"use client";

import React from "react";
import { Category } from "@/types";
import { cn } from "@/lib/utils";
import { 
  Soup, 
  ChefHat, 
  Flame, 
  UtensilsCrossed, 
  Package, 
  Beer, 
  Box 
} from "lucide-react";

interface CategorySidebarProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "Regular Dabeli": <Soup className="w-5 h-5" />,
  "Cheese Dabeli": <ChefHat className="w-5 h-5" />,
  "Butter Dabeli": <Flame className="w-5 h-5" />,
  "Jumbo Dabeli": <UtensilsCrossed className="w-5 h-5" />,
  "Party Orders": <Package className="w-5 h-5" />,
  "Drinks": <Beer className="w-5 h-5" />,
  "Raw Materials": <Box className="w-5 h-5" />
};

export function CategorySidebar({ categories, activeCategory, onCategoryChange }: CategorySidebarProps) {
  return (
    <div className="w-full md:w-64 space-y-2">
      <h3 className="font-heading font-black text-brand-maroon uppercase tracking-wider mb-6 text-sm">Categories</h3>
      <div className="flex md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all whitespace-nowrap md:w-full",
              activeCategory === category
                ? "bg-brand-maroon text-brand-yellow shadow-lg shadow-brand-maroon/20 scale-105 z-10"
                : "bg-white text-brand-text/60 hover:bg-brand-yellow/20 hover:text-brand-maroon"
            )}
          >
            <span className={cn(
               "w-8 h-8 rounded-xl flex items-center justify-center",
               activeCategory === category ? "bg-brand-yellow/20" : "bg-brand-bg/50"
            )}>
              {CATEGORY_ICONS[category] || <Box className="w-5 h-5" />}
            </span>
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
