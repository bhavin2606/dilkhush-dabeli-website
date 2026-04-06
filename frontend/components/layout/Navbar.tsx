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
import Image from "next/image";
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
        <Link href="/" className="flex items-center group">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-24 h-24 md:w-32 md:h-32 -my-4"
          >
            <Image
              src="/logo_plane.png"
              alt="Dilkhush Dabeli"
              fill
              className="object-contain"
              priority
            />
          </motion.div>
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
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "default" }),
              "bg-brand-maroon hover:bg-brand-orange text-white rounded-full px-6 font-bold transition-all hover:scale-105 active:scale-95 h-10 uppercase tracking-widest text-xs"
            )}
          >
            Franchise
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={() => setIsOpen(!isOpen)} className="text-brand-maroon p-2">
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
