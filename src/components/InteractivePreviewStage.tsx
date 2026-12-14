"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ExternalLink,
  Globe,
  Maximize2,
  Monitor,
  MousePointerClick,
  Smartphone,
  Tablet,
  X,
} from "lucide-react";
import { ProjectItem, SITE_CONFIG } from "@/data/portfolio";
import { useViewportCapability } from "@/hooks/useViewportCapability";
import {
  DCarbonTreatedHome,
  type DCarbonPage,
} from "./dcarbon/DCarbonTreatedHome";
import { SundayBookPreview } from "./previews/SundayBookPreview";
import { WkforceApp } from "./wkforce/WkforceApp";

interface InteractivePreviewStageProps {
  project: ProjectItem;
}

const PAGE_SLUG_LABELS: Record<DCarbonPage, string> = {
  home: "",
  team: "team",
  careers: "careers",
  "job-detail": "careers/regulatory-compliance-manager",
  press: "press",
  "press-article": "press/solar-power-savings",
  "help-center": "help",
  "help-article": "help/technical-integrations",
};

const FULLSCREEN_PREVIEW_ROUTES: Partial<Record<ProjectItem["id"], string>> = {
  "rec-website": "/preview/dcarbon",
  wkforce: "/preview/wkforce",
};

export function InteractivePreviewStage({
  project,
}: InteractivePreviewStageProps) {
  const { canShowDesktop, isDesktopScreen, isTabletScreen } =
    useViewportCapability();
  const [isPopped, setIsPopped] = useState(false);
  const [viewMode, setViewMode] = useState<"desktop" | "tablet" | "mobile">(
    "desktop"
  );
  const [dcarbonPage, setDcarbonPage] = useState<DCarbonPage>("home");
  const [wkforceSlug, setWkforceSlug] = useState<string>("work");

  const passiveFrameRef = useRef<HTMLDivElement>(null);
  const popoutScrollRef = useRef<HTMLDivElement>(null);
  const [passiveScale, setPassiveScale] = useState(0.76);

  // Auto-select appropriate default viewport on phones and tablets
  useEffect(() => {
    if (!canShowDesktop) {
      setViewMode("mobile");
    } else if (isTabletScreen && project.id === "wkforce") {
      setViewMode("tablet");
    }
  }, [canShowDesktop, isTabletScreen, project.id]);

  const effectiveViewMode: "desktop" | "tablet" | "mobile" = !canShowDesktop
    ? "mobile"
    : project.id !== "wkforce" && viewMode === "tablet"
    ? "desktop"
    : viewMode;

  // Scale passive Desktop 1440px preview cleanly to fit the embedded stage box
  useEffect(() => {
    if (
      (project.id !== "rec-website" && project.id !== "wkforce") ||
      effectiveViewMode !== "desktop"
    )
      return;
    const el = passiveFrameRef.current;
    if (!el) return;
    const compute = () => {
      const w = el.clientWidth;
      if (w > 0) setPassiveScale(Math.min(1, w / 1440));
    };
    compute();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(compute);
      ro.observe(el);
      return () => ro.disconnect();
    }
  }, [project.id, effectiveViewMode]);

  // Lock background page in place & listen for ESC when popped out
  useEffect(() => {
    if (!isPopped) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsPopped(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isPopped]);

  const isWebsiteProject = project.id === "rec-website";
  const isWkforceProject = project.id === "wkforce";
  const isStealthProject = project.id === "stealth-mobile-app";
  const supportsDesktopMobile = isWebsiteProject || isWkforceProject;
  const fullScreenHref = FULLSCREEN_PREVIEW_ROUTES[project.id] ?? null;
  const pageSlug = PAGE_SLUG_LABELS[dcarbonPage] ?? "";

  const renderPassiveEmbedded = () => {
    if (project.id === "rec-website") {
      if (effectiveViewMode === "mobile") {
        // Takes the exact rectangular canvas shape (no inner fake phone frame)
        return (
          <div className="w-[390px] max-w-full h-full bg-white border-x border-hairline overflow-hidden">
            <DCarbonTreatedHome
              interactive={false}
              forceMobile={true}
              page={dcarbonPage}
              previewFoldOnly={dcarbonPage === "home"}
            />
          </div>
        );
      }

      return (
        <div
          ref={passiveFrameRef}
          className="relative w-full h-full overflow-hidden bg-white"
        >
          <div
            className="origin-top-left pointer-events-none select-none"
            style={{
              width: "1440px",
              transform: `scale(${passiveScale})`,
            }}
          >
            <DCarbonTreatedHome
              interactive={false}
              forceMobile={false}
              page={dcarbonPage}
              previewFoldOnly={dcarbonPage === "home"}
            />
          </div>
        </div>
      );
    }

    if (project.id === "stealth-mobile-app") {
      return (
        <div
          className="w-full h-full flex items-center justify-center p-4 pointer-events-none select-none"
          style={{ backgroundColor: "var(--bg-elevated)" }}
        >
          <SundayBookPreview compact={false} />
        </div>
      );
    }

    if (project.id === "wkforce") {
      if (effectiveViewMode === "mobile") {
        return (
          <div className="w-[390px] max-w-full h-full bg-[#F9FAFB] border-x border-hairline overflow-hidden pointer-events-none select-none">
            <WkforceApp forceMobile={true} interactive={false} />
          </div>
        );
      }

      if (effectiveViewMode === "tablet") {
        return (
          <div className="w-[768px] max-w-full h-full bg-[#F9FAFB] border-x border-hairline overflow-hidden pointer-events-none select-none">
            <WkforceApp
              forceMobile={false}
              forceTablet={true}
              interactive={false}
            />
          </div>
        );
      }

      return (
        <div
          ref={passiveFrameRef}
          className="relative w-full h-full overflow-hidden bg-[#F9FAFB]"
        >
          <div
            className="origin-top-left pointer-events-none select-none"
            style={{
              width: "1440px",
              transform: `scale(${passiveScale})`,
            }}
          >
            <WkforceApp forceMobile={false} interactive={false} />
          </div>
        </div>
      );
    }

    return (
      <div
        className="w-full h-full flex items-center justify-center p-4 pointer-events-none select-none"
        style={{ backgroundColor: "var(--bg-elevated)" }}
      >
        <SundayBookPreview compact={false} />
      </div>
    );
  };

  const renderInteractivePopout = () => {
    if (project.id === "rec-website") {
      // Both Desktop and Mobile 390px fill the dialog canvas directly (no fake inner phone box)
      return (
        <div
          ref={popoutScrollRef}
          className="w-full h-full overflow-y-auto overflow-x-hidden bg-white"
        >
          <DCarbonTreatedHome
            interactive={true}
            forceMobile={effectiveViewMode === "mobile"}
            stickyTopPx={0}
            page={dcarbonPage}
            onPageChange={setDcarbonPage}
            scrollContainerRef={popoutScrollRef}
          />
        </div>
      );
    }

    if (project.id === "wkforce") {
      return (
        <div
          ref={popoutScrollRef}
          className="w-full h-full overflow-hidden bg-[#F9FAFB]"
        >
          <WkforceApp
            interactive={true}
            forceMobile={effectiveViewMode === "mobile"}
            forceTablet={effectiveViewMode === "tablet"}
            onBreadcrumbChange={setWkforceSlug}
          />
        </div>
      );
    }

    return (
      <div
        className="w-full h-full overflow-y-auto flex items-center justify-center p-4"
        style={{ backgroundColor: "var(--bg-elevated)" }}
      >
        <SundayBookPreview compact={false} />
      </div>
    );
  };

  return (
    <div className="space-y-3">
      {/* Stage Top Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] flex items-center gap-2">
          <span style={{ color: "var(--accent)" }}>
            {isWebsiteProject
              ? "LIVE INTERACTIVE SLICE — 8-PAGE HOSTED WEBSITE"
              : isWkforceProject
              ? "LIVE INTERACTIVE SLICE — 5-MODULE WKFORCE PLATFORM"
              : "PRIVATE PRE-LAUNCH — LIVE DEMO IN INTERVIEWS"}
          </span>
          {!isStealthProject && (
            <>
              <span className="opacity-35 hidden sm:inline">·</span>
              <span className="hidden sm:inline" style={{ color: "var(--muted)" }}>
                LOCKED BY DEFAULT FOR SMOOTH PAGE SCROLL
              </span>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 sm:flex sm:flex-wrap w-full sm:w-auto items-center gap-2">
          {isStealthProject ? (
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Live%20Walkthrough%20Request%20%E2%80%94%20Stealth%20Mobile%20App`}
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-full text-xs font-mono-tech uppercase tracking-[0.08em] font-medium transition-transform active:scale-95"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--bg)",
              }}
            >
              <span>Request Live Walkthrough</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setIsPopped(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-full text-xs font-mono-tech uppercase tracking-[0.08em] font-medium transition-transform active:scale-95 cursor-pointer"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--bg)",
              }}
            >
              <Maximize2 className="w-3.5 h-3.5 shrink-0" />
              <span>Enter Interactive Preview</span>
            </button>
          )}

          {fullScreenHref && (
            <a
              href={fullScreenHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-full text-xs font-mono-tech uppercase tracking-[0.08em] font-medium border border-hairline-strong transition-colors hover:border-[var(--ink)]"
              style={{
                backgroundColor: "var(--surface)",
                color: "var(--ink)",
              }}
            >
              <span>Open Full Screen</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          )}
        </div>
      </div>

      {/* Default Passive Embedded Frame (Non-Interactive Until Popped) */}
      <div
        className="relative rounded-2xl border border-hairline-strong overflow-hidden shadow-sm"
        style={{ backgroundColor: "var(--bg-elevated)" }}
      >
        {/* Preview Chrome */}
        <div
          className="px-4 py-2.5 border-b border-hairline flex items-center justify-between gap-3"
          style={{ backgroundColor: "var(--surface)" }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--hairline-strong)] shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--hairline-strong)] shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--hairline-strong)] shrink-0" />
            <span
              className="ml-2 inline-flex items-center gap-1.5 font-mono-tech text-[11px] truncate"
              style={{ color: "var(--muted)" }}
            >
              <Globe
                className="w-3 h-3 shrink-0"
                style={{ color: "var(--accent)" }}
              />
              <span className="truncate">
                {isWebsiteProject
                  ? `dcarbon-website.local/${pageSlug}`
                  : isWkforceProject
                  ? `wkforce.local/${wkforceSlug}`
                  : `${project.id}.preview`}
              </span>
            </span>
          </div>

          {/* Desktop / Tablet / Mobile Switcher: Hidden on Portrait Phones; Visible on Desktop, Tablet/iPad, & Landscape Phones */}
          {supportsDesktopMobile && canShowDesktop && (
            <div className="flex items-center gap-1 p-0.5 rounded-full border border-hairline shrink-0">
              <button
                type="button"
                onClick={() => setViewMode("desktop")}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono-tech text-[10px] uppercase cursor-pointer"
                style={{
                  backgroundColor:
                    effectiveViewMode === "desktop"
                      ? "var(--ink)"
                      : "transparent",
                  color:
                    effectiveViewMode === "desktop"
                      ? "var(--bg)"
                      : "var(--muted)",
                }}
              >
                <Monitor className="w-3 h-3" />
                <span>Desktop</span>
              </button>
              {isWkforceProject && (
                <button
                  type="button"
                  onClick={() => setViewMode("tablet")}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono-tech text-[10px] uppercase cursor-pointer"
                  style={{
                    backgroundColor:
                      effectiveViewMode === "tablet"
                        ? "var(--ink)"
                        : "transparent",
                    color:
                      effectiveViewMode === "tablet"
                        ? "var(--bg)"
                        : "var(--muted)",
                  }}
                >
                  <Tablet className="w-3 h-3" />
                  <span>Tablet</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setViewMode("mobile")}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono-tech text-[10px] uppercase cursor-pointer"
                style={{
                  backgroundColor:
                    effectiveViewMode === "mobile"
                      ? "var(--ink)"
                      : "transparent",
                  color:
                    effectiveViewMode === "mobile"
                      ? "var(--bg)"
                      : "var(--muted)",
                }}
              >
                <Smartphone className="w-3 h-3" />
                <span>Mobile 390px</span>
              </button>
            </div>
          )}
        </div>

        {/* Non-Interactive Visual Preview Body (Unobstructed — No Buttons Floating Over Hero/Media!) */}
        <div
          className={`relative flex items-start justify-center overflow-hidden ${
            supportsDesktopMobile && effectiveViewMode === "mobile"
              ? "h-[620px] sm:h-[660px]"
              : "h-[440px] sm:h-[520px]"
          }`}
        >
          {renderPassiveEmbedded()}

          {/* Subtle bottom fade cue indicating more scrollable content inside interactive mode */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/15 to-transparent"
          />
        </div>

        {/* Dedicated Action Dock Below Preview Canvas — Full-width buttons on mobile */}
        <div
          className="px-4 py-4 border-t border-hairline grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-2.5 sm:gap-3"
          style={{ backgroundColor: "var(--surface)" }}
        >
          {isStealthProject ? (
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Live%20Walkthrough%20Request%20%E2%80%94%20Stealth%20Mobile%20App`}
              className="group w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium shadow-md border border-white/15 transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: "#111111",
                color: "#F6F4EE",
              }}
            >
              <span>Request Live App &amp; Figma Walkthrough</span>
              <ExternalLink className="w-4 h-4 shrink-0" style={{ color: "#FF5A36" }} />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setIsPopped(true)}
              className="group w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium shadow-md border border-white/15 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              style={{
                backgroundColor: "#111111",
                color: "#F6F4EE",
              }}
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <MousePointerClick
                  className="w-4 h-4 shrink-0"
                  style={{ color: "#FF5A36" }}
                />
                <span className="truncate">
                  {isWebsiteProject
                    ? "Interact With Live 8-Page Website"
                    : isWkforceProject
                    ? "Interact With Live 5-Module Wkforce Platform"
                    : "Enter Interactive Preview"}
                </span>
              </span>
              <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded-full bg-white/15 shrink-0">
                Pop Out
              </span>
            </button>
          )}

          {fullScreenHref && (
            <a
              href={fullScreenHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium border border-hairline-strong transition-all hover:border-[var(--ink)] hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: "var(--bg)",
                color: "var(--ink)",
              }}
            >
              <span>Open Full Screen</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          )}
        </div>
      </div>

      {/* ============================================================
          POP-OUT FOCUS MODE OVERLAY
          Background Case Study stays fixed in place behind backdrop;
          nothing behind responds until user clicks Exit or presses ESC.
      ============================================================ */}
      <AnimatePresence>
        {isPopped && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[95] bg-black/70 backdrop-blur-md p-0 sm:p-5 flex flex-col items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} interactive preview`}
          >
            {/* Elevated Interactive Window — Full-bleed on real phones/tablets; 768px/390px frame when simulating on desktop */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className={`w-full transition-[max-width] duration-300 ${
                supportsDesktopMobile && effectiveViewMode === "mobile" && isDesktopScreen
                  ? "max-w-[390px]"
                  : isWkforceProject && effectiveViewMode === "tablet" && isDesktopScreen
                  ? "max-w-[768px]"
                  : "max-w-[1380px]"
              } h-[100dvh] sm:h-[92vh] rounded-none sm:rounded-2xl border-0 sm:border sm:border-white/15 shadow-2xl overflow-hidden flex flex-col`}
              style={{ backgroundColor: "var(--bg)" }}
            >
              {/* Popped-Out Control Bar */}
              <div
                className="shrink-0 px-3 sm:px-4 py-2.5 border-b border-hairline flex flex-wrap items-center justify-between gap-2"
                style={{ backgroundColor: "var(--surface)" }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="inline-block w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                  <span className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.06em] font-medium truncate">
                    {isWebsiteProject
                      ? effectiveViewMode === "mobile"
                        ? "MOBILE 390PX"
                        : `LIVE PREVIEW · dcarbon-website.local/${pageSlug}`
                      : isWkforceProject
                      ? effectiveViewMode === "mobile"
                        ? "MOBILE 390PX"
                        : effectiveViewMode === "tablet"
                        ? `TABLET 768PX · wkforce.local/${wkforceSlug}`
                        : `LIVE PREVIEW · wkforce.local/${wkforceSlug}`
                      : `LIVE PREVIEW · ${project.title}`}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  {/* Desktop / Tablet / Mobile Switcher Inside Pop-Out (Hidden on Portrait Phones) */}
                  {supportsDesktopMobile && canShowDesktop && (
                    <div className="flex items-center gap-0.5 p-0.5 rounded-full border border-hairline">
                      <button
                        type="button"
                        onClick={() => setViewMode("desktop")}
                        title="Desktop view"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-full font-mono-tech text-[10px] uppercase cursor-pointer"
                        style={{
                          backgroundColor:
                            effectiveViewMode === "desktop"
                              ? "var(--ink)"
                              : "transparent",
                          color:
                            effectiveViewMode === "desktop"
                              ? "var(--bg)"
                              : "var(--muted)",
                        }}
                      >
                        <Monitor className="w-3 h-3" />
                        {effectiveViewMode === "desktop" && (
                          <span className="hidden sm:inline">Desktop</span>
                        )}
                      </button>
                      {isWkforceProject && (
                        <button
                          type="button"
                          onClick={() => setViewMode("tablet")}
                          title="Tablet 768px view"
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-full font-mono-tech text-[10px] uppercase cursor-pointer"
                          style={{
                            backgroundColor:
                              effectiveViewMode === "tablet"
                                ? "var(--ink)"
                                : "transparent",
                            color:
                              effectiveViewMode === "tablet"
                                ? "var(--bg)"
                                : "var(--muted)",
                          }}
                        >
                          <Tablet className="w-3 h-3" />
                          {(effectiveViewMode === "desktop" ||
                            effectiveViewMode === "tablet") && (
                            <span className="hidden sm:inline">Tablet</span>
                          )}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setViewMode("mobile")}
                        title="Mobile 390px view"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-full font-mono-tech text-[10px] uppercase cursor-pointer"
                        style={{
                          backgroundColor:
                            effectiveViewMode === "mobile"
                              ? "var(--ink)"
                              : "transparent",
                          color:
                            effectiveViewMode === "mobile"
                              ? "var(--bg)"
                              : "var(--muted)",
                        }}
                      >
                        <Smartphone className="w-3 h-3" />
                        {effectiveViewMode === "desktop" && (
                          <span className="hidden sm:inline">390px</span>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Open Full Screen in New Tab */}
                  {fullScreenHref && (
                    <a
                      href={fullScreenHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open full screen in new tab"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-hairline-strong font-mono-tech text-[10px] uppercase tracking-wider hover:border-[var(--ink)] transition-colors"
                      style={{ color: "var(--ink)" }}
                    >
                      {effectiveViewMode !== "mobile" && (
                        <span className="hidden md:inline">Full Screen</span>
                      )}
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  )}

                  {/* Explicit Exit Preview Button */}
                  <button
                    type="button"
                    onClick={() => setIsPopped(false)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-mono-tech text-[10.5px] uppercase tracking-wider font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "#ffffff",
                    }}
                  >
                    <span>Exit</span>
                    {effectiveViewMode !== "mobile" && (
                      <span className="hidden sm:inline opacity-75">(ESC)</span>
                    )}
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Fully Interactive Scrollable Website / Component Body */}
              <div className="flex-1 min-h-0 overflow-hidden">
                {renderInteractivePopout()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
