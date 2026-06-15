"use client";

import { ExploreView } from "@/views/ExploreView";
import { useAppContext } from "@/components/providers/AppProvider";

export default function HomePage() {
  const { savedIds, toggleSave } = useAppContext();

  return <ExploreView savedIds={savedIds} onToggleSave={toggleSave} />;
}
