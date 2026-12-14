"use client";

import { useEffect, useState } from "react";

export interface ViewportCapability {
  /**
   * True on desktop, laptop, tablet/iPad (>= 768px), or a phone rotated to landscape.
   * False on a portrait mobile phone (< 768px and height >= width).
   */
  canShowDesktop: boolean;
  isPortraitPhone: boolean;
  /**
   * True only on true desktop/laptop screens (>= 1024px) where simulating
   * narrower Tablet/Mobile preview frames makes sense. On actual Phones (< 768px)
   * and Tablets (768px–1023px), full-screen previews fill 100% width edge-to-edge.
   */
  isDesktopScreen: boolean;
  isTabletScreen: boolean;
}

/**
 * Hydration-safe viewport detector so portrait phone visitors only see the Mobile view
 * and never see the Desktop toggle unless they rotate to landscape or use a tablet/iPad/desktop.
 * Real phones and tablets (< 1024px) always render full-bleed width with no side bars.
 */
export function useViewportCapability(): ViewportCapability {
  const [state, setState] = useState<ViewportCapability>({
    canShowDesktop: true,
    isPortraitPhone: false,
    isDesktopScreen: true,
    isTabletScreen: false,
  });

  useEffect(() => {
    const evaluate = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isDesktopScreen = w >= 1024;
      const isTabletScreen = w >= 768 && w < 1024;
      const isLandscapePhone = w < 768 && w > h;
      const canShowDesktop = isDesktopScreen || isTabletScreen || isLandscapePhone;
      setState({
        canShowDesktop,
        isPortraitPhone: !canShowDesktop,
        isDesktopScreen,
        isTabletScreen,
      });
    };

    evaluate();
    window.addEventListener("resize", evaluate);
    window.addEventListener("orientationchange", evaluate);
    return () => {
      window.removeEventListener("resize", evaluate);
      window.removeEventListener("orientationchange", evaluate);
    };
  }, []);

  return state;
}
