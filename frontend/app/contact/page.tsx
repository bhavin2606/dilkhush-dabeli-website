"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MapPin, Phone, MessageSquare, Mail, Globe, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCreateInquiryMutation, useGetBranchesQuery } from "@/lib/redux/api";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function ContactPage() {
  const [createInquiry] = useCreateInquiryMutation();
  const { data: branches = [], isLoading: isLoadingBranches } = useGetBranchesQuery();
  const [submitting, setSubmitting] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    message: ""
  });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createInquiry({
        ...contactForm,
        city: "General Inquiry",
        investmentRange: "N/A",
        status: "PENDING"
      }).unwrap();
      toast.success("Message sent successfully!");
      setContactForm({ name: "", phone: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <main className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />
      
      {/* Hero */}
      <section className="py-24 bg-brand-yellow text-center">
        <div className="container mx-auto px-4">
           <h1 className="text-5xl md:text-7xl font-heading font-black text-brand-maroon uppercase mb-6">Contact Us</h1>
           <p className="text-xl text-brand-maroon/70 font-medium max-w-xl mx-auto">
             Need help with an order? Want to say hi? Reach out to our team.
           </p>
        </div>
      </section>

      {/* Contact Form & Branches */}
      <section className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto items-start">
          {/* Branches Column */}
          <div className="space-y-8">
            <div className="space-y-4 mb-12">
               <h2 className="text-4xl font-heading font-black text-brand-maroon uppercase">Our Branches</h2>
               <p className="text-brand-text/60 font-medium">Visit us at any of our convenient locations in Bardoli.</p>
            </div>
            <div className="grid gap-8">
              {isLoadingBranches ? (
                <div className="py-10 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-maroon/20" /></div>
              ) : (
                branches.map((branch: any) => (
                  <motion.div
                    key={branch.id}
                    whileHover={{ x: 10 }}
                    className="bg-white p-6 rounded-[32px] shadow-xl shadow-brand-maroon/5 border border-brand-maroon/5 flex items-center gap-6"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange flex-shrink-0">
                      <MapPin className="w-8 h-8" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-black text-brand-maroon font-heading uppercase">{branch.name}</h3>
                      <p className="text-brand-text/50 font-bold text-[10px] tracking-widest uppercase mb-2">{branch.address}</p>
                      <div className="flex gap-4">
                         <a href={`tel:${branch.whatsapp_number || branch.phone}`} className="text-brand-orange font-bold text-sm hover:underline">{branch.whatsapp_number || branch.phone}</a>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* Form Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-brand-maroon/5 border border-brand-maroon/5"
          >
            <h2 className="text-3xl font-heading font-black text-brand-maroon uppercase mb-6 flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-brand-orange" />
              Send a Message
            </h2>
            <form onSubmit={handleContactSubmit} className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-brand-maroon/40">Full Name</label>
                    <input 
                      required
                      className="w-full h-14 px-6 bg-brand-bg rounded-2xl outline-none focus:ring-2 focus:ring-brand-orange/20 border-none font-medium"
                      placeholder="John Doe"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-brand-maroon/40">Phone</label>
                    <input 
                      required
                      className="w-full h-14 px-6 bg-brand-bg rounded-2xl outline-none focus:ring-2 focus:ring-brand-orange/20 border-none font-medium"
                      placeholder="9876543210"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                    />
                  </div>
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-brand-maroon/40">Your Message</label>
                  <textarea 
                    required
                    className="w-full min-h-[150px] p-6 bg-brand-bg rounded-2xl outline-none focus:ring-2 focus:ring-brand-orange/20 border-none font-medium resize-none"
                    placeholder="Tell us what's on your mind..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  />
               </div>
               <Button 
                 type="submit" 
                 disabled={submitting}
                 className="w-full h-16 bg-brand-maroon hover:bg-brand-orange text-white rounded-2xl font-black uppercase tracking-[0.2em] text-sm shadow-xl shadow-brand-maroon/20"
               >
                 {submitting ? "Sending..." : "Send Message"}
               </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Social Support */}
      <section className="py-24 bg-brand-maroon text-brand-bg">
        <div className="container mx-auto px-4 text-center space-y-12">
           <div className="space-y-4">
              <h2 className="text-4xl font-heading font-black uppercase text-brand-yellow">Follow the Happiness</h2>
              <p className="max-w-xl mx-auto text-brand-bg/60">
                Stay updated with our latest offers, new branch openings and party order deals.
              </p>
           </div>

           <div className="flex flex-wrap justify-center gap-8">
              <SocialItem icon={<Globe />} name="Instagram" href="#" />
              <SocialItem icon={<Share2 />} name="Facebook" href="#" />
              <SocialItem icon={<Mail />} name="Email" href="mailto:hello@dilkhushdabeli.com" />
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function SocialItem({ icon, name, href }: { icon: React.ReactNode, name: string, href: string }) {
  return (
    <a 
      href={href}
      className="flex flex-col items-center gap-4 group"
    >
      <div className="w-16 h-16 rounded-3xl bg-brand-bg/10 flex items-center justify-center group-hover:bg-brand-orange group-hover:scale-110 transition-all text-white">
        <div className="w-8 h-8">
          {icon}
        </div>
      </div>
      <span className="font-bold text-sm uppercase tracking-widest">{name}</span>
    </a>
  );
}
