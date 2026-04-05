"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Lock, User, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "master" && password === "master123") {
      toast.success("Welcome, Master Admin!");
      router.push("/admin/master");
    } else if (username === "branch" && password === "branch123") {
      toast.success("Welcome, Branch Admin!");
      router.push("/admin/branch");
    } else {
      toast.error("Invalid credentials. Try master/master123 or branch/branch123");
    }
  };

  return (
    <main className="min-h-screen bg-brand-bg flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-yellow rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="rounded-[40px] shadow-2xl border-brand-maroon/5 bg-white overflow-hidden">
          <CardHeader className="bg-brand-maroon text-brand-yellow p-8 text-center space-y-4">
             <div className="w-16 h-16 bg-brand-yellow/20 rounded-2xl flex items-center justify-center mx-auto">
                <ShieldCheck className="w-10 h-10 text-brand-yellow" />
             </div>
             <CardTitle className="text-3xl font-heading font-black uppercase tracking-tight">Admin Portal</CardTitle>
             <CardDescription className="text-brand-yellow/60 font-medium">Please enter your credentials to continue</CardDescription>
          </CardHeader>
          <CardContent className="p-8 md:p-12">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30 group-focus-within:text-brand-orange transition-colors" />
                  <Input 
                    id="username"
                    required
                    className="h-12 pl-12 rounded-xl border-brand-maroon/10 focus:border-brand-orange"
                    placeholder="Admin username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30 group-focus-within:text-brand-orange transition-colors" />
                  <Input 
                    id="password"
                    type="password"
                    required
                    className="h-12 pl-12 rounded-xl border-brand-maroon/10 focus:border-brand-orange"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <Button type="submit" className="w-full h-14 bg-brand-maroon hover:bg-brand-orange text-white rounded-full font-black text-lg shadow-xl shadow-brand-maroon/20 transition-all active:scale-95">
                Sign In
              </Button>
            </form>
            <div className="mt-8 text-center">
               <button onClick={() => router.push("/")} className="text-sm font-bold text-brand-text/40 hover:text-brand-maroon uppercase tracking-widest">
                  Back to Website
               </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </main>
  );
}
