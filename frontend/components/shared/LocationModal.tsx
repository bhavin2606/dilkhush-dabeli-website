"use client";

import React, { useState, useEffect } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin, Globe, ChevronRight } from "lucide-react";
import { useLocation } from "@/lib/context/LocationContext";
import { useGetBranchesQuery } from "@/lib/redux/api";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

export function LocationModal() {
  const { selectedCity, setLocation, isLocationModalOpen, setIsLocationModalOpen } = useLocation();
  const { data: branches = [], isLoading: isLoadingBranches } = useGetBranchesQuery();
  const [step, setStep] = useState(1); // 1: City Selection, 2: Branch Selection

  useEffect(() => {
    if (selectedCity === null) {
      const timer = setTimeout(() => setIsLocationModalOpen(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [selectedCity, setIsLocationModalOpen]);

  // Reset step to 1 when modal is opened
  useEffect(() => {
    if (isLocationModalOpen) {
      setStep(1);
    }
  }, [isLocationModalOpen]);

  const handleCitySelect = (city: "Bardoli" | "Other") => {
    if (city === "Other") {
      setLocation("Other");
      setIsLocationModalOpen(false);
    } else {
      setStep(2);
    }
  };

  const handleBranchSelect = (branchId: string) => {
    const branch = branches.find((b: any) => b.id === branchId);
    if (branch) {
      setLocation("Bardoli", branch);
      setIsLocationModalOpen(false);
    }
  };

  const [isDetecting, setIsDetecting] = useState(false);

  const handleDetectLocation = () => {
    setIsDetecting(true);
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      setIsDetecting(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // Bardoli is approx 21.1, 73.1
        // For now, we'll just simulate detection and select Bardoli
        // In a real app, we'd use reverse geocoding
        setTimeout(() => {
          handleCitySelect("Bardoli");
          setIsDetecting(false);
        }, 1000);
      },
      (error) => {
        alert("Unable to retrieve your location. Please select manually.");
        setIsDetecting(false);
      }
    );
  };

  return (
    <Dialog open={isLocationModalOpen} onOpenChange={(open) => !selectedCity ? null : setIsLocationModalOpen(open)}>
      <DialogContent className="sm:max-w-[450px] bg-brand-bg border-brand-maroon/20 p-0 overflow-hidden">
        <div className="bg-brand-yellow p-6 text-brand-maroon">
          <DialogHeader>
            <DialogTitle className="text-2xl font-heading font-bold text-center">
              {step === 1 ? "Where are you ordering from?" : "Choose your branch"}
            </DialogTitle>
            <DialogDescription className="text-brand-maroon/70 text-center font-medium">
              We need your location to show the correct menu and delivery options.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-6">
          {step === 1 && (
            <Button
              variant="outline"
              onClick={handleDetectLocation}
              disabled={isDetecting}
              className="w-full mb-6 h-12 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white rounded-xl font-bold flex items-center justify-center gap-2 group transition-all"
            >
              <Globe className={cn("w-5 h-5", isDetecting && "animate-spin")} />
              {isDetecting ? "Detecting..." : "Use Current Location"}
            </Button>
          )}

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid gap-4"
              >
                <Button 
                  variant="outline"
                  onClick={() => handleCitySelect("Bardoli")}
                  className="h-20 flex items-center justify-between px-6 border-brand-maroon/20 hover:border-brand-orange hover:bg-brand-orange/5 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-lg text-brand-text">Bardoli</div>
                      <div className="text-xs text-brand-text/60">Enjoy the original taste of Kutch in Bardoli</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-brand-text/30 group-hover:text-brand-orange transition-colors" />
                </Button>

                <Button 
                  variant="outline"
                  onClick={() => handleCitySelect("Other")}
                  className="h-20 flex items-center justify-between px-6 border-brand-maroon/20 hover:border-brand-maroon hover:bg-brand-maroon/5 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-maroon/10 flex items-center justify-center text-brand-maroon">
                      <Globe className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-lg text-brand-text">Other City</div>
                      <div className="text-xs text-brand-text/60">We ship our famous masalas across India</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-brand-text/30 group-hover:text-brand-maroon transition-colors" />
                </Button>
              </motion.div>
            ) : (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid gap-3"
              >
                {isLoadingBranches ? (
                  <div className="py-10 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-maroon/20" /></div>
                ) : (
                  branches.map((branch: any) => (
                    <Button 
                      key={branch.id}
                      variant="outline"
                      onClick={() => handleBranchSelect(branch.id)}
                      className="h-16 flex flex-col items-start justify-center px-6 border-brand-maroon/20 hover:border-brand-orange hover:bg-brand-orange/5"
                    >
                      <div className="font-bold text-brand-text">{branch.name}</div>
                      <div className="text-xs text-brand-text/60">{branch.address}</div>
                    </Button>
                  ))
                )}
                <button 
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-brand-maroon hover:underline mt-2 text-center"
                >
                  Back to city selection
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
