"use client";

import React from "react";
import Image from "next/image";
import { Plus, Minus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Product } from "@/types";
import { useCart } from "@/lib/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { cart, addToCart, updateQuantity } = useCart();
  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <Card className="group overflow-hidden rounded-3xl border-none bg-white shadow-xl shadow-brand-maroon/5 transition-all hover:shadow-2xl hover:shadow-brand-maroon/10">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={product.image || "/placeholder-dish.jpg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {!product.isAvailable && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-[2px]">
            <Badge variant="destructive" className="bg-red-600 text-white font-bold px-4 py-1.5 text-sm rounded-full">
              SOLD OUT
            </Badge>
          </div>
        )}
        {product.isRawMaterial && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-brand-orange text-white font-bold rounded-full">
              RAW MATERIAL
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-6 space-y-2">
        <div className="flex justify-between items-start">
          <h3 className="font-heading font-bold text-xl text-brand-maroon">{product.name}</h3>
          <span className="font-bold text-lg text-brand-orange">₹{product.basePrice}</span>
        </div>
        <p className="text-sm text-brand-text/60 line-clamp-2 min-h-[40px]">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <AnimatePresence mode="wait">
          {cartItem ? (
            <motion.div 
              key="quantity-selector"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="flex items-center justify-between w-full bg-brand-yellow/20 rounded-2xl p-1 border border-brand-yellow/30"
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}
                className="h-10 w-10 text-brand-maroon hover:bg-brand-yellow rounded-xl"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="font-bold text-brand-maroon">{cartItem.quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
                className="h-10 w-10 text-brand-maroon hover:bg-brand-yellow rounded-xl"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="add-button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="w-full"
            >
              <Button
                className="w-full h-12 bg-brand-maroon hover:bg-brand-orange text-white rounded-2xl font-bold flex gap-2 disabled:bg-gray-200"
                disabled={!product.isAvailable}
                onClick={() => addToCart(product)}
              >
                <Plus className="w-5 h-5" />
                Add to Cart
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </CardFooter>
    </Card>
  );
}

