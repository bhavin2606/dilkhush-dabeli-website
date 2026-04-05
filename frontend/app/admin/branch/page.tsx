"use client";

import React, { useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ShoppingBag, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Bell,
  Search,
  Filter,
  Power
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

import { 
  useGetOrdersQuery, 
  useUpdateOrderStatusMutation 
} from "@/lib/redux/api";
import { Loader2 } from "lucide-react";

export default function BranchDashboard() {
  const [branchId] = useState("3d17944b-1092-4c40-bff7-c6bbe459d7a2"); // Updated valid branch ID
  const { data: orders = [], isLoading } = useGetOrdersQuery({ branchId });
  const [updateStatusMutation] = useUpdateOrderStatusMutation();

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await updateStatusMutation({ id, data: { status: newStatus } }).unwrap();
      toast.success(`Order ${newStatus.toLowerCase()}`);
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const getFilteredOrders = () => {
    // Show active orders (not completed/cancelled) first
    return [...orders].sort((a: any, b: any) => {
      const activeStates = ['RECEIVED', 'PREPARING', 'READY'];
      const aIsActive = activeStates.includes(a.status);
      const bIsActive = activeStates.includes(b.status);
      if (aIsActive && !bIsActive) return -1;
      if (!aIsActive && bIsActive) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  };

  return (
    <div className="flex min-h-screen bg-brand-bg">
      <AdminSidebar type="branch" />
      
      <main className="flex-grow p-8 md:p-12 space-y-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
             <h1 className="text-4xl font-heading font-black text-brand-maroon uppercase tracking-tight">Station Branch</h1>
             <p className="text-brand-text/50 font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Branch is currently OPEN
             </p>
          </div>
          
          <div className="flex items-center gap-6 bg-white p-4 rounded-3xl border border-brand-maroon/5 shadow-xl shadow-brand-maroon/5">
             <div className="flex items-center gap-2">
                <Power className="w-4 h-4 text-green-500" />
                <span className="text-sm font-bold text-brand-maroon uppercase">Online Ordering</span>
             </div>
             <Switch defaultChecked className="data-[state=checked]:bg-brand-orange" />
          </div>
        </header>

        {/* Live Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <StatusCard title="Pending" count={orders.filter((o: any) => o.status === "RECEIVED").length} color="bg-yellow-500" />
           <StatusCard title="Preparing" count={orders.filter((o: any) => o.status === "PREPARING").length} color="bg-blue-500" />
           <StatusCard title="Ready for Pickup" count={orders.filter((o: any) => o.status === "READY").length} color="bg-green-500" />
        </div>

        {/* Orders Section */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-2xl font-heading font-bold text-brand-maroon uppercase">Live Orders</h2>
            <div className="flex items-center gap-4 w-full md:w-auto">
               <div className="relative flex-grow md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-text/30" />
                  <Input placeholder="Search orders..." className="pl-10 rounded-xl border-brand-maroon/10 h-11" />
               </div>
               <Button variant="outline" className="rounded-xl border-brand-maroon/10 h-11 flex gap-2 font-bold">
                  <Filter className="w-4 h-4" />
                  Filter
               </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {isLoading ? (
              <div className="py-20 flex justify-center"><Loader2 className="w-12 h-12 animate-spin text-brand-maroon/20" /></div>
            ) : (
              <AnimatePresence>
                {getFilteredOrders().map((order: any) => (
                  <motion.div
                    key={order.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-[32px] p-8 border border-brand-maroon/5 shadow-xl shadow-brand-maroon/5 group"
                  >
                    <div className="flex flex-col lg:flex-row justify-between gap-8">
                      <div className="flex-grow space-y-4">
                        <div className="flex items-center gap-3">
                           <span className="text-xs font-black text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full uppercase tracking-widest">{order.id.slice(-6)}</span>
                           <span className="text-xs font-bold text-brand-text/40 flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(order.createdAt).toLocaleTimeString()}</span>
                           <Badge className={cn(
                             "rounded-full px-3 py-1 border-none font-bold ml-auto lg:ml-0",
                             order.type === "DELIVERY" ? "bg-purple-100 text-purple-700" : "bg-orange-100 text-orange-700"
                           )}>
                             {order.type}
                           </Badge>
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-2xl font-heading font-bold text-brand-maroon">{order.customerName || "Walk-in Customer"}</h3>
                          <p className="text-lg font-medium text-brand-text/60">
                            {order.items?.map((item: any) => `${item.quantity}x ${item.product?.name}`).join(", ") || "No items"}
                          </p>
                        </div>
                        <div className="text-xl font-black text-brand-maroon">₹{order.total}</div>
                      </div>

                      <div className="flex flex-col sm:flex-row lg:flex-col gap-4 justify-center md:min-w-[200px]">
                         {order.status === "RECEIVED" && (
                           <Button 
                             onClick={() => updateStatus(order.id, "PREPARING")}
                             className="h-14 bg-brand-maroon hover:bg-brand-orange text-white rounded-2xl font-bold flex gap-2"
                           >
                             Accept & Prepare
                           </Button>
                         )}
                         {order.status === "PREPARING" && (
                           <Button 
                             onClick={() => updateStatus(order.id, "READY")}
                             className="h-14 bg-green-600 hover:bg-green-700 text-white rounded-2xl font-bold flex gap-2"
                           >
                             Mark as Ready
                           </Button>
                         )}
                         {order.status === "READY" && (
                           <Button 
                             onClick={() => updateStatus(order.id, "COMPLETED")}
                             className="h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold flex gap-2"
                           >
                             {order.type === "PICKUP" ? "Mark Handed Over" : "Mark Delivered"}
                           </Button>
                         )}
                         <Button variant="ghost" onClick={() => updateStatus(order.id, "CANCELLED")} className="text-brand-text/40 font-bold hover:text-red-500">Cancel Order</Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </main>

      {/* New Order Alert */}
      <div className="fixed bottom-8 right-8">
         <motion.div 
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           whileHover={{ scale: 1.1 }}
           className="w-16 h-16 bg-brand-orange text-white rounded-full flex items-center justify-center shadow-2xl shadow-brand-orange/40 cursor-pointer relative"
         >
            <Bell className="w-8 h-8" />
            <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-600 border-4 border-brand-bg rounded-full flex items-center justify-center text-[10px] font-bold">1</span>
         </motion.div>
      </div>
    </div>
  );
}

function StatusCard({ title, count, color }: { title: string, count: number, color: string }) {
  return (
    <Card className="rounded-[32px] border-none shadow-xl shadow-brand-maroon/5 bg-white p-8 overflow-hidden relative group">
      <div className={cn("absolute top-0 left-0 w-1 h-full", color)} />
      <div className="space-y-1">
        <p className="text-sm font-bold text-brand-text/40 uppercase tracking-widest">{title}</p>
        <h3 className="text-4xl font-heading font-black text-brand-maroon">{count}</h3>
      </div>
      <div className={cn("absolute -bottom-6 -right-6 w-24 h-24 rounded-full opacity-5 group-hover:scale-125 transition-transform", color)} />
    </Card>
  );
}
