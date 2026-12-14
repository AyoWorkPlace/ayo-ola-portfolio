"use client";

import React, { useEffect, useRef, useState } from "react";
import { Globe, Smartphone } from "lucide-react";
import { DCarbonTreatedHome } from "@/components/dcarbon/DCarbonTreatedHome";

/**
 * Live passive thumbnail preview of Ayo's 8-page DCarbon Solutions public website.
 * Strictly represents Ayo's public website design scope (no platform dashboard card).
 * Scales the real responsive Hero fold cleanly for Desktop and Mobile viewports.
 */
export function RecWebsitePreview() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.26);
  const [isMobileScreen, setIsMobileScreen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const updateMedia = () => setIsMobileScreen(mq.matches);
    updateMedia();
    mq.addEventListener("change", updateMedia);
    return () => mq.removeEventListener("change", updateMedia);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const baseWidth = isMobileScreen ? 390 : 1440;
    const compute = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / baseWidth);
    };
    compute();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(compute);
      ro.observe(el);
      return () => ro.disconnect();
    }
  }, [isMobileScreen]);

  const baseWidth = isMobileScreen ? 390 : 1440;

  return (
    <div className="w-full p-4 sm:p-5 flex flex-col justify-center">
      <div className="w-full rounded-xl border border-hairline-strong overflow-hidden shadow-sm bg-white">
        {/* Minimal Browser Chrome */}
        <div className="px-3 py-2 border-b border-[#e5e7eb] bg-[#f8fbfb] flex items-center justify-between gap-2 text-[#013331]">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#d1d5db] shrink-0" />
            <span className="w-2 h-2 rounded-full bg-[#d1d5db] shrink-0" />
            <span className="w-2 h-2 rounded-full bg-[#d1d5db] shrink-0" />
            <span className="ml-1.5 inline-flex items-center gap-1 font-mono-tech text-[9.5px] text-[#4B5563] truncate">
              <Globe className="w-2.5 h-2.5 text-[#056C69] shrink-0" />
              <span className="truncate">dcarbon-website.preview</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#056C69]/10 text-[#056C69] shrink-0">
            <Smartphone className="w-2.5 h-2.5" />
            <span>8 Pages</span>
          </span>
        </div>

        {/* Live Proportionally Scaled Real DCarbon Hero Fold */}
        <div
          ref={stageRef}
          className={`relative w-full overflow-hidden bg-white ${
            isMobileScreen ? "aspect-[390/560]" : "aspect-[16/11]"
          }`}
        >
          <div
            className="origin-top-left pointer-events-none select-none transition-transform duration-500 group-hover:scale-[1.015]"
            style={{
              width: `${baseWidth}px`,
              transform: `scale(${scale})`,
            }}
          >
            <DCarbonTreatedHome
              interactive={false}
              forceMobile={isMobileScreen}
              previewFoldOnly={true}
            />
          </div>
        </div>
      </div>

      <span
        className="mt-3 text-center font-mono-tech text-[10px] tracking-[0.1em] uppercase"
        style={{ color: "var(--muted)" }}
      >
        Open Case Study · Launch Interactive 8-Page Web &amp; Mobile Preview
      </span>
    </div>
  );
}
