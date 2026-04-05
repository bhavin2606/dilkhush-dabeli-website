"use client";

import React, { useState } from "react";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger, 
  SheetFooter 
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { ShoppingCart, Trash2, Plus, Minus, MessageCircle, Clock, MapPin, User, Phone } from "lucide-react";
import { useCart } from "@/lib/context/CartContext";
import { useLocation } from "@/lib/context/LocationContext";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export function CartDrawer() {
  const { cart, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { selectedBranch } = useLocation();
  const [step, setStep] = useState(1); // 1: Cart, 2: Checkout
  const [deliveryType, setDeliveryType] = useState<"Pickup" | "Home Delivery">("Pickup");
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
    timeSlot: "ASAP"
  });

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleCheckout = () => {
    const itemsText = cart.map(item => `${item.quantity} x ${item.name} (₹${item.basePrice * item.quantity})`).join("%0A");
    const message = `*New Order for ${selectedBranch?.name || "Dilkhush Dabeli"}*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Delivery:* ${deliveryType}%0A` +
      `${deliveryType === "Home Delivery" ? `*Address:* ${formData.address}%0A` : ""}` +
      `*Time:* ${formData.timeSlot}%0A%0A` +
      `*Items:*%0A${itemsText}%0A%0A` +
      `*Total: ₹${subtotal}*%0A%0A` +
      `*Notes:* ${formData.notes || "None"}`;

    const whatsappUrl = `https://wa.me/${selectedBranch?.phone || "919876543210"}?text=${message}`;
    window.open(whatsappUrl, "_blank");
    clearCart();
    setStep(1);
  };

  return (
    <Sheet>
      <SheetTrigger 
        render={
          <Button variant="ghost" size="icon" className="relative text-brand-maroon hover:bg-brand-yellow/20 rounded-full" />
        }
      >
        <ShoppingCart className="w-6 h-6" />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md bg-brand-bg border-l-brand-maroon/20 p-0 flex flex-col h-full">
        <SheetHeader className="p-6 bg-brand-yellow text-brand-maroon">
          <SheetTitle className="text-2xl font-heading font-black uppercase flex items-center gap-3">
            <ShoppingCart className="w-6 h-6" />
            {step === 1 ? "Your Cart" : "Checkout"}
          </SheetTitle>
          {selectedBranch && (
            <p className="text-xs font-bold flex items-center gap-1 opacity-70">
              <MapPin className="w-3 h-3" />
              Ordering from: {selectedBranch.name}
            </p>
          )}
        </SheetHeader>

        <div className="flex-grow overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div 
                key="cart"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                    <div className="w-20 h-20 bg-brand-yellow/20 rounded-full flex items-center justify-center text-brand-maroon/20">
                      <ShoppingCart className="w-10 h-10" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-brand-maroon">Your cart is empty</h4>
                      <p className="text-sm text-brand-text/60">Add some delicious Dabeli to get started!</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4 bg-white p-3 rounded-2xl border border-brand-maroon/5 group">
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                          <Image src={item.image} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-grow space-y-1">
                          <div className="flex justify-between items-start">
                            <h5 className="font-bold text-brand-maroon leading-tight">{item.name}</h5>
                            <button onClick={() => removeFromCart(item.id)} className="text-brand-text/20 hover:text-red-500 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="text-sm font-bold text-brand-orange">₹{item.basePrice}</div>
                          <div className="flex items-center gap-3 pt-1">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 rounded-lg bg-brand-bg flex items-center justify-center text-brand-maroon hover:bg-brand-yellow"><Minus className="w-3 h-3" /></button>
                            <span className="font-bold text-sm">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded-lg bg-brand-bg flex items-center justify-center text-brand-maroon hover:bg-brand-yellow"><Plus className="w-3 h-3" /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="checkout"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <Label className="text-sm font-bold text-brand-maroon">Delivery Preference</Label>
                  <RadioGroup value={deliveryType} onValueChange={(v: any) => setDeliveryType(v)} className="flex gap-4">
                    <div className="flex items-center space-x-2 bg-white p-4 rounded-2xl border border-brand-maroon/10 flex-grow cursor-pointer">
                      <RadioGroupItem value="Pickup" id="pickup" />
                      <Label htmlFor="pickup" className="cursor-pointer font-bold">Pickup</Label>
                    </div>
                    <div className="flex items-center space-x-2 bg-white p-4 rounded-2xl border border-brand-maroon/10 flex-grow cursor-pointer">
                      <RadioGroupItem value="Home Delivery" id="delivery" />
                      <Label htmlFor="delivery" className="cursor-pointer font-bold">Delivery</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-4">
                  <div className="grid gap-4">
                    <div className="space-y-2">
                       <Label className="flex items-center gap-2"><User className="w-4 h-4" /> Full Name</Label>
                       <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Enter your name" className="rounded-xl border-brand-maroon/20 focus:border-brand-orange" />
                    </div>
                    <div className="space-y-2">
                       <Label className="flex items-center gap-2"><Phone className="w-4 h-4" /> WhatsApp Number</Label>
                       <Input value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="9876543210" className="rounded-xl border-brand-maroon/20 focus:border-brand-orange" />
                    </div>
                    {deliveryType === "Home Delivery" && (
                       <div className="space-y-2">
                          <Label className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Delivery Address</Label>
                          <Input value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} placeholder="H.No, Area, Landmark" className="rounded-xl border-brand-maroon/20 focus:border-brand-orange" />
                       </div>
                    )}
                    <div className="space-y-2">
                       <Label className="flex items-center gap-2"><Clock className="w-4 h-4" /> Preferred Time</Label>
                       <Select value={formData.timeSlot} onValueChange={(v) => setFormData({...formData, timeSlot: v || "ASAP"})}>
                          <SelectTrigger className="rounded-xl border-brand-maroon/20">
                            <SelectValue placeholder="Select time slot" />
                          </SelectTrigger>
                          <SelectContent>
                             <SelectItem value="ASAP">As Soon As Possible</SelectItem>
                             <SelectItem value="Today Evening (7-8 PM)">Today Evening (7-8 PM)</SelectItem>
                             <SelectItem value="Today Late Night (9-10 PM)">Today Late Night (9-10 PM)</SelectItem>
                             <SelectItem value="Tomorrow Morning">Tomorrow Morning</SelectItem>
                          </SelectContent>
                       </Select>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {cart.length > 0 && (
          <SheetFooter className="p-6 bg-white border-t border-brand-maroon/5 flex-col gap-4">
            <div className="w-full space-y-4">
              <div className="flex justify-between items-center text-lg">
                <span className="font-medium text-brand-text/60">Subtotal</span>
                <span className="font-heading font-black text-brand-maroon">₹{subtotal}</span>
              </div>
              
              {step === 1 ? (
                <Button 
                  className="w-full h-14 bg-brand-maroon hover:bg-brand-orange text-white rounded-full font-bold text-lg"
                  onClick={() => setStep(2)}
                >
                  Proceed to Checkout
                </Button>
              ) : (
                <div className="grid gap-3">
                  <Button 
                    className="w-full h-14 bg-green-600 hover:bg-green-700 text-white rounded-full font-bold text-lg flex gap-2"
                    onClick={handleCheckout}
                    disabled={!formData.name || !formData.phone || (deliveryType === "Home Delivery" && !formData.address)}
                  >
                    <MessageCircle className="w-5 h-5" />
                    Confirm via WhatsApp
                  </Button>
                  <button onClick={() => setStep(1)} className="text-sm font-bold text-brand-text/40 hover:text-brand-maroon">
                    Back to cart
                  </button>
                </div>
              )}
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
