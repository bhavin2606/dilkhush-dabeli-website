"use client";

import React from "react";
import { Provider } from "react-redux";
import { store } from "@/lib/redux/store";
import { LocationProvider } from "./LocationContext";
import { CartProvider } from "./CartContext";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <LocationProvider>
        <CartProvider>
          {children}
          <Toaster richColors position="top-right" />
        </CartProvider>
      </LocationProvider>
    </Provider>
  );
}
