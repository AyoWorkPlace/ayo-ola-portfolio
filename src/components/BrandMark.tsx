import React from "react";

interface BrandMarkProps {
  className?: string;
}

/**
 * Ayo Ola personal geometric monogram (Option A: adaptive ink bars + vermilion apex).
 */
export function BrandMark({ className = "h-[18px] w-auto" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 200 120"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <polygon points="8,108 85,16 118,16 41,108" fill="var(--ink)" />
      <polygon points="56,108 133,16 166,16 89,108" fill="var(--ink)" />
      <polygon points="131,76 148,56 192,108 158,108" fill="var(--ink)" />
      <polygon points="105,108 122,87 139,108" fill="var(--accent)" />
    </svg>
  );
}
