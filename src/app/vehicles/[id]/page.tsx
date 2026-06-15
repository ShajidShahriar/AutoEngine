"use client";

import { use } from "react";
import { DetailsView } from "@/views/DetailsView";
import { useAppContext } from "@/components/providers/AppProvider";

interface VehiclePageProps {
  params: Promise<{ id: string }>;
}

export default function VehiclePage({ params }: VehiclePageProps) {
  const { id } = use(params);
  const { savedIds, toggleSave } = useAppContext();

  return (
    <DetailsView
      vehicleId={id}
      savedIds={savedIds}
      onToggleSave={toggleSave}
    />
  );
}
