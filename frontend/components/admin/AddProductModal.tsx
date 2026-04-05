"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCreateProductMutation, useGetCategoriesQuery } from "@/lib/redux/api";
import { toast } from "sonner";
import { Loader2, Tag, Utensils, Package, Image as ImageIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const productSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  basePrice: z.any().refine((val) => !isNaN(Number(val)) && Number(val) >= 0, "Price must be a positive number"),
  categoryId: z.string().min(1, "Category is required"),
  image: z.string().optional(),
  isRawMaterial: z.boolean(),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddProductModal({ isOpen, onClose }: AddProductModalProps) {
  const [createProduct, { isLoading }] = useCreateProductMutation();
  const { data: categories = [] } = useGetCategoriesQuery();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      basePrice: 0,
      categoryId: "",
      image: "",
      isRawMaterial: false,
    },
  });

  const isRawMaterial = watch("isRawMaterial");

  const onSubmit = async (values: ProductFormValues) => {
    try {
      const formattedData = {
        ...values,
        basePrice: Number(values.basePrice),
      };
      await createProduct(formattedData).unwrap();
      toast.success("Product added to catalog");
      reset();
      onClose();
    } catch (error) {
      toast.error("Failed to add product");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] rounded-[40px] border-none p-8 overflow-y-auto max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-3xl font-heading font-black text-brand-maroon uppercase">New Catalog Item</DialogTitle>
          <DialogDescription className="text-brand-text/50 font-medium">
            Add a new product to your menu or raw materials catalog.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 col-span-2 md:col-span-1">
              <Label htmlFor="p-name" className="text-sm font-bold text-brand-maroon uppercase tracking-wider">Product Name</Label>
              <div className="relative">
                <Utensils className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30" />
                <Input
                  id="p-name"
                  {...register("name")}
                  placeholder="e.g. Classic Dabeli"
                  className="pl-12 h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/30 focus:bg-white transition-all font-medium"
                />
              </div>
              {errors.name?.message && typeof errors.name.message === 'string' && (
                <p className="text-xs font-bold text-red-500 mt-1">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2 col-span-2 md:col-span-1">
              <Label htmlFor="category" className="text-sm font-bold text-brand-maroon uppercase tracking-wider">Category</Label>
              <Select onValueChange={(val: string | null) => { if (val) setValue("categoryId", val); }}>
                <SelectTrigger className="h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/30 focus:bg-white transition-all font-medium">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-none shadow-xl">
                  {categories && categories.length > 0 ? (
                    categories.map((cat: any) => (
                      <SelectItem key={cat.id} value={cat.id} className="font-bold py-3 uppercase tracking-tighter text-[10px]">
                        {cat.name}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="none" disabled>No categories found</SelectItem>
                  )}
                </SelectContent>
              </Select>
              {errors.categoryId?.message && typeof errors.categoryId.message === 'string' && (
                <p className="text-xs font-bold text-red-500 mt-1">{errors.categoryId.message}</p>
              )}
            </div>

            <div className="space-y-2 col-span-2 md:col-span-1">
              <Label htmlFor="price" className="text-sm font-bold text-brand-maroon uppercase tracking-wider">Base Price (₹)</Label>
              <div className="relative">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30" />
                <Input
                  id="price"
                  type="number"
                  {...register("basePrice")}
                  placeholder="0.00"
                  className="pl-12 h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/30 focus:bg-white transition-all font-medium"
                />
              </div>
              {errors.basePrice?.message && typeof errors.basePrice.message === 'string' && (
                <p className="text-xs font-bold text-red-500 mt-1">{errors.basePrice.message}</p>
              )}
            </div>

            <div className="space-y-2 col-span-2 md:col-span-1">
              <Label htmlFor="image" className="text-sm font-bold text-brand-maroon uppercase tracking-wider">Image URL</Label>
              <div className="relative">
                <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30" />
                <Input
                  id="image"
                  {...register("image")}
                  placeholder="https://..."
                  className="pl-12 h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/30 focus:bg-white transition-all font-medium"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="desc" className="text-sm font-bold text-brand-maroon uppercase tracking-wider">Description</Label>
            <Input
              id="desc"
              {...register("description")}
              placeholder="Describe the product flavor and ingredients..."
              className="h-20 rounded-2xl border-brand-maroon/5 bg-brand-bg/30 focus:bg-white transition-all font-medium"
            />
            {errors.description?.message && typeof errors.description.message === 'string' && (
              <p className="text-xs font-bold text-red-500 mt-1">{errors.description.message}</p>
            )}
          </div>

          <div className="flex items-center justify-between p-6 bg-brand-bg/30 rounded-3xl border border-brand-maroon/5">
            <div className="flex items-center gap-3">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-colors", isRawMaterial ? "bg-blue-500 text-white" : "bg-white text-brand-maroon shadow-sm")}>
                <Package className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-brand-maroon uppercase tracking-tight">Raw Material</p>
                <p className="text-[10px] font-medium text-brand-text/40">Available for branch ordering worldwide</p>
              </div>
            </div>
            <Switch
              checked={isRawMaterial}
              onCheckedChange={(val) => setValue("isRawMaterial", val)}
              className="data-[state=checked]:bg-blue-500 scale-125"
            />
          </div>

          <DialogFooter className="pt-4">
            <Button 
              type="button" 
              variant="ghost" 
              onClick={onClose}
              className="rounded-2xl h-14 px-8 font-bold text-brand-text/40 hover:text-brand-maroon"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isLoading}
              className="bg-brand-maroon hover:bg-brand-orange text-white rounded-2xl h-14 px-12 font-bold flex gap-2 shadow-2xl shadow-brand-maroon/20"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Add to Catalog"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
