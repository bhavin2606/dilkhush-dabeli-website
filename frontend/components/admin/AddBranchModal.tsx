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
import { useCreateBranchMutation } from "@/lib/redux/api";
import { toast } from "sonner";
import { Loader2, MapPin, Phone, Building } from "lucide-react";

const branchSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  phone: z.string().min(10, "Phone must be at least 10 characters"),
  city: z.string().min(2, "City is required"),
});

type BranchFormValues = z.infer<typeof branchSchema>;

interface AddBranchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddBranchModal({ isOpen, onClose }: AddBranchModalProps) {
  const [createBranch, { isLoading }] = useCreateBranchMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BranchFormValues>({
    resolver: zodResolver(branchSchema),
    defaultValues: {
      name: "",
      address: "",
      phone: "",
      city: "Bardoli",
    },
  });

  const onSubmit = async (data: BranchFormValues) => {
    try {
      await createBranch(data).unwrap();
      toast.success("Branch created successfully");
      reset();
      onClose();
    } catch (error) {
      toast.error("Failed to create branch");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] rounded-[40px] border-none p-8">
        <DialogHeader>
          <DialogTitle className="text-3xl font-heading font-black text-brand-maroon uppercase">Add New Branch</DialogTitle>
          <DialogDescription className="text-brand-text/50 font-medium">
            Fill in the details to register a new Dilkhush Dabeli location.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-bold text-brand-maroon uppercase tracking-wider">Branch Name</Label>
            <div className="relative">
              <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30" />
              <Input
                id="name"
                {...register("name")}
                placeholder="e.g. Station Road Branch"
                className="pl-12 h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/30 focus:bg-white transition-all font-medium"
              />
            </div>
            {errors.name?.message && typeof errors.name.message === 'string' && (
              <p className="text-xs font-bold text-red-500 mt-1">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="city" className="text-sm font-bold text-brand-maroon uppercase tracking-wider">City</Label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30" />
              <Input
                id="city"
                {...register("city")}
                placeholder="e.g. Bardoli"
                className="pl-12 h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/30 focus:bg-white transition-all font-medium"
              />
            </div>
            {errors.city?.message && typeof errors.city.message === 'string' && (
              <p className="text-xs font-bold text-red-500 mt-1">{errors.city.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-bold text-brand-maroon uppercase tracking-wider">Phone / WhatsApp</Label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30" />
              <Input
                id="phone"
                {...register("phone")}
                placeholder="e.g. +91 9876543210"
                className="pl-12 h-14 rounded-2xl border-brand-maroon/5 bg-brand-bg/30 focus:bg-white transition-all font-medium"
              />
            </div>
            {errors.phone?.message && typeof errors.phone.message === 'string' && (
              <p className="text-xs font-bold text-red-500 mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="address" className="text-sm font-bold text-brand-maroon uppercase tracking-wider">Full Address</Label>
            <Input
              id="address"
              {...register("address")}
              placeholder="Full shop address..."
              className="h-20 rounded-2xl border-brand-maroon/5 bg-brand-bg/30 focus:bg-white transition-all font-medium"
            />
            {errors.address?.message && typeof errors.address.message === 'string' && (
              <p className="text-xs font-bold text-red-500 mt-1">{errors.address.message}</p>
            )}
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
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Create Branch"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
