"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckoutView } from "@/views/CheckoutView";
import { useAppContext } from "@/components/providers/AppProvider";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const vehicleId = searchParams.get("vehicle");
  const { setCheckoutConfigured } = useAppContext();

  return (
    <CheckoutView
      vehicleId={vehicleId}
      onSetCheckoutConfigured={setCheckoutConfigured}
    />
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="p-16 text-center">
          <div className="w-10 h-10 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto" />
          <p className="text-xs text-on-surface-variant mt-4">
            Loading configurator
          </p>
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
