"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Monitor, Smartphone } from "lucide-react";
import { useViewportCapability } from "@/hooks/useViewportCapability";
import {
  DCarbonTreatedHome,
  type DCarbonPage,
} from "@/components/dcarbon/DCarbonTreatedHome";

export default function DCarbonPreviewPage() {
  const { canShowDesktop, isDesktopScreen } = useViewportCapability();
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [page, setPage] = useState<DCarbonPage>("home");

  useEffect(() => {
    if (!canShowDesktop) {
      setViewport("mobile");
    }
  }, [canShowDesktop]);

  const effectiveViewport: "desktop" | "mobile" = canShowDesktop
    ? viewport
    : "mobile";

  return (
    <div className="min-h-screen bg-[#121417] flex flex-col">
      {/* Review Control Bar (Back to Portfolio + Orientation-Aware Desktop/Mobile Switch) */}
      <div className="sticky top-0 z-50 bg-[#0d0f12] text-white border-b border-white/10 px-3 sm:px-6 h-12 flex items-center justify-between gap-2 text-xs font-mono-tech">
        <Link
          href="/work/rec-website"
          className="inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          <span>Back to Portfolio</span>
        </Link>

        {canShowDesktop ? (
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
            Mobile View
          </span>
        )}
      </div>

      {/* Rendered Full-Screen Canvas — overflow-x-clip preserves window sticky positioning so header sits flush at y=48px */}
      <div className="flex-1 flex justify-center overflow-x-clip">
        <div
          className={`w-full transition-[max-width] duration-300 overflow-x-clip bg-white ${
            effectiveViewport === "mobile" && isDesktopScreen
              ? "max-w-[390px] min-h-[calc(100vh-48px)] border-x border-white/15 shadow-2xl"
              : "w-full min-h-[calc(100vh-48px)]"
          }`}
        >
          <DCarbonTreatedHome
            forceMobile={effectiveViewport === "mobile"}
            stickyTopPx={48}
            page={page}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}
