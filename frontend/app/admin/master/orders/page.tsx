"use client";

import React, { useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Download,
  Calendar,
  MoreVertical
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
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { useGetOrdersQuery } from "@/lib/redux/api";

export default function AllOrdersPage() {
  const { data: orders = [], isLoading } = useGetOrdersQuery({});
  const [searchTerm, setSearchTerm] = useState("");

  const filteredOrders = orders.filter((order: any) => 
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (order.customerName && order.customerName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-700';
      case 'PREPARING': return 'bg-blue-100 text-blue-700';
      case 'RECEIVED': return 'bg-yellow-100 text-yellow-700';
      case 'CANCELLED': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-bg">
      <AdminSidebar type="master" />
      
      <main className="flex-grow p-8 md:p-12 space-y-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
             <h1 className="text-4xl font-heading font-black text-brand-maroon uppercase tracking-tight">Order Logs</h1>
             <p className="text-brand-text/50 font-medium">View and manage every order placed across all branches.</p>
          </div>
          <Button variant="outline" className="rounded-xl border-brand-maroon/10 h-12 flex gap-2 font-bold px-6">
             <Download className="w-5 h-5" />
             Export CSV
          </Button>
        </header>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
           <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30" />
              <Input 
                placeholder="Search by Order ID or Customer..." 
                className="pl-12 h-14 rounded-2xl border-brand-maroon/5 bg-white shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <div className="flex gap-4 w-full md:w-auto">
             <Button variant="outline" className="h-14 rounded-2xl border-brand-maroon/5 bg-white px-6 flex gap-2 font-bold shadow-sm">
                <Calendar className="w-5 h-5" />
                This Month
             </Button>
             <Button variant="outline" className="h-14 rounded-2xl border-brand-maroon/5 bg-white px-6 flex gap-2 font-bold shadow-sm">
                <Filter className="w-5 h-5" />
                Filters
             </Button>
           </div>
        </div>

        {/* Orders Table */}
        <Card className="rounded-[40px] shadow-2xl shadow-brand-maroon/5 border-none bg-white overflow-hidden">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="py-20 text-center font-black text-brand-maroon/20 uppercase tracking-widest">Loading orders...</div>
            ) : (
              <Table>
                <TableHeader className="bg-brand-bg/30">
                  <TableRow className="hover:bg-transparent border-none">
                    <TableHead className="pl-8 h-16 font-bold text-brand-maroon uppercase text-xs tracking-widest">Order ID</TableHead>
                    <TableHead className="h-16 font-bold text-brand-maroon uppercase text-xs tracking-widest">Customer</TableHead>
                    <TableHead className="h-16 font-bold text-brand-maroon uppercase text-xs tracking-widest">Branch</TableHead>
                    <TableHead className="h-16 font-bold text-brand-maroon uppercase text-xs tracking-widest">Date</TableHead>
                    <TableHead className="h-16 font-bold text-brand-maroon uppercase text-xs tracking-widest">Amount</TableHead>
                    <TableHead className="h-16 font-bold text-brand-maroon uppercase text-xs tracking-widest">Status</TableHead>
                    <TableHead className="pr-8 h-16 text-right font-bold text-brand-maroon upscale text-xs tracking-widest">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order: any) => (
                    <TableRow key={order.id} className="hover:bg-brand-yellow/10 transition-colors border-b border-brand-maroon/5 last:border-0 h-20">
                      <TableCell className="pl-8 font-black text-brand-orange">{order.id.substring(0, 8)}</TableCell>
                      <TableCell className="font-bold text-brand-text">{order.customerName || 'Walk-in'}</TableCell>
                      <TableCell className="font-medium text-brand-text/60">{order.branch?.name}</TableCell>
                      <TableCell className="font-medium text-brand-text/40">{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell className="font-bold text-brand-text">₹{order.total}</TableCell>
                      <TableCell>
                        <Badge className={cn(getStatusColor(order.status), "rounded-full px-4 py-1.5 border-none font-bold text-xs uppercase tracking-tight")}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="pr-8 text-right">
                        <Button variant="ghost" size="icon" className="text-brand-maroon/20 hover:text-brand-maroon">
                          <MoreVertical className="w-5 h-5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
