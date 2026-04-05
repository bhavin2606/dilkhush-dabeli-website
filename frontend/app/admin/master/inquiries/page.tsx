"use client";

import React from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Card, CardContent } from "@/components/ui/card";
import {
  HelpCircle,
  MessageSquare,
  Phone,
  Calendar,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight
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

import { useGetInquiriesQuery } from "@/lib/redux/api";
import { Loader2 } from "lucide-react";

export default function MasterInquiriesPage() {
  const { data: inquiries = [], isLoading } = useGetInquiriesQuery();

  const stats = {
    new: inquiries.filter((i: any) => i.status === 'PENDING').length,
    contacted: inquiries.filter((i: any) => i.status === 'CONTACTED').length,
    converted: inquiries.filter((i: any) => i.status === 'QUALIFIED').length,
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PENDING': return "bg-brand-yellow text-brand-maroon";
      case 'CONTACTED': return "bg-blue-100 text-blue-700";
      case 'QUALIFIED': return "bg-green-100 text-green-700";
      case 'REJECTED': return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };
  return (
    <div className="flex min-h-screen bg-brand-bg">
      <AdminSidebar type="master" />

      <main className="flex-grow p-8 md:p-12 space-y-12">
        <header className="space-y-1">
          <h1 className="text-4xl font-heading font-black text-brand-maroon uppercase tracking-tight">Franchise Portal</h1>
          <p className="text-brand-text/50 font-medium">Track and process partnership inquiries from potential branch owners.</p>
        </header>

        {/* Performance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InquiryStat label="New Inquiries" value={stats.new} icon={<Clock />} color="text-brand-orange" bgColor="bg-brand-orange/10" />
          <InquiryStat label="Follow-ups" value={stats.contacted} icon={<Phone />} color="text-blue-600" bgColor="bg-blue-600/10" />
          <InquiryStat label="Converted" value={stats.converted} icon={<CheckCircle2 />} color="text-green-600" bgColor="bg-green-600/10" />
        </div>

        {/* Inquiries Table */}
        <Card className="rounded-[40px] shadow-2xl shadow-brand-maroon/5 border-none bg-white overflow-hidden">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="py-20 flex justify-center"><Loader2 className="w-12 h-12 animate-spin text-brand-maroon/20" /></div>
            ) : (
              <Table>
                <TableHeader className="bg-brand-bg/30">
                  <TableRow className="hover:bg-transparent border-none h-16">
                    <TableHead className="pl-8 font-bold text-brand-maroon uppercase text-[10px] tracking-widest">Applicant</TableHead>
                    <TableHead className="font-bold text-brand-maroon uppercase text-[10px] tracking-widest">Investment</TableHead>
                    <TableHead className="font-bold text-brand-maroon uppercase text-[10px] tracking-widest">City</TableHead>
                    <TableHead className="font-bold text-brand-maroon uppercase text-[10px] tracking-widest">Submitted</TableHead>
                    <TableHead className="font-bold text-brand-maroon uppercase text-[10px] tracking-widest">Status</TableHead>
                    <TableHead className="pr-8 text-right font-bold text-brand-maroon upscale text-[10px] tracking-widest">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inquiries.map((inq: any) => (
                    <TableRow key={inq.id} className="hover:bg-brand-yellow/10 transition-colors border-b border-brand-maroon/5 last:border-0">
                      <TableCell className="pl-8 py-6">
                        <div className="space-y-1">
                          <p className="font-bold text-brand-maroon">{inq.name}</p>
                          <p className="text-xs text-brand-text/40 italic line-clamp-1">&quot;{inq.message}&quot;</p>
                        </div>
                      </TableCell>
                      <TableCell className="font-black text-brand-maroon text-sm">{inq.investmentRange}</TableCell>
                      <TableCell className="font-bold text-brand-text/60 uppercase text-xs tracking-wider">{inq.city}</TableCell>
                      <TableCell className="font-medium text-brand-text/40 text-xs">{new Date(inq.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge className={cn(
                          "rounded-full px-4 py-1.5 border-none font-bold text-[9px] uppercase tracking-widest",
                          getStatusBadge(inq.status)
                        )}>
                          {inq.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="pr-8 text-right space-x-2">
                        <Button variant="outline" size="sm" className="rounded-full border-brand-maroon/10 font-bold group">
                          Details <ArrowRight className="ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-brand-maroon/20 hover:text-brand-maroon"><MoreVertical className="w-5 h-5" /></Button>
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

function InquiryStat({ label, value, icon, color, bgColor }: any) {
  return (
    <div className="bg-white p-8 rounded-[32px] border border-brand-maroon/5 shadow-xl shadow-brand-maroon/5 flex items-center gap-6">
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", bgColor, color)}>
        {React.cloneElement(icon, { size: 28 })}
      </div>
      <div>
        <p className="text-3xl font-heading font-black text-brand-maroon">{value}</p>
        <p className="text-xs font-bold text-brand-text/40 uppercase tracking-widest">{label}</p>
      </div>
    </div>
  );
}
