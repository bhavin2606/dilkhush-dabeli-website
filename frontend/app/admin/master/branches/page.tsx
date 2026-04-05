"use client";

import React from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  MapPin, 
  Phone, 
  Plus, 
  Settings, 
  ExternalLink,
  Users,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useGetBranchesQuery } from "@/lib/redux/api";
import { Loader2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { AddBranchModal } from "@/components/admin/AddBranchModal";

export default function MasterBranchesPage() {
  const { data: branches = [], isLoading } = useGetBranchesQuery();
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <div className="flex min-h-screen bg-brand-bg">
      <AdminSidebar type="master" />
      
      <main className="flex-grow p-8 md:p-12 space-y-12">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
             <h1 className="text-4xl font-heading font-black text-brand-maroon uppercase tracking-tight">Branches</h1>
             <p className="text-brand-text/50 font-medium">Manage and monitor all Dilkhush Dabeli locations.</p>
          </div>
          <Button 
            onClick={() => setIsModalOpen(true)}
            className="bg-brand-maroon hover:bg-brand-orange text-white rounded-2xl h-14 px-8 font-bold flex gap-2"
          >
             <Plus className="w-5 h-5" />
             Add New Branch
          </Button>
        </header>

        <AddBranchModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
           {isLoading ? (
             <div className="col-span-full py-20 flex justify-center"><Loader2 className="w-12 h-12 animate-spin text-brand-maroon/20" /></div>
           ) : (
             branches.map((branch: any) => (
               <Card key={branch.id} className="rounded-[40px] shadow-2xl shadow-brand-maroon/5 border-none bg-white p-8 group">
                 <div className="flex flex-col md:flex-row justify-between gap-8">
                   <div className="space-y-6 flex-grow">
                     <div className="flex items-center gap-4">
                       <div className="w-16 h-16 rounded-3xl bg-brand-yellow flex items-center justify-center font-heading font-bold text-brand-maroon text-2xl group-hover:rotate-12 transition-transform">
                         {branch.name.charAt(0)}
                       </div>
                       <div>
                         <h3 className="text-2xl font-black text-brand-maroon font-heading uppercase">{branch.name}</h3>
                         <p className="text-brand-text/40 font-bold uppercase tracking-widest text-xs">{branch.city}</p>
                       </div>
                     </div>

                     <div className="space-y-3">
                       <div className="flex items-center gap-3 text-brand-text/60 font-medium">
                          <MapPin className="w-4 h-4 text-brand-orange" />
                          {branch.address}
                       </div>
                       <div className="flex items-center gap-3 text-brand-text/60 font-medium">
                          <Phone className="w-4 h-4 text-brand-orange" />
                          {branch.whatsapp_number || branch.phone || "N/A"}
                       </div>
                       <div className="flex items-center gap-3 text-brand-text/60 font-medium">
                          <Users className="w-4 h-4 text-brand-orange" />
                          Branch Status: {branch.is_active ? 'Active' : 'Inactive'}
                       </div>
                     </div>

                     <div className="flex items-center gap-6 pt-4 border-t border-brand-maroon/5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-brand-maroon">Accepting Orders</span>
                          <Switch checked={branch.is_active} className="data-[state=checked]:bg-green-500" />
                        </div>
                        <Badge className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full border-none font-bold uppercase text-[10px] tracking-widest">
                          EST. 2024
                        </Badge>
                     </div>
                   </div>

                   <div className="flex flex-col gap-3 md:min-w-[180px]">
                     <Button variant="outline" className="h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/30 text-brand-maroon font-bold flex gap-2">
                        <Settings className="w-5 h-5" />
                        Manage Branch
                     </Button>
                     <Button variant="ghost" className="h-14 rounded-2xl text-brand-text/40 font-bold hover:text-brand-maroon flex gap-2">
                        <ExternalLink className="w-5 h-5" />
                        View Dashboard
                     </Button>
                     <div className="mt-auto pt-6 text-center">
                       <p className="text-xs font-bold text-brand-text/20 uppercase tracking-widest mb-1">Lifetime Revenue</p>
                       <p className="text-2xl font-black text-brand-orange font-heading uppercase tracking-tight italic line-clamp-1">₹0</p>
                     </div>
                   </div>
                 </div>
               </Card>
             ))
           )}
        </div>
      </main>
    </div>
  );
}
