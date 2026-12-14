"use client";

import { useEffect, useState } from "react";

export type ShortcutPlatform = "mac" | "desktop" | "touch";

/**
 * Hydration-safe platform detection so the macOS Command glyph (⌘)
 * ONLY appears on Apple macOS desktop browsers—never on Windows, Linux, or phones.
 */
export function useDeviceShortcut(): ShortcutPlatform {
  const [platform, setPlatform] = useState<ShortcutPlatform>("desktop");

  useEffect(() => {
    const isCoarsePointer =
      window.matchMedia("(pointer: coarse)").matches ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

    if (isCoarsePointer) {
      setPlatform("touch");
      return;
    }

    const ua = navigator.userAgent || "";
    const navPlatform =
      (navigator as Navigator & { userAgentData?: { platform?: string } })
        .userAgentData?.platform ||
      navigator.platform ||
      "";

    const isMac = /Mac/i.test(navPlatform) || /Macintosh|Mac OS X/i.test(ua);
    setPlatform(isMac ? "mac" : "desktop");
  }, []);

  return platform;
}
