"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Cpu,
  Image as ImageIcon,
  Info,
  Layers,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, ProjectItem, SITE_CONFIG } from "@/data/portfolio";
import { SwissAtmosphere } from "./SwissAtmosphere";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CommandPalette } from "./CommandPalette";
import { InteractivePreviewStage } from "./InteractivePreviewStage";

interface CaseStudyPageViewProps {
  project: ProjectItem;
}

type LensKey = "all" | "ux" | "engineering" | "aiAndVelocity";

export function CaseStudyPageView({ project }: CaseStudyPageViewProps) {
  const router = useRouter();
  const [commandOpen, setCommandOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [activeLens, setActiveLens] = useState<LensKey>("all");
  const [lightbox, setLightbox] = useState<{
    src: string;
    label: string;
    caption: string;
  } | null>(null);

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(SITE_CONFIG.email).catch(() => {});
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2200);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
      } else if (e.key === "Escape" && lightbox) {
        setLightbox(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const lensOrder: {
    key: Exclude<LensKey, "all">;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { key: "ux", label: "UX & Judgment", icon: <Layers className="w-4 h-4" /> },
    {
      key: "engineering",
      label: "Engineering Craft",
      icon: <Cpu className="w-4 h-4" />,
    },
    {
      key: "aiAndVelocity",
      label: "AI & Velocity",
      icon: <Sparkles className="w-4 h-4" />,
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col">
      <SwissAtmosphere />
      <Header onOpenCommand={() => setCommandOpen(true)} />

      <main className="flex-1">
        {/* Top Breadcrumb Bar */}
        <div className="border-b border-hairline">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-8 h-12 flex items-center justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-[0.12em]">
            <Link
              href="/#works"
              className="inline-flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Selected Works</span>
            </Link>
            <span style={{ color: "var(--muted)" }}>
              CASE STUDY {project.index} / 0{PROJECTS.length}
            </span>
          </div>
        </div>

        {/* Executive Case Study Header */}
        <section className="border-b border-hairline hero-atmosphere">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-8 py-12 sm:py-16 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.1em]">
              <span
                className="px-2.5 py-1 rounded-full"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                {project.role}
              </span>
              <span
                className="px-2.5 py-1 rounded-full border border-hairline"
                style={{ color: "var(--muted)" }}
              >
                {project.status}
              </span>
              <span style={{ color: "var(--muted)" }}>· {project.year}</span>
            </div>

            <div className="space-y-4 max-w-4xl">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] leading-[1.06]">
                <span className="font-serif-editorial italic font-normal mr-3">
                  {project.index} /
                </span>
                {project.title}
              </h1>
              <p className="text-lg sm:text-2xl font-medium tracking-[-0.02em]">
                {project.subtitle}
              </p>
              <p
                className="text-base sm:text-lg leading-relaxed max-w-3xl"
                style={{ color: "var(--ink-secondary)" }}
              >
                {project.summary}
              </p>
            </div>

            {/* Honest Scope Note */}
            {project.scopeNote && (
              <div
                className="flex items-start gap-3 p-4 sm:p-5 rounded-xl border border-hairline max-w-3xl text-sm"
                style={{ backgroundColor: "var(--bg-elevated)" }}
              >
                <Info
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: "var(--accent)" }}
                />
                <p style={{ color: "var(--ink-secondary)" }}>
                  {project.scopeNote}
                </p>
              </div>
            )}

            {/* Metrics Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border border-hairline rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)] max-w-3xl">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-4"
                  style={{ backgroundColor: "var(--surface)" }}
                >
                  <div
                    className="font-mono-tech text-[10px] uppercase tracking-[0.12em]"
                    style={{ color: "var(--muted)" }}
                  >
                    {m.label}
                  </div>
                  <div className="text-base font-semibold mt-1">{m.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Hosted Interactive Preview Stage (Non-Interactive Default -> Pop Out Focus Mode) */}
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-8 py-10 sm:py-14 space-y-6">
            {/* Standardized Interactive Walkthrough Guide — Visitors Know Exactly What Is Interactive */}
            {project.interactiveGuide && (
              <div
                className="rounded-2xl border border-hairline p-5 sm:p-6 space-y-4"
                style={{ backgroundColor: "var(--surface)" }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 max-w-3xl">
                    <div
                      className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em]"
                      style={{ color: "var(--accent)" }}
                    >
                      INTERACTIVE PROTOTYPE GUIDE
                    </div>
                    <h2 className="text-lg sm:text-xl font-semibold tracking-[-0.02em]">
                      {project.interactiveGuide.heading}
                    </h2>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {project.interactiveGuide.summary}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {project.interactiveGuide.included.map((flow) => (
                    <div
                      key={flow}
                      className="flex items-start gap-2.5 p-3 rounded-xl border border-hairline text-xs sm:text-[13px] leading-relaxed"
                      style={{ backgroundColor: "var(--bg-elevated)" }}
                    >
                      <CheckCircle2
                        className="w-4 h-4 mt-0.5 shrink-0"
                        style={{ color: "var(--green)" }}
                      />
                      <span style={{ color: "var(--ink)" }}>{flow}</span>
                    </div>
                  ))}
                </div>

                {project.interactiveGuide.excludedNote && (
                  <div
                    className="flex items-start gap-2.5 pt-3 border-t border-hairline text-xs sm:text-[13px] leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    <Info
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: "var(--accent)" }}
                    />
                    <span>{project.interactiveGuide.excludedNote}</span>
                  </div>
                )}
              </div>
            )}

            <InteractivePreviewStage project={project} />
          </div>
        </section>

        {/* Triple-Lens Deep Dive */}
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-8 py-12 sm:py-16 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div
                  className="font-mono-tech text-[11px] uppercase tracking-[0.14em] mb-2"
                  style={{ color: "var(--accent)" }}
                >
                  TRIPLE-LENS CASE STUDY
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em]">
                  Decisions, Craft &amp;{" "}
                  <span className="font-serif-editorial italic font-normal">
                    Shipping Velocity.
                  </span>
                </h2>
              </div>

              <div
                className="grid grid-cols-4 sm:flex w-full sm:w-auto items-center gap-1 p-1 rounded-lg border border-hairline"
                style={{ backgroundColor: "var(--bg-elevated)" }}
              >
                {(
                  [
                    { key: "all", label: "All Lenses" },
                    { key: "ux", label: "UX" },
                    { key: "engineering", label: "Code" },
                    { key: "aiAndVelocity", label: "AI" },
                  ] as const
                ).map((tab) => {
                  const active = activeLens === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveLens(tab.key)}
                      className="relative px-2 sm:px-3 py-2 sm:py-1.5 rounded-md font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-wider text-center cursor-pointer whitespace-nowrap"
                      style={{ color: active ? "var(--bg)" : "var(--muted)" }}
                    >
                      {active && (
                        <motion.span
                          layoutId="case-page-lens"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-md"
                          style={{ backgroundColor: "var(--ink)" }}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {lensOrder
                .filter((l) => activeLens === "all" || activeLens === l.key)
                .map((l) => {
                  const data = project.lenses[l.key];
                  return (
                    <div
                      key={l.key}
                      className={`p-6 rounded-xl border border-hairline space-y-4 ${
                        activeLens !== "all" ? "lg:col-span-3" : ""
                      }`}
                      style={{ backgroundColor: "var(--surface)" }}
                    >
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-hairline">
                        <div className="flex items-center gap-2 font-semibold text-sm">
                          <span style={{ color: "var(--accent)" }}>
                            {l.icon}
                          </span>
                          <span>{data.title}</span>
                        </div>
                        <span
                          className="font-mono-tech text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 rounded border border-hairline"
                          style={{ color: "var(--muted)" }}
                        >
                          {data.tag}
                        </span>
                      </div>
                      <ul className="space-y-3">
                        {data.points.map((pt, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm leading-relaxed"
                            style={{ color: "var(--ink-secondary)" }}
                          >
                            <CheckCircle2
                              className="w-4 h-4 mt-0.5 shrink-0"
                              style={{ color: "var(--accent)" }}
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
            </div>
          </div>
        </section>

        {/* Visual Artifacts / System Architecture Deliverables */}
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-8 py-12 sm:py-16 space-y-6">
            {(() => {
              const hasGalleryImages = project.figmaGallery.some((f) => Boolean(f.src));
              return (
                <>
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <div
                        className="font-mono-tech text-[11px] uppercase tracking-[0.14em] mb-1.5"
                        style={{ color: "var(--accent)" }}
                      >
                        {hasGalleryImages
                          ? "VISUAL ARTIFACTS"
                          : "ARCHITECTURE & DELIVERABLES"}
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em]">
                        {hasGalleryImages
                          ? "Figma Design Screens"
                          : "Owned System Modules"}
                      </h2>
                    </div>
                    <span
                      className="font-mono-tech text-[11px] uppercase tracking-[0.1em]"
                      style={{ color: "var(--muted)" }}
                    >
                      {hasGalleryImages
                        ? "CLICK ANY SCREEN TO INSPECT FULL-SIZE"
                        : "VERIFIED PRODUCTION ARCHITECTURE"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {project.figmaGallery.map((frame, i) => (
                      <div
                        key={frame.label}
                        className="group rounded-xl border border-hairline overflow-hidden flex flex-col transition-colors hover:border-hairline-strong"
                        style={{
                          backgroundColor: hasGalleryImages
                            ? "var(--bg-elevated)"
                            : "var(--surface)",
                        }}
                      >
                        {frame.src ? (
                          <button
                            type="button"
                            onClick={() =>
                              setLightbox({
                                src: frame.src!,
                                label: frame.label,
                                caption: frame.caption,
                              })
                            }
                            className="relative w-full aspect-[16/10] overflow-hidden border-b border-hairline cursor-zoom-in bg-white"
                            aria-label={`Zoom ${frame.label}`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={frame.src}
                              alt={frame.label}
                              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 text-white font-mono-tech text-[10px] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                              <Maximize2 className="w-3 h-3" />
                              <span>Inspect Full Size</span>
                            </span>
                          </button>
                        ) : (
                          <div className="px-5 pt-5 flex items-center justify-between gap-2">
                            <span
                              className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full border border-hairline"
                              style={{
                                backgroundColor: "var(--bg-elevated)",
                                color: "var(--accent)",
                              }}
                            >
                              {frame.tag ?? `DELIVERABLE 0${i + 1}`}
                            </span>
                            <ImageIcon
                              className="w-4 h-4 opacity-40"
                              style={{ color: "var(--muted)" }}
                            />
                          </div>
                        )}
                        <div className="p-5 space-y-1.5">
                          <div className="text-base font-semibold tracking-[-0.015em]">
                            {frame.label}
                          </div>
                          <p
                            className="text-sm leading-relaxed"
                            style={{ color: "var(--ink-secondary)" }}
                          >
                            {frame.caption}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}

            {/* Stack Tags */}
            <div className="pt-4 flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-tech text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border border-hairline"
                  style={{
                    color: "var(--ink-secondary)",
                    backgroundColor: "var(--surface-subtle)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Next / Previous Case Study Switcher */}
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-[1220px] grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
            <Link
              href={`/work/${prevProject.id}`}
              className="p-6 sm:p-8 flex flex-col gap-1.5 hover:bg-[var(--surface-subtle)] transition-colors"
            >
              <span
                className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] inline-flex items-center gap-1.5"
                style={{ color: "var(--muted)" }}
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Previous Case Study</span>
              </span>
              <span className="text-lg font-semibold">
                {prevProject.index} / {prevProject.title}
              </span>
            </Link>
            <Link
              href={`/work/${nextProject.id}`}
              className="p-6 sm:p-8 flex flex-col sm:items-end gap-1.5 hover:bg-[var(--surface-subtle)] transition-colors"
            >
              <span
                className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] inline-flex items-center gap-1.5"
                style={{ color: "var(--muted)" }}
              >
                <span>Next Case Study</span>
                <ArrowRight className="w-3 h-3" />
              </span>
              <span className="text-lg font-semibold">
                {nextProject.index} / {nextProject.title}
              </span>
            </Link>
          </div>
        </section>
      </main>

      <Footer
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(p) => router.push(`/work/${p.id}`)}
        onCopyEmail={handleCopyEmail}
        onJumpToRoleFit={() => router.push("/#role-fit")}
      />

      {/* Fullscreen Lightbox for Figma Exports */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md p-4 sm:p-8 flex flex-col items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-2xl overflow-hidden border border-white/15 bg-[#0e0e11] shadow-2xl"
            >
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-4 text-white">
                <div>
                  <div className="text-sm font-semibold">{lightbox.label}</div>
                  <div className="text-xs text-white/65">
                    {lightbox.caption}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-white/20 text-xs font-mono-tech uppercase hover:bg-white/10 cursor-pointer"
                >
                  <span>Close (ESC)</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="max-h-[78vh] overflow-y-auto bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={lightbox.src}
                  alt={lightbox.label}
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Crisp Editorial Toast */}
      <AnimatePresence>
        {emailCopied && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="fixed bottom-5 right-5 z-[95] flex items-center gap-2 px-4 py-2.5 rounded-full border border-hairline-strong shadow-lg text-xs font-mono-tech uppercase tracking-wider"
            style={{
              backgroundColor: "var(--ink)",
              color: "var(--bg)",
            }}
          >
            <Check className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
            <span>Copied {SITE_CONFIG.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
