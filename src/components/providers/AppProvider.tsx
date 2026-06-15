"use client";

import React, { useState, useCallback } from "react";
import { ToastProvider, useToast } from "@/components/ui/Toast";
import type { Vehicle } from "@/types/vehicle.types";

interface AppContextValue {
  savedVehicles: Vehicle[];
  savedIds: string[];
  toggleSave: (vehicle: Vehicle) => void;
  removeSaved: (id: string) => void;
  checkoutConfigured: boolean;
  setCheckoutConfigured: (configured: boolean) => void;
}

const AppContext = React.createContext<AppContextValue | null>(null);

export function useAppContext(): AppContextValue {
  const context = React.useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}

function AppStateProvider({ children }: { children: React.ReactNode }) {
  const { showToast } = useToast();
  const [savedVehicles, setSavedVehicles] = useState<Vehicle[]>([]);
  const [checkoutConfigured, setCheckoutConfigured] = useState(false);

  const savedIds = savedVehicles.map((v) => v.id);

  const toggleSave = useCallback(
    (vehicle: Vehicle) => {
      setSavedVehicles((prev) => {
        const exists = prev.find((v) => v.id === vehicle.id);
        if (exists) {
          showToast(
            `${vehicle.make} ${vehicle.model} removed from saved.`,
            "favorite"
          );
          return prev.filter((v) => v.id !== vehicle.id);
        }
        showToast(
          `${vehicle.make} ${vehicle.model} saved to your collection!`,
          "favorite"
        );
        return [...prev, vehicle];
      });
    },
    [showToast]
  );

  const removeSaved = useCallback(
    (id: string) => {
      setSavedVehicles((prev) => {
        const vehicle = prev.find((v) => v.id === id);
        if (vehicle) {
          showToast(
            `${vehicle.make} ${vehicle.model} removed from saved.`,
            "favorite"
          );
        }
        return prev.filter((v) => v.id !== id);
      });
    },
    [showToast]
  );

  return (
    <AppContext.Provider
      value={{
        savedVehicles,
        savedIds,
        toggleSave,
        removeSaved,
        checkoutConfigured,
        setCheckoutConfigured,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <AppStateProvider>{children}</AppStateProvider>
    </ToastProvider>
  );
}
