import React from "react";
import Link from "next/link";
import { Globe, MessageCircle, Share2, Info, Loader2 } from "lucide-react";
import { useGetBranchesQuery } from "@/lib/redux/api";

export function Footer() {
  const { data: branches = [], isLoading } = useGetBranchesQuery();
  return (
    <footer className="bg-brand-text text-brand-bg pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center font-heading font-bold text-brand-maroon text-xl">
                DD
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight">
                DILKHUSH <span className="text-brand-orange">DABELI</span>
              </span>
            </Link>
            <p className="text-brand-bg/70 leading-relaxed max-w-xs">
              Serving the most authentic and original Katchi Dabeli from Kutch since 1990. Pure happiness in every bite.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-brand-bg/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-brand-bg/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Share2 className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-brand-bg/10 flex items-center justify-center hover:bg-brand-orange transition-colors">
                <MessageCircle className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-xl mb-6 text-brand-yellow">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/menu" className="hover:text-brand-orange transition-colors">View Menu</Link></li>
              <li><Link href="/raw-materials" className="hover:text-brand-orange transition-colors">Shop Raw Materials</Link></li>
              <li><Link href="/about" className="hover:text-brand-orange transition-colors">Our Story</Link></li>
              <li><Link href="/franchise" className="hover:text-brand-orange transition-colors">Franchise Inquiry</Link></li>
              <li><Link href="/contact" className="hover:text-brand-orange transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Our Branches */}
          <div>
            <h4 className="font-heading font-bold text-xl mb-6 text-brand-yellow">Our Branches</h4>
            <ul className="space-y-6 text-sm">
              <li className="space-y-1 group">
                <div className="font-bold text-brand-yellow group-hover:text-brand-orange transition-colors">Sai Vihar Branch</div>
                <div className="text-brand-bg leading-relaxed">
                  Shop No- 4, Sai Vihar Residency, Opp Jalaram Mandir BSNL Office Road, Sardar Patel Marg, Bardoli, Gujarat 394601
                </div>
                <div className="text-brand-orange font-bold text-sm">08141443880</div>
              </li>

              <li className="space-y-1 group border-t border-brand-bg/10 pt-4">
                <div className="font-bold text-brand-yellow group-hover:text-brand-orange transition-colors">Seven Leaf Branch</div>
                <div className="text-brand-bg leading-relaxed">
                  Shop No B 21, Seven Leaf Arcade Dhamdod Road, Bardoli, Dhamdod Lumbha, Gujarat 394601
                </div>
                <div className="text-brand-orange font-bold text-sm">07016227626</div>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="font-heading font-bold text-xl mb-6 text-brand-yellow">Opening Hours</h4>
            <ul className="space-y-4">
              <li className="flex justify-between">
                <span className="text-brand-bg/70">Mon - Sat</span>
                <span className="font-bold">10:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-brand-bg/70">Sunday</span>
                <span className="font-bold italic text-brand-orange">Closed (Rest Day!)</span>
              </li>
            </ul>
            <div className="mt-8 p-4 bg-brand-bg/5 rounded-2xl border border-brand-bg/10">
              <p className="text-xs text-brand-bg/50 italic text-center">
                * Timings may vary on public holidays. Please call the branch to confirm.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-bg/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-bg/40">
          <p>© {new Date().getFullYear()} Dilkhush Dabeli. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-brand-bg transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-brand-bg transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
