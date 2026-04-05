"use client";

import React from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Settings, 
  MapPin, 
  Phone, 
  Bell, 
  Clock, 
  Shield,
  Save,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function BranchSettingsPage() {
  return (
    <div className="flex min-h-screen bg-brand-bg">
      <AdminSidebar type="branch" />
      
      <main className="flex-grow p-8 md:p-12 space-y-12">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
             <h1 className="text-4xl font-heading font-black text-brand-maroon uppercase tracking-tight">Branch Settings</h1>
             <p className="text-brand-text/50 font-medium">Manage your branch profile, operating hours, and notifications.</p>
          </div>
          <Button className="bg-brand-maroon hover:bg-brand-orange text-white rounded-2xl h-14 px-8 font-bold flex gap-2">
             <Save className="w-5 h-5" />
             Save Changes
          </Button>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
           {/* Branch Profile */}
           <div className="xl:col-span-2 space-y-8">
              <Card className="rounded-[32px] shadow-2xl shadow-brand-maroon/5 border-none bg-white p-10 space-y-10">
                 <div className="flex items-center gap-6 pb-6 border-b border-brand-maroon/5">
                    <div className="w-20 h-20 bg-brand-yellow/20 rounded-3xl flex items-center justify-center text-brand-orange">
                       <MapPin size={40} />
                    </div>
                    <div>
                       <h3 className="text-2xl font-black text-brand-maroon font-heading uppercase">Station Branch</h3>
                       <p className="text-brand-text/40 font-bold uppercase tracking-widest text-xs">Vapi, Gujarat</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                       <Label className="font-bold text-brand-maroon uppercase tracking-widest text-[10px]">Contact Number</Label>
                       <Input defaultValue="+91 98765 43210" className="h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/20 font-bold focus:bg-white" />
                    </div>
                    <div className="space-y-3">
                       <Label className="font-bold text-brand-maroon uppercase tracking-widest text-[10px]">Backup Number</Label>
                       <Input defaultValue="+91 98765 00000" className="h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/20 font-bold focus:bg-white" />
                    </div>
                    <div className="md:col-span-2 space-y-3">
                       <Label className="font-bold text-brand-maroon uppercase tracking-widest text-[10px]">Public Address</Label>
                       <Input defaultValue="Near Railway Station, West Side, Vapi" className="h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/20 font-bold focus:bg-white" />
                    </div>
                 </div>
              </Card>

              <Card className="rounded-[32px] shadow-2xl shadow-brand-maroon/5 border-none bg-white p-10">
                 <div className="flex items-center gap-4 mb-10">
                    <Clock className="w-8 h-8 text-brand-orange" />
                    <h3 className="text-xl font-black text-brand-maroon font-heading uppercase">Operating Hours</h3>
                 </div>
                 
                 <div className="space-y-6">
                    {["Monday - Friday", "Saturday", "Sunday"].map((day) => (
                      <div key={day} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 rounded-2xl bg-brand-bg/20 border border-brand-maroon/5 hover:border-brand-orange transition-colors">
                        <span className="font-black text-brand-maroon uppercase tracking-tight">{day}</span>
                        <div className="flex items-center gap-4 w-full md:w-auto">
                           <Input defaultValue="10:00 AM" className="w-32 h-10 rounded-xl border-none font-bold text-center text-sm" />
                           <span className="font-black text-brand-maroon/20">TO</span>
                           <Input defaultValue="11:00 PM" className="w-32 h-10 rounded-xl border-none font-bold text-center text-sm" />
                           <Switch defaultChecked className="data-[state=checked]:bg-green-500" />
                        </div>
                      </div>
                    ))}
                 </div>
              </Card>
           </div>

           {/* Preferences & Security */}
           <div className="space-y-8">
              <Card className="rounded-[32px] shadow-2xl shadow-brand-maroon/5 border-none bg-white p-10 space-y-8">
                 <div className="flex items-center gap-4">
                    <Bell className="w-6 h-6 text-brand-orange" />
                    <h3 className="text-lg font-black text-brand-maroon font-heading uppercase">Notifications</h3>
                 </div>
                 
                 <div className="space-y-6">
                    {[
                      { label: "New Order Sound", desc: "Play alert on incoming orders" },
                      { label: "WhatsApp Alerts", desc: "Daily summary on WhatsApp" },
                      { label: "Low Inventory", desc: "Notify when items are out" }
                    ].map((pref) => (
                      <div key={pref.label} className="flex justify-between items-start">
                         <div>
                            <p className="font-bold text-brand-maroon text-sm uppercase tracking-tight">{pref.label}</p>
                            <p className="text-xs text-brand-text/40">{pref.desc}</p>
                         </div>
                         <Switch defaultChecked className="data-[state=checked]:bg-brand-orange" />
                      </div>
                    ))}
                 </div>
              </Card>

              <Card className="rounded-[32px] shadow-2xl shadow-brand-maroon/5 border-none bg-white p-10 space-y-8 italic text-brand-text/40">
                 <div className="flex items-center gap-4">
                    <Shield className="w-6 h-6 text-brand-orange" />
                    <h3 className="text-lg font-black text-brand-maroon font-heading uppercase not-italic">Security</h3>
                 </div>
                 <p className="text-xs leading-relaxed font-medium">To change your branch password or primary manager email, please contact the Master Admin team.</p>
                 <Button variant="outline" className="w-full h-12 rounded-xl text-red-500 border-red-100 hover:bg-red-50 font-bold flex gap-2">
                    <LogOut className="w-4 h-4" />
                    Logout Account
                 </Button>
              </Card>
           </div>
        </div>
      </main>
    </div>
  );
}
