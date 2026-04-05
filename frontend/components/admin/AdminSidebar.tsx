"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  MapPin, 
  Utensils, 
  HelpCircle, 
  Settings, 
  LogOut,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Instagram } from "@/components/shared/Icons";

const MASTER_LINKS = [
  { name: "Dashboard", href: "/admin/master", icon: <LayoutDashboard /> },
  { name: "All Orders", href: "/admin/master/orders", icon: <ShoppingBag /> },
  { name: "Branches", href: "/admin/master/branches", icon: <MapPin /> },
  { name: "Products", href: "/admin/master/products", icon: <Utensils /> },
  { name: "Inquiries", href: "/admin/master/inquiries", icon: <HelpCircle /> },
  { name: "Instagram", href: "/admin/master/instagram", icon: <Instagram /> },
];

const BRANCH_LINKS = [
  { name: "Live Orders", href: "/admin/branch", icon: <ShoppingBag /> },
  { name: "POS / Billing", href: "/admin/branch/billing", icon: <ShoppingBag /> },
  { name: "Menu Status", href: "/admin/branch/menu", icon: <Utensils /> },
  { name: "Settings", href: "/admin/branch/settings", icon: <Settings /> },
];

export function AdminSidebar({ type }: { type: "master" | "branch" }) {
  const pathname = usePathname();
  const router = useRouter();
  const links = type === "master" ? MASTER_LINKS : BRANCH_LINKS;

  return (
    <div className="w-64 bg-white border-r border-brand-maroon/5 flex flex-col h-screen sticky top-0">
      <div className="p-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center font-heading font-bold text-brand-maroon text-xl group-hover:rotate-12 transition-transform">
            DD
          </div>
          <span className="font-heading font-bold text-xl text-brand-maroon">
            ADMIN <span className="text-brand-orange">{type === "master" ? "MASTER" : "BRANCH"}</span>
          </span>
        </Link>
      </div>

      <nav className="flex-grow px-4 space-y-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center justify-between p-4 rounded-2xl font-bold transition-all group",
                isActive 
                  ? "bg-brand-maroon text-brand-yellow shadow-lg shadow-brand-maroon/20" 
                  : "text-brand-text/50 hover:bg-brand-yellow/20 hover:text-brand-maroon"
              )}
            >
              <div className="flex items-center gap-4">
                <div className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity">
                  {link.icon}
                </div>
                {link.name}
              </div>
              {isActive && <ChevronRight className="w-4 h-4" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-brand-maroon/5">
        <Button 
          variant="ghost" 
          onClick={() => {
            router.push("/admin/login");
          }}
          className="w-full flex items-center justify-start gap-4 p-4 h-14 rounded-2xl text-red-500 font-bold hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </Button>
      </div>
    </div>
  );
}
