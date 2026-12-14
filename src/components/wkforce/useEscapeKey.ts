"use client";

import { useEffect } from "react";

/**
 * Captures Escape key to close an inner Wkforce modal/drawer cleanly
 * without allowing the key event to dismiss the outer Portfolio Pop-Out modal.
 */
export function useEscapeKey(active: boolean, onClose: () => void) {
  useEffect(() => {
    if (!active) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [active, onClose]);
}
