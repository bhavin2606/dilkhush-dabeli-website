"use client";
import React, { useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Utensils,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Package,
  TrendingDown,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { 
  useGetInventoryByBranchQuery, 
  useGetProductsQuery, 
  useUpdateInventoryMutation 
} from "@/lib/redux/api";

export default function BranchMenuPage() {
  const [branchId] = useState("3d17944b-1092-4c40-bff7-c6bbe459d7a2"); // Updated valid branch ID
  const { data: inventory = [], isLoading: isLoadingInv } = useGetInventoryByBranchQuery(branchId);
  const { data: products = [], isLoading: isLoadingProd } = useGetProductsQuery(undefined);
  const [updateInventoryMutation] = useUpdateInventoryMutation();
  
  const loading = isLoadingInv || isLoadingProd;
  const [searchTerm, setSearchTerm] = useState("");

  const getInventoryItem = (productId: string) => {
    return inventory.find((inv: any) => inv.productId === productId);
  };

  const updateInventory = async (productId: string, data: any) => {
    try {
      const current = getInventoryItem(productId) || { stockQty: 0, isInStock: true };
      await updateInventoryMutation({
        branchId,
        productId,
        data: {
          ...current,
          ...data
        }
      }).unwrap();
      toast.success("Inventory updated");
    } catch (error) {
      toast.error("Failed to update inventory");
    }
  };

  const filteredProducts = products.filter((p: any) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-brand-bg">
      <AdminSidebar type="branch" />

      <main className="flex-grow p-8 md:p-12 space-y-12">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-heading font-black text-brand-maroon uppercase tracking-tight">Menu Status</h1>
            <p className="text-brand-text/50 font-medium">Toggle item availability for your specific branch.</p>
          </div>
          <div className="bg-brand-yellow/20 px-6 py-3 rounded-2xl border border-brand-yellow/50 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-brand-orange" />
            <p className="text-sm font-bold text-brand-maroon uppercase tracking-tight">Updating Live Menu</p>
          </div>
        </header>

        {/* Inventory Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="rounded-[32px] border-none bg-white p-6 shadow-xl shadow-brand-maroon/5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-600">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-brand-maroon">{inventory.filter((i: any) => i.isInStock).length}</p>
              <p className="text-[10px] font-bold text-brand-text/40 uppercase tracking-widest">Active Items</p>
            </div>
          </Card>
          <Card className="rounded-[32px] border-none bg-white p-6 shadow-xl shadow-brand-maroon/5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-black text-brand-maroon">{inventory.filter((i: any) => i.stockQty < 5).length}</p>
              <p className="text-[10px] font-bold text-brand-text/40 uppercase tracking-widest">Low Stock</p>
            </div>
          </Card>
        </div>

        {/* Search */}
        <div className="relative max-w-2xl">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-brand-text/20" />
          <Input
            placeholder="Search items to toggle..."
            className="pl-16 h-16 rounded-[24px] border-none bg-white shadow-xl shadow-brand-maroon/5 text-lg font-medium"
            value={searchTerm}
            onChange={(e: any) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="py-20 flex justify-center"><Loader2 className="w-12 h-12 animate-spin text-brand-maroon/20" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
            {filteredProducts.map((product: any) => {
              const inv = getInventoryItem(product.id) || { stockQty: 0, isInStock: false, branchPrice: null };
              return (
                <Card key={product.id} className="rounded-[40px] shadow-2xl shadow-brand-maroon/5 border-none bg-white overflow-hidden group">
                  <div className="relative h-48">
                    <Image src={product.image || "/placeholder-dish.jpg"} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-6 left-6 text-white w-full pr-12">
                      <p className="text-xs font-black uppercase tracking-widest opacity-60 mb-1">{product.category?.name || "Uncategorized"}</p>
                      <h3 className="text-xl font-heading font-black uppercase truncate">{product.name}</h3>
                    </div>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-1.5 flex items-center gap-2 shadow-lg">
                      <div className={cn("w-2 h-2 rounded-full", inv.isInStock ? "bg-green-500" : "bg-red-500")} />
                      <span className="text-[10px] font-black text-brand-maroon uppercase">₹{inv.branchPrice || product.basePrice}</span>
                    </div>
                  </div>
                  <CardContent className="p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-brand-text/30 uppercase tracking-widest">Branch Stock</p>
                        <div className="flex items-center gap-3">
                          <Input
                            type="number"
                            value={inv.stockQty}
                            onChange={(e: any) => updateInventory(product.id, { stockQty: parseInt(e.target.value) || 0 })}
                            className="w-20 h-10 rounded-lg border-brand-maroon/5 bg-brand-bg text-center font-black text-brand-maroon"
                          />
                          <span className="text-[10px] font-bold text-brand-text/40">PCS</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-brand-text/30 uppercase tracking-widest mb-2">Sale Status</p>
                        <Switch
                          checked={inv.isInStock}
                          onCheckedChange={(val: boolean) => updateInventory(product.id, { isInStock: val })}
                          className={cn("scale-125", inv.isInStock ? "data-[state=checked]:bg-green-500" : "data-[state=unchecked]:bg-gray-200")}
                        />
                      </div>
                    </div>

                    <div className="pt-6 border-t border-brand-maroon/5 flex items-center justify-between">
                      <div className={cn("flex items-center gap-2 font-black text-[10px] uppercase tracking-widest", inv.isInStock ? "text-green-600" : "text-brand-text/20")}>
                        <CheckCircle2 className="w-4 h-4" />
                        {inv.isInStock ? "Visible in App" : "Hidden"}
                      </div>
                      <Button variant="ghost" className="text-brand-maroon/20 font-bold hover:text-brand-maroon uppercase text-[9px] tracking-widest">
                        History
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
