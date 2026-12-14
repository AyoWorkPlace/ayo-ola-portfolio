"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Monitor, Smartphone, Tablet } from "lucide-react";
import { useViewportCapability } from "@/hooks/useViewportCapability";
import { WkforceApp } from "@/components/wkforce/WkforceApp";

type PreviewViewport = "desktop" | "tablet" | "mobile";

export default function WKForceFullScreenPreviewPage() {
  const { isDesktopScreen, isTabletScreen, isPortraitPhone } =
    useViewportCapability();
  const [viewport, setViewport] = useState<PreviewViewport>("desktop");

  useEffect(() => {
    if (isPortraitPhone) {
      setViewport("mobile");
    } else if (isTabletScreen) {
      setViewport("tablet");
    }
  }, [isPortraitPhone, isTabletScreen]);

  const effectiveViewport: PreviewViewport = isDesktopScreen
    ? viewport
    : isTabletScreen
    ? "tablet"
    : "mobile";

  // Constrain width ONLY when simulating a smaller device on a true Desktop screen (>= 1024px).
  // Real Phones and Tablets ALWAYS get 100% full-width edge-to-edge canvas with zero side bars!
  const frameWidthClass = !isDesktopScreen
    ? "w-full"
    : effectiveViewport === "mobile"
    ? "max-w-[390px] border-x border-white/15 shadow-2xl"
    : effectiveViewport === "tablet"
    ? "max-w-[768px] border-x border-white/15 shadow-2xl"
    : "w-full";

  return (
    <div className="h-[100dvh] overflow-hidden bg-[#121417] flex flex-col">
      {/* Portfolio Top Navigation Bar (always visible) */}
      <div className="shrink-0 z-50 bg-[#0d0f12] text-white border-b border-white/10 px-3 sm:px-6 h-12 flex items-center justify-between gap-2 text-xs font-mono-tech">
        <Link
          href="/work/wkforce"
          className="inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          <span>Back to Portfolio</span>
        </Link>

        {isDesktopScreen ? (
          <div className="flex items-center gap-1 p-0.5 rounded-full border border-white/15 bg-white/5 shrink-0">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full uppercase tracking-wider text-[10px] cursor-pointer transition-colors ${
                effectiveViewport === "desktop"
                  ? "bg-white text-[#111111] font-semibold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Monitor className="w-3 h-3" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport("tablet")}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full uppercase tracking-wider text-[10px] cursor-pointer transition-colors ${
                effectiveViewport === "tablet"
                  ? "bg-white text-[#111111] font-semibold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Tablet className="w-3 h-3" />
              <span>Tablet 768px</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full uppercase tracking-wider text-[10px] cursor-pointer transition-colors ${
                effectiveViewport === "mobile"
                  ? "bg-white text-[#111111] font-semibold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Smartphone className="w-3 h-3" />
              <span>Mobile 390px</span>
            </button>
          </div>
        ) : (
          <span className="text-[10px] uppercase tracking-wider text-white/60">
            {isTabletScreen ? "Tablet View" : "Mobile View"}
          </span>
        )}
      </div>

      {/* Full-Screen Interactive Wkforce V2 Canvas (Full-Width on Real Phone & Tablet) */}
      <div className="flex-1 min-h-0 flex justify-center overflow-hidden">
        <div
          className={`w-full h-full transition-[max-width] duration-300 overflow-hidden ${frameWidthClass}`}
          style={{ backgroundColor: "#F9FAFB" }}
        >
          <WkforceApp
            forceMobile={effectiveViewport === "mobile"}
            interactive={true}
          />
        </div>
      </div>
    </div>
  );
}
