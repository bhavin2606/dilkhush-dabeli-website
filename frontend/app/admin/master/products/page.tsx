"use client"
import React, { useState, useEffect } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Plus,
  Search,
  Filter,
  Edit3,
  Trash2,
  Tag,
  Loader2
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
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";
import { 
  useGetProductsQuery, 
  useUpdateProductMutation, 
  useDeleteProductMutation 
} from "@/lib/redux/api";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { AddProductModal } from "@/components/admin/AddProductModal";

export default function MasterProductsPage() {
  const { data: products = [], isLoading } = useGetProductsQuery(undefined);
  const [updateProduct] = useUpdateProductMutation();
  const [deleteProductHook] = useDeleteProductMutation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState("");

  const handleToggleRaw = async (id: string, currentVal: boolean) => {
    try {
      await updateProduct({ id, data: { isRawMaterial: !currentVal } }).unwrap();
      toast.success("Product updated");
    } catch (error) {
      toast.error("Failed to update product");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProductHook(id).unwrap();
      toast.success("Product deleted");
    } catch (error) {
      toast.error("Failed to delete product");
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-brand-bg">
      <AdminSidebar type="master" />

      <main className="flex-grow p-8 md:p-12 space-y-12">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
            <h1 className="text-4xl font-heading font-black text-brand-maroon uppercase tracking-tight">Menu Catalog</h1>
            <p className="text-brand-text/50 font-medium">Add, remove, and manage your worldwide product list.</p>
          </div>
          <Button 
            onClick={() => setIsModalOpen(true)}
            className="bg-brand-maroon hover:bg-brand-orange text-white rounded-2xl h-14 px-8 font-bold flex gap-2"
          >
            <Plus className="w-5 h-5" />
            New Product
          </Button>
        </header>

        <AddProductModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

        {/* Catalog Control */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30" />
            <Input
              placeholder="Search products by name or tag..."
              className="pl-12 h-14 rounded-2xl border-brand-maroon/5 bg-white shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="h-14 rounded-2xl border-brand-maroon/5 bg-white px-8 flex gap-2 font-bold shadow-sm">
            <Filter className="w-5 h-5" />
            Category
          </Button>
        </div>

        {/* Products Table */}
        <Card className="rounded-[40px] shadow-2xl shadow-brand-maroon/5 border-none bg-white overflow-hidden">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="py-20 flex justify-center"><Loader2 className="w-12 h-12 animate-spin text-brand-maroon/20" /></div>
            ) : (
              <Table>
                <TableHeader className="bg-brand-bg/30">
                  <TableRow className="hover:bg-transparent border-none">
                    <TableHead className="pl-8 h-20 font-bold text-brand-maroon uppercase text-[10px] tracking-widest">Product</TableHead>
                    <TableHead className="h-20 font-bold text-brand-maroon uppercase text-[10px] tracking-widest">Category</TableHead>
                    <TableHead className="h-20 font-bold text-brand-maroon uppercase text-[10px] tracking-widest">Base Price</TableHead>
                    <TableHead className="h-20 font-bold text-brand-maroon uppercase text-[10px] tracking-widest text-center">Raw Material</TableHead>
                    <TableHead className="h-20 font-bold text-brand-maroon uppercase text-[10px] tracking-widest text-right pr-8">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id} className="hover:bg-brand-yellow/10 transition-colors border-b border-brand-maroon/5 last:border-0 h-24">
                      <TableCell className="pl-8">
                        <div className="flex items-center gap-4">
                          <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-md">
                            <Image src={product.image || "/placeholder-dish.jpg"} alt={product.name} fill className="object-cover" />
                          </div>
                          <div>
                            <p className="font-bold text-brand-maroon">{product.name}</p>
                            <p className="text-[10px] font-black text-brand-orange uppercase">{product.id.substring(0, 8)}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Tag className="w-3 h-3 text-brand-text/30" />
                          <span className="font-bold text-brand-text/60 text-[10px] uppercase tracking-[0.1em]">{product.category?.name || "None"}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-black text-brand-maroon text-lg">₹{product.basePrice}</TableCell>
                      <TableCell className="text-center">
                        <Switch
                          checked={product.isRawMaterial}
                          onCheckedChange={() => handleToggleRaw(product.id, product.isRawMaterial)}
                          className="data-[state=checked]:bg-blue-500"
                        />
                        <p className={cn("text-[9px] font-black mt-2 uppercase tracking-tighter", product.isRawMaterial ? "text-blue-500" : "text-brand-text/20")}>
                          {product.isRawMaterial ? "Worldwide" : "Local Only"}
                        </p>
                      </TableCell>
                      <TableCell className="pr-8 text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl text-brand-text/20 hover:text-brand-orange hover:bg-brand-orange/5"><Edit3 className="w-5 h-5" /></Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(product.id)}
                            className="w-10 h-10 rounded-xl text-brand-text/20 hover:text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </div>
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

