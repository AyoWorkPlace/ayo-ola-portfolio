"use client";

import React, { useEffect, useRef, useState } from "react";
import { WkforceApp } from "@/components/wkforce/WkforceApp";

interface WKForcePreviewProps {
  compact?: boolean;
}

/**
 * Passive, proportionally scaled live preview of the Wkforce V2 Platform
 * for the portfolio homepage card (1440px scaled cleanly to card width).
 */
export function WKForcePreview({ compact = false }: WKForcePreviewProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.42);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 1440);
    };
    update();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }
  }, []);

  return (
    <div
      ref={hostRef}
      className={`relative w-full overflow-hidden rounded-xl border border-hairline bg-[#F9FAFB] shadow-sm select-none ${
        compact ? "h-[245px]" : "h-[360px]"
      }`}
    >
      {/* Top Browser/App Mini Chrome */}
      <div className="relative z-10 h-6 px-2.5 border-b border-[#E5E7EB] bg-white flex items-center justify-between text-[9px] font-mono-tech text-[#6B7280]">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D1D5DB]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#D1D5DB]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#D1D5DB]" />
          <span className="ml-1.5 text-[#5C2D91] font-semibold">wkforce.local/work</span>
        </div>
        <span className="px-1.5 py-0.5 rounded bg-[#F5F2FA] text-[#5C2D91] font-semibold">
          V2 · Work Flow
        </span>
      </div>

      {/* Proportionally Scaled Live Wkforce V2 Platform */}
      <div className="relative w-full h-[calc(100%-24px)] overflow-hidden pointer-events-none">
        <div
          className="origin-top-left"
          style={{
            width: "1440px",
            transform: `scale(${scale})`,
          }}
        >
          <WkforceApp forceMobile={false} interactive={false} />
        </div>
      </div>
    </div>
  );
}
