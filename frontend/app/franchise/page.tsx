"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { CheckCircle2, Store, TrendingUp, Handshake, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { useCreateInquiryMutation } from "@/lib/redux/api";

export default function FranchisePage() {
  const [createInquiry] = useCreateInquiryMutation();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    investment: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createInquiry({
        ...formData,
        investmentRange: formData.investment,
        status: "PENDING"
      }).unwrap();
      toast.success("Thank you for your inquiry! Our team will contact you shortly.");
      setFormData({ name: "", phone: "", city: "", investment: "", message: "" });
    } catch (error) {
      toast.error("Failed to send inquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />
      
      <section className="py-24 container mx-auto px-4 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-heading font-black text-brand-maroon uppercase leading-tight">
                JOIN THE <br />
                <span className="text-brand-orange">DILKHUSH FAMILY</span>
              </h1>
              <p className="text-xl text-brand-maroon/70 max-w-2xl font-medium">
                Join the family that&apos;s been serving Kutch&apos;s most loved Katchi Dabeli for over 30 years.
              </p>
              <p className="text-lg text-brand-text/70 leading-relaxed max-w-lg">
                We are looking for passionate partners to help us spread the authentic 
                taste of Katchi Dabeli across the country. Grow with a brand that 
                customers already love.
              </p>
            </div>

            <div className="grid gap-6">
              <BenefitItem 
                icon={<Store className="w-6 h-6" />}
                title="Proven Business Model"
                description="Benefit from our 30+ years of operational experience and brand recognition."
              />
              <BenefitItem 
                icon={<TrendingUp className="w-6 h-6" />}
                title="High ROI"
                description="Low investment with high-margin products designed for mass appeal."
              />
              <BenefitItem 
                icon={<Handshake className="w-6 h-6" />}
                title="Complete Support"
                description="From site selection to kitchen layout and staff training, we guide you all the way."
              />
            </div>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-brand-maroon/5 border border-brand-maroon/5"
          >
            <h2 className="text-4xl font-heading font-black text-brand-maroon uppercase mb-8">Why Partner With Us?</h2>
            <p className="text-lg text-brand-text/70 leading-relaxed mb-8">
              Dilkhush Dabeli isn&apos;t just a business; it&apos;s a legacy of flavour from Kutch. 
              When you partner with us, you get access to our secret masala, 
              proven business model, and a brand name that resonates with quality and trust.
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                   id="name" 
                   required
                   placeholder="Enter your name" 
                   className="h-12 rounded-xl border-brand-maroon/10 focus:border-brand-orange"
                   value={formData.name}
                   onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input 
                     id="phone" 
                     required
                     placeholder="9876543210" 
                     className="h-12 rounded-xl border-brand-maroon/10 focus:border-brand-orange"
                     value={formData.phone}
                     onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">Preferred City</Label>
                  <Input 
                     id="city" 
                     required
                     placeholder="e.g. Surat, Valsad" 
                     className="h-12 rounded-xl border-brand-maroon/10 focus:border-brand-orange"
                     value={formData.city}
                     onChange={(e) => setFormData({...formData, city: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="investment">Investment Range</Label>
                <Select value={formData.investment} onValueChange={(v: any) => setFormData({...formData, investment: v})} required>
                  <SelectTrigger className="h-12 rounded-xl border-brand-maroon/10">
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5-10L">5 - 10 Lakhs</SelectItem>
                    <SelectItem value="10-20L">10 - 20 Lakhs</SelectItem>
                    <SelectItem value="20L+">Above 20 Lakhs</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Anything else you&apos;d like to share?</Label>
                <textarea 
                   id="message"
                   className="w-full min-h-[120px] p-4 bg-white rounded-xl border border-brand-maroon/10 focus:border-brand-orange outline-none transition-colors"
                   placeholder="Your questions or comments..."
                   value={formData.message}
                   onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-14 bg-brand-maroon hover:bg-brand-orange text-white rounded-full font-bold text-lg shadow-lg shadow-brand-maroon/20 flex items-center justify-center gap-3"
              >
                {loading ? "Sending..." : "Send Inquiry"}
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function BenefitItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange flex-shrink-0">
        {icon}
      </div>
      <div className="space-y-1">
        <h4 className="font-bold text-brand-text text-xl">{title}</h4>
        <p className="text-brand-text/50 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
