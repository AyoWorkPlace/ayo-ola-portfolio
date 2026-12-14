"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { WkThemeTokens } from "./wkTokens";

interface WkShellLayoutContextValue {
  isCompactShell: boolean;
}

export const WkShellLayoutContext = createContext<WkShellLayoutContextValue>({
  isCompactShell: false,
});

export function useWkShellLayout() {
  return useContext(WkShellLayoutContext);
}

interface WkPageLayoutProps {
  t: WkThemeTokens;
  interactive?: boolean;
  header?: React.ReactNode;
  headerBg?: string;
  scrollResetKey?: string | number;
  children: React.ReactNode;
}

/**
 * Standard Wkforce page layout:
 * - Desktop (>= 1024px): Pinned header + independently scrolling body.
 * - Phone & Tablet (< 1024px): Fixed shell Topbar stays stuck at the top, while
 *   the page Header + Tabs scroll naturally 1:1 alongside the content as the user
 *   scrolls down (zero empty gap), and smoothly glide back down into view on any
 *   upward scroll without needing to reach the top of the page.
 */
export function WkPageLayout({
  t,
  interactive = true,
  header,
  headerBg,
  scrollResetKey,
  children,
}: WkPageLayoutProps) {
  const { isCompactShell } = useWkShellLayout();
  const scrollRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const [headerHeight, setHeaderHeight] = useState(0);
  const [headerOffset, setHeaderOffset] = useState(0);
  const [isGliding, setIsGliding] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const offsetRef = useRef(0);
  const prevTopRef = useRef(0);
  const upAccumRef = useRef(0);

  // Measure sticky header height accurately so 1:1 scroll-along has zero gap
  useEffect(() => {
    if (!interactive || !isCompactShell) return;
    const el = headerRef.current;
    if (!el) return;
    const measure = () => {
      const h = el.offsetHeight;
      if (h > 0) setHeaderHeight(h);
    };
    measure();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
  }, [interactive, isCompactShell, scrollResetKey]);

  // Reset scroll position & reveal header when navigating between tabs/screens
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    offsetRef.current = 0;
    prevTopRef.current = 0;
    upAccumRef.current = 0;
    setIsGliding(false);
    setHeaderOffset(0);
    setIsScrolled(false);
  }, [scrollResetKey, isCompactShell]);

  const handleCompactScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const currentTop = Math.max(0, el.scrollTop);
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
    const h = headerRef.current?.offsetHeight || headerHeight;

    const nextScrolled = currentTop > 8;
    if (nextScrolled !== isScrolled) setIsScrolled(nextScrolled);

    // At the very top of the page: flush at 0
    if (currentTop <= 0) {
      prevTopRef.current = 0;
      upAccumRef.current = 0;
      if (offsetRef.current !== 0) {
        offsetRef.current = 0;
        setIsGliding(false);
        setHeaderOffset(0);
      }
      return;
    }

    // Ignore bottom overscroll bounce
    if (maxScroll > 0 && currentTop > maxScroll) {
      prevTopRef.current = currentTop;
      return;
    }

    const delta = currentTop - prevTopRef.current;
    prevTopRef.current = currentTop;
    if (delta === 0) return;

    if (delta > 0) {
      // Scrolling down (content moving up):
      // Translate sticky header up 1:1 with scroll so it scrolls naturally with the content (0px gap!)
      upAccumRef.current = 0;
      const nextOffset = Math.max(-h, offsetRef.current - delta);
      if (nextOffset !== offsetRef.current) {
        offsetRef.current = nextOffset;
        if (isGliding) setIsGliding(false);
        setHeaderOffset(nextOffset);
      }
    } else {
      // Scrolling up (content moving down):
      // Trigger a smooth glide-down back to 0 without needing to reach the top
      upAccumRef.current += -delta;
      if (currentTop <= h) {
        // Near top: never allow a gap between header bottom and first content card
        const minNoGap = -currentTop;
        if (upAccumRef.current >= 10 && offsetRef.current < 0) {
          offsetRef.current = 0;
          setIsGliding(true);
          setHeaderOffset(0);
        } else if (offsetRef.current < minNoGap) {
          offsetRef.current = minNoGap;
          setIsGliding(false);
          setHeaderOffset(minNoGap);
        }
      } else if (upAccumRef.current >= 10 && offsetRef.current < 0) {
        offsetRef.current = 0;
        setIsGliding(true);
        setHeaderOffset(0);
      }
    }
  };

  // Passive preview card mode
  if (!interactive) {
    return (
      <div className="flex flex-col w-full">
        {header && (
          <div
            className="shrink-0 w-full border-b"
            style={{
              backgroundColor: headerBg ?? t.ground,
              borderColor: t.border,
            }}
          >
            {header}
          </div>
        )}
        <div className="w-full">{children}</div>
      </div>
    );
  }

  // Phone & Tablet (< 1024px): 1:1 scroll-along on scroll down, smooth glide-down on scroll up
  if (isCompactShell) {
    const isFullyHidden = headerHeight > 0 && headerOffset <= -(headerHeight - 2);
    const stateLabel =
      headerOffset === 0
        ? "visible"
        : isFullyHidden
        ? "hidden"
        : "scrolling";

    return (
      <div
        ref={scrollRef}
        onScroll={handleCompactScroll}
        data-wk-scroll="compact"
        className="flex-1 min-h-0 w-full overflow-y-auto relative"
      >
        {header && (
          <div
            ref={headerRef}
            data-wk-headroom={stateLabel}
            data-wk-offset={Math.round(headerOffset)}
            className="sticky top-0 z-20 w-full border-b will-change-transform"
            style={{
              backgroundColor: headerBg ?? t.ground,
              borderColor: t.border,
              transform: `translate3d(0, ${headerOffset}px, 0)`,
              transition: isGliding
                ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease"
                : "none",
              pointerEvents: isFullyHidden ? "none" : "auto",
              boxShadow:
                headerOffset === 0 && isScrolled
                  ? "0 4px 12px rgba(0, 0, 0, 0.08)"
                  : "none",
            }}
          >
            {header}
          </div>
        )}
        <div className="w-full">{children}</div>
      </div>
    );
  }

  // Desktop (>= 1024px): Pinned header + independently scrolling body
  return (
    <div className="flex flex-col w-full h-full min-h-0 overflow-hidden">
      {header && (
        <div
          className="shrink-0 w-full border-b"
          style={{
            backgroundColor: headerBg ?? t.ground,
            borderColor: t.border,
          }}
        >
          {header}
        </div>
      )}
      <div ref={scrollRef} className="flex-1 min-h-0 w-full overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
