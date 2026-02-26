"use client";

import { AnimatePresence } from "framer-motion";
import { useInspirationStore } from "@/store/useInspirationStore";
import Sky from "@/components/Sky";
import Sea from "@/components/Sea";
import GuardianLighthouse from "@/components/GuardianLighthouse";
import Gallery from "@/components/Gallery";

/**
 * Main Home Page for Dream Writer.
 * Handles switching between the Home view (Sky/Sea) and the Inspiration Gallery.
 */
export default function Home() {
  const viewMode = useInspirationStore((state) => state.viewMode);

  return (
    <main className="relative flex flex-col h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {viewMode === "home" ? (
          <div key="home" className="flex flex-col h-full w-full">
            <GuardianLighthouse />

            {/* 60% Sky Area */}
            <div className="flex-none h-[60%]">
              <Sky />
            </div>

            {/* 40% Sea Area */}
            <div className="flex-none h-[40%]">
              <Sea />
            </div>
          </div>
        ) : (
          <Gallery key="gallery" />
        )}
      </AnimatePresence>
    </main>
  );
}
