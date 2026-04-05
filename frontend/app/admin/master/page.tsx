"use client";

import React from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ShoppingBag, 
  TrendingUp, 
  MapPin, 
  HelpCircle, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical,
  Plus
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

import { 
  useGetOrdersQuery, 
  useGetBranchesQuery, 
  useGetInquiriesQuery 
} from "@/lib/redux/api";
import { Loader2 } from "lucide-react";

export default function MasterDashboard() {
  const { data: orders = [], isLoading: isLoadingOrders } = useGetOrdersQuery({});
  const { data: branches = [], isLoading: isLoadingBranches } = useGetBranchesQuery();
  const { data: inquiries = [], isLoading: isLoadingInquiries } = useGetInquiriesQuery();

  const totalRevenue = orders.reduce((acc: number, o: any) => acc + (o.total || 0), 0);
  const recentOrders = [...orders].sort((a: any, b: any) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, 5);

  const isLoading = isLoadingOrders || isLoadingBranches || isLoadingInquiries;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-700';
      case 'PREPARING': return 'bg-blue-100 text-blue-700';
      case 'RECEIVED': return 'bg-yellow-100 text-yellow-700';
      case 'CANCELLED': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-brand-bg">
        <AdminSidebar type="master" />
        <main className="flex-grow flex items-center justify-center">
          <Loader2 className="w-12 h-12 animate-spin text-brand-maroon/20" />
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-brand-bg">
      <AdminSidebar type="master" />
      
      <main className="flex-grow p-8 md:p-12 space-y-12">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
             <h1 className="text-4xl font-heading font-black text-brand-maroon uppercase tracking-tight">Master Overview</h1>
             <p className="text-brand-text/50 font-medium">Welcome back! Here&apos;s what&apos;s happening across all branches.</p>
          </div>
          <div className="flex gap-4">
            <Button className="bg-brand-maroon hover:bg-brand-orange text-white rounded-xl font-bold flex gap-2">
               <Plus className="w-5 h-5" />
               New Product
            </Button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} icon={<TrendingUp />} trend="+12.5%" trendUp={true} />
          <StatCard title="Total Orders" value={orders.length.toString()} icon={<ShoppingBag />} trend="+8.2%" trendUp={true} />
          <StatCard title="All Branches" value={`${branches.filter((b: any) => b.is_active).length} Active`} icon={<MapPin />} trend="0%" trendUp={true} />
          <StatCard title="Franchise Inquiries" value={`${inquiries.filter((i: any) => i.status === 'PENDING').length} New`} icon={<HelpCircle />} trend="-2.4%" trendUp={false} />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
          {/* Recent Orders - Master View */}
          <Card className="xl:col-span-2 rounded-[32px] shadow-2xl shadow-brand-maroon/5 border-brand-maroon/5 bg-white overflow-hidden">
            <CardHeader className="p-8 border-b border-brand-maroon/5 flex flex-row items-center justify-between">
              <CardTitle className="font-heading font-bold text-2xl text-brand-maroon">Recent Activity</CardTitle>
              <Button variant="ghost" className="text-brand-orange font-bold">View All</Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-brand-bg/30">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-8 font-bold text-brand-maroon">Customer</TableHead>
                    <TableHead className="font-bold text-brand-maroon">Branch</TableHead>
                    <TableHead className="font-bold text-brand-maroon">Amount</TableHead>
                    <TableHead className="font-bold text-brand-maroon">Status</TableHead>
                    <TableHead className="pr-8 text-right font-bold text-brand-maroon">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order: any) => (
                    <TableRow key={order.id} className="hover:bg-brand-yellow/10 transition-colors border-b border-brand-maroon/5">
                      <TableCell className="pl-8 font-bold text-brand-text">{order.customerName || 'Walk-in'}</TableCell>
                      <TableCell className="font-medium text-brand-text/60">{order.branch?.name}</TableCell>
                      <TableCell className="font-bold text-brand-text">₹{order.total}</TableCell>
                      <TableCell>
                        <Badge className={cn(getStatusColor(order.status), "rounded-full px-3 py-1 border-none font-bold")}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="pr-8 text-right">
                        <Button variant="ghost" size="icon" className="text-brand-maroon/20 hover:text-brand-maroon"><MoreVertical className="w-5 h-5" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Branch Performance */}
          <Card className="rounded-[32px] shadow-2xl shadow-brand-maroon/5 border-brand-maroon/5 bg-white overflow-hidden">
            <CardHeader className="p-8 border-b border-brand-maroon/5">
              <CardTitle className="font-heading font-bold text-2xl text-brand-maroon">Sales by Branch</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              {branches.map((branch: any, i: number) => {
                const branchSales = orders.filter((o: any) => o.branchId === branch.id)
                  .reduce((acc: number, o: any) => acc + (o.total || 0), 0);
                const percentage = totalRevenue > 0 ? (branchSales / totalRevenue) * 100 : 0;
                
                return (
                  <div key={branch.id} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <div>
                        <h4 className="font-bold text-brand-maroon">{branch.name}</h4>
                        <p className="text-xs text-brand-text/40">{branch.city}</p>
                      </div>
                      <span className="font-black text-brand-orange">₹{branchSales.toLocaleString()}</span>
                    </div>
                    <div className="h-3 bg-brand-bg rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Math.max(5, percentage)}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-brand-orange rounded-full" 
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon, trend, trendUp }: { title: string, value: string, icon: React.ReactNode, trend: string, trendUp: boolean }) {
  return (
    <Card className="rounded-[32px] shadow-xl shadow-brand-maroon/5 border-none bg-white p-8 space-y-4 hover:scale-[1.02] transition-transform duration-300">
      <div className="flex justify-between items-start">
        <div className="w-12 h-12 bg-brand-yellow/20 rounded-2xl flex items-center justify-center text-brand-orange">
          <div className="w-6 h-6">
            {icon}
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-1 text-xs font-black",
          trendUp ? "text-green-600" : "text-red-600"
        )}>
          {trendUp ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          {trend}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-sm font-bold text-brand-text/40 uppercase tracking-widest">{title}</p>
        <h3 className="text-3xl font-heading font-black text-brand-maroon">{value}</h3>
      </div>
    </Card>
  );
}
