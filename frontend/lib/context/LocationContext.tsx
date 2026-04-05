"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Branch } from "@/types";

interface LocationContextType {
  selectedCity: "Bardoli" | "Other" | null;
  selectedBranch: Branch | null;
  setLocation: (city: "Bardoli" | "Other", branch?: Branch | null) => void;
  isLocationModalOpen: boolean;
  setIsLocationModalOpen: (isOpen: boolean) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [selectedCity, setSelectedCity] = useState<"Bardoli" | "Other" | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  useEffect(() => {
    const savedCity = localStorage.getItem("dilkhush-city");
    const savedBranch = localStorage.getItem("dilkhush-branch");
    if (savedCity) setSelectedCity(savedCity as "Bardoli" | "Other");
    if (savedBranch) setSelectedBranch(JSON.parse(savedBranch));
  }, []);

  const setLocation = (city: "Bardoli" | "Other", branch: Branch | null = null) => {
    setSelectedCity(city);
    setSelectedBranch(branch);
    localStorage.setItem("dilkhush-city", city);
    if (branch) {
      localStorage.setItem("dilkhush-branch", JSON.stringify(branch));
    } else {
      localStorage.removeItem("dilkhush-branch");
    }
    
    // Dispatch custom event for cart clearing if needed
    window.dispatchEvent(new CustomEvent("location-changed"));
  };

  return (
    <LocationContext.Provider value={{ 
      selectedCity, 
      selectedBranch, 
      setLocation, 
      isLocationModalOpen, 
      setIsLocationModalOpen 
    }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error("useLocation must be used within a LocationProvider");
  }
  return context;
}
