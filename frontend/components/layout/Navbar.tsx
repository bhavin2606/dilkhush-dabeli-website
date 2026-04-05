"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingCart, MapPin } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useLocation } from "@/lib/context/LocationContext";
import { useCart } from "@/lib/context/CartContext";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { CartDrawer } from "@/components/cart/CartDrawer";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Products", href: "/raw-materials" },
  { name: "About", href: "/about" },
  { name: "Franchise", href: "/franchise" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { selectedBranch, setIsLocationModalOpen } = useLocation();
  const { cart } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-brand-bg/80 backdrop-blur-md shadow-sm py-2"
          : "bg-brand-bg py-4"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center font-heading font-bold text-brand-maroon text-xl group-hover:rotate-12 transition-transform">
            DD
          </div>
          <span className="font-heading font-bold text-2xl text-brand-maroon tracking-tight">
            DILKHUSH <span className="text-brand-orange">DABELI</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "font-medium transition-colors hover:text-brand-orange",
                pathname === link.href ? "text-brand-orange" : "text-brand-text"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          {selectedBranch ? (
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-2 text-sm font-bold text-brand-maroon bg-brand-yellow/20 px-4 py-2 rounded-full border border-brand-yellow/30 hover:bg-brand-yellow/30 transition-all cursor-pointer group shadow-sm"
            >
              <MapPin className="w-4 h-4 text-brand-orange group-hover:scale-110 transition-transform" />
              <span>{selectedBranch.name}</span>
              <span className="text-[10px] uppercase tracking-tighter opacity-40 group-hover:opacity-100 transition-opacity bg-brand-maroon/5 px-2 py-0.5 rounded-full ml-1">Change</span>
            </button>
          ) : (
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-2 text-sm font-bold text-brand-orange bg-brand-orange/10 px-4 py-2 rounded-full border border-brand-orange/20 hover:bg-brand-orange/20 transition-all cursor-pointer group shadow-sm"
            >
              <MapPin className="w-4 h-4 group-hover:animate-bounce" />
              <span>Select Location</span>
            </button>
          )}
          <Link
            href="/menu"
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-brand-maroon hover:bg-brand-orange text-white rounded-full px-6 font-bold transition-all hover:scale-105 active:scale-95 h-9"
            )}
          >
            Order Now
          </Link>
          <CartDrawer />
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          {selectedBranch ? (
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-1 text-[10px] font-bold text-brand-maroon bg-brand-yellow/20 px-2 py-1 rounded-full border border-brand-yellow/30"
            >
              <MapPin className="w-3 h-3" />
              <span className="truncate max-w-[60px]">{selectedBranch.name}</span>
            </button>
          ) : (
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-1 text-[10px] font-bold text-brand-orange bg-brand-orange/10 px-2 py-1 rounded-full border border-brand-orange/20"
            >
              <MapPin className="w-3 h-3" />
              <span>Location</span>
            </button>
          )}
          <div className="relative">
            <ShoppingCart className="w-6 h-6 text-brand-maroon" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-orange text-white text-[8px] font-bold rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </div>
          <button onClick={() => setIsOpen(!isOpen)} className="text-brand-maroon">
            {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-bg border-t border-brand-maroon/10 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4 text-center">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-bold transition-colors",
                    pathname === link.href ? "text-brand-orange" : "text-brand-text"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/menu"
                onClick={() => setIsOpen(false)}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "bg-brand-maroon hover:bg-brand-orange text-white rounded-full py-6 font-bold w-full mt-2 h-auto"
                )}
              >
                Order Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
