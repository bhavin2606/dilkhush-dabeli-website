"use client";
import React, { useState, useEffect } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ShoppingBag, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  X,
  CreditCard,
  Smartphone,
  Banknote,
  Printer,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { 
  useGetProductsQuery, 
  useCreateOrderMutation 
} from "@/lib/redux/api";

export default function BranchBillingPage() {
  const { data: products = [], isLoading: isLoadingProducts } = useGetProductsQuery(undefined);
  const [createOrder] = useCreateOrderMutation();
  
  const [cart, setCart] = useState<{product: any, quantity: number}[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [showInvoice, setShowInvoice] = useState(false);
  const [branchId] = useState("3d17944b-1092-4c40-bff7-c6bbe459d7a2"); // Updated valid branch ID

  const addToCart = (product: any) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.product.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.product.id !== id));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.product.basePrice * item.quantity), 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    try {
      await createOrder({
        branchId,
        orderSource: 'ADMIN_PANEL',
        customerName: 'Walk-in Customer',
        total,
        taxAmount: tax,
        paymentStatus: 'PAID',
        paymentMethod,
        items: cart.map(item => ({
          productId: item.product.id,
          quantity: item.quantity,
          price: item.product.basePrice
        }))
      }).unwrap();
      setShowInvoice(true);
      toast.success("Order Created Successfully!");
    } catch (error) {
      toast.error("Failed to place order");
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-bg">
      <AdminSidebar type="branch" />
      
      <main className="flex-grow flex gap-8 p-8 md:p-12">
        {/* Left: Product Selection */}
        <div className="flex-[1.5] space-y-8">
          <header className="space-y-1">
             <h1 className="text-4xl font-heading font-black text-brand-maroon uppercase tracking-tight">Direct Billing</h1>
             <p className="text-brand-text/50 font-medium">Add items to create a quick bill for walk-in customers.</p>
          </header>

          <div className="relative max-w-xl">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/30" />
             <Input 
               placeholder="Search menu items..." 
               className="pl-12 h-14 rounded-2xl border-brand-maroon/5 bg-white shadow-sm"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
          </div>

          {isLoadingProducts ? (
             <div className="py-20 text-center font-black text-brand-maroon/20 uppercase tracking-widest">Loading products...</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
               {products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map((product) => (
                 <Card 
                   key={product.id} 
                   onClick={() => addToCart(product)}
                   className="rounded-[32px] border-none bg-white shadow-xl shadow-brand-maroon/5 overflow-hidden group cursor-pointer hover:ring-2 hover:ring-brand-orange transition-all"
                 >
                   <div className="relative h-32">
                      <Image src={product.image || "/placeholder-dish.jpg"} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform" />
                   </div>
                   <CardContent className="p-4">
                      <h3 className="font-bold text-brand-maroon line-clamp-1">{product.name}</h3>
                      <p className="text-brand-orange font-black text-lg italic">₹{product.basePrice}</p>
                   </CardContent>
                 </Card>
               ))}
            </div>
          )}
        </div>

        {/* Right: Cart & Checkout */}
        <div className="flex-grow max-w-md">
           <Card className="rounded-[40px] border-none bg-white shadow-2xl shadow-brand-maroon/10 h-[calc(100vh-6rem)] sticky top-12 flex flex-col">
              <CardContent className="p-8 flex flex-col h-full">
                 <div className="flex items-center gap-3 mb-8">
                    <ShoppingBag className="w-6 h-6 text-brand-maroon" />
                    <h2 className="text-xl font-heading font-black uppercase text-brand-maroon">Current Sale</h2>
                 </div>

                 {/* Cart Items */}
                 <div className="flex-grow overflow-y-auto space-y-6 pr-2">
                    {cart.map((item) => (
                      <div key={item.product.id} className="flex gap-4">
                         <div className="relative w-16 h-16 rounded-xl overflow-hidden shadow-sm flex-shrink-0">
                            <Image src={item.product.image || "/placeholder-dish.jpg"} alt={item.product.name} fill className="object-cover" />
                         </div>
                         <div className="flex-grow space-y-1">
                            <h4 className="font-bold text-brand-maroon text-sm leading-tight">{item.product.name}</h4>
                            <p className="text-brand-orange font-black text-xs">₹{item.product.basePrice}</p>
                            <div className="flex items-center gap-4 pt-1">
                               <div className="flex items-center bg-brand-bg/50 rounded-lg p-1">
                                  <button onClick={() => updateQuantity(item.product.id, -1)} className="p-1 hover:text-brand-orange"><Minus className="w-3 h-3" /></button>
                                  <span className="w-8 text-center text-xs font-black">{item.quantity}</span>
                                  <button onClick={() => updateQuantity(item.product.id, 1)} className="p-1 hover:text-brand-orange"><Plus className="w-3 h-3" /></button>
                               </div>
                               <button onClick={() => removeFromCart(item.product.id)} className="text-red-300 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                            </div>
                         </div>
                         <div className="text-right font-black text-brand-maroon">
                            ₹{item.product.basePrice * item.quantity}
                         </div>
                      </div>
                    ))}
                    {cart.length === 0 && (
                      <div className="h-full flex flex-col items-center justify-center text-brand-text/30 space-y-4 py-20">
                         <ShoppingBag className="w-12 h-12 opacity-20" />
                         <p className="font-bold text-sm uppercase tracking-widest text-center">Cart is Empty</p>
                      </div>
                    )}
                 </div>

                 {/* Payment & Summary */}
                 <div className="pt-8 border-t border-brand-maroon/5 space-y-6 mt-auto">
                    <div className="grid grid-cols-3 gap-2">
                       {['CASH', 'UPI', 'CARD'].map((method) => (
                         <Button 
                           key={method}
                           variant="outline"
                           onClick={() => setPaymentMethod(method)}
                           className={cn(
                             "rounded-xl h-12 flex-col gap-1 border-brand-maroon/5",
                             paymentMethod === method ? "bg-brand-maroon text-brand-yellow" : "text-brand-text/40"
                           )}
                         >
                            {method === 'CASH' && <Banknote className="w-4 h-4" />}
                            {method === 'UPI' && <Smartphone className="w-4 h-4" />}
                            {method === 'CARD' && <CreditCard className="w-4 h-4" />}
                            <span className="text-[9px] font-black">{method}</span>
                         </Button>
                       ))}
                    </div>

                    <div className="space-y-2">
                       <div className="flex justify-between text-brand-text/40 font-bold text-xs uppercase tracking-widest">
                          <span>Subtotal</span>
                          <span>₹{subtotal}</span>
                       </div>
                       <div className="flex justify-between text-brand-text/40 font-bold text-xs uppercase tracking-widest">
                          <span>Tax (GST 5%)</span>
                          <span>₹{tax}</span>
                       </div>
                       <div className="flex justify-between text-brand-maroon font-black text-2xl pt-2">
                          <span>Total</span>
                          <span>₹{total}</span>
                       </div>
                    </div>

                    <Button 
                      onClick={handleCheckout}
                      disabled={cart.length === 0}
                      className="w-full h-16 rounded-2xl bg-brand-maroon hover:bg-brand-orange text-brand-yellow font-black text-lg uppercase tracking-widest disabled:opacity-50"
                    >
                       Place Order
                    </Button>
                 </div>
              </CardContent>
           </Card>
        </div>
      </main>

      {/* Invoice Modal Overlay */}
      {showInvoice && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
           <Card className="w-full max-w-lg rounded-[40px] bg-white overflow-hidden animate-in zoom-in duration-300">
              <CardContent className="p-12 space-y-8">
                 <div className="flex justify-center flex-col items-center gap-4 text-center">
                    <CheckCircle2 className="w-20 h-20 text-green-500" />
                    <h2 className="text-3xl font-heading font-black text-brand-maroon uppercase">Order Successful</h2>
                    <p className="text-brand-text/50 font-medium">Invoice #DD-{Math.floor(Math.random()*10000)} has been generated.</p>
                 </div>

                 <div className="bg-brand-bg/30 rounded-3xl p-8 space-y-4">
                    <div className="flex justify-between font-bold text-brand-maroon uppercase text-xs">
                       <span>Total Amount</span>
                       <span className="text-brand-orange font-black">₹{total}</span>
                    </div>
                    <div className="flex justify-between font-bold text-brand-maroon uppercase text-xs">
                       <span>Payment</span>
                       <span className="text-green-600">{paymentMethod}</span>
                    </div>
                 </div>

                 <div className="flex flex-col gap-4">
                    <Button className="w-full h-14 rounded-2xl bg-brand-maroon text-white font-bold gap-2">
                       <Printer className="w-5 h-5" />
                       Print Invoice
                    </Button>
                    <Button 
                      variant="ghost" 
                      onClick={() => {
                        setShowInvoice(false);
                        setCart([]);
                      }}
                      className="w-full h-14 rounded-2xl font-bold text-brand-text/50"
                    >
                       Done
                    </Button>
                 </div>
              </CardContent>
           </Card>
        </div>
      )}
    </div>
  );
}

