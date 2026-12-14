"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { SundayBookPreview } from "./previews/SundayBookPreview";
import { WKForcePreview } from "./previews/WKForcePreview";
import { RecWebsitePreview } from "./previews/RecWebsitePreview";

const EASE_SWISS = [0.22, 1, 0.36, 1] as const;

export function renderProjectPreview(id: ProjectItem["id"], compact = true) {
  switch (id) {
    case "wkforce":
      return <WKForcePreview compact={compact} />;
    case "rec-website":
      return <RecWebsitePreview />;
    case "stealth-mobile-app":
      return <SundayBookPreview compact={compact} />;
  }
}

export function SelectedWorks() {
  return (
    <section id="works" className="border-b border-hairline">
      {/* Section Header */}
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 py-8 sm:py-10 flex flex-wrap items-end justify-between gap-4 border-b border-hairline">
        <div>
          <div
            className="font-mono-tech text-[11px] tracking-[0.14em] uppercase mb-2"
            style={{ color: "var(--accent)" }}
          >
            [01] SELECTED WORKS
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em]">
            Living Case Studies{" "}
            <span className="font-serif-editorial italic font-normal">
              — not flat screenshots.
            </span>
          </h2>
        </div>
        <p className="text-sm max-w-md" style={{ color: "var(--muted)" }}>
          Open any Case Study page to inspect UX trade-offs, full Figma screens,
          and launch the pop-out interactive preview.
        </p>
      </div>

      {/* Iconic Option B 3-Column Hairline Grid */}
      <div className="mx-auto max-w-[1380px] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[var(--hairline)]">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_SWISS }}
            className="group flex flex-col justify-between p-5 sm:p-7 transition-colors hover:bg-[var(--surface-subtle)]"
          >
            <div>
              {/* Index Header Row */}
              <div className="flex items-center justify-between gap-2 mb-4 font-mono-tech text-[11px] tracking-[0.12em] uppercase">
                <div className="flex items-center gap-2">
                  <span style={{ color: "var(--muted)" }}>{project.index} /</span>
                  <span className="font-medium">{project.title}</span>
                </div>
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full border border-hairline"
                  style={{ color: "var(--muted)" }}
                >
                  {project.year}
                </span>
              </div>

              {/* Archival Mat Frame */}
              <div
                className="relative rounded-xl border border-hairline overflow-hidden min-h-[340px] flex items-center justify-center transition-all duration-500 group-hover:border-hairline-strong"
                style={{ backgroundColor: "var(--bg-elevated)" }}
              >
                {renderProjectPreview(project.id, true)}
                <Link
                  href={`/work/${project.id}`}
                  aria-label={`Open ${project.title} case study`}
                  className="absolute inset-0 z-10"
                />
              </div>

              {/* Outcome-First Editorial Copy */}
              <div className="mt-5 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="font-mono-tech text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor:
                        project.statusTone === "live"
                          ? "var(--accent-soft)"
                          : "var(--surface-subtle)",
                      color:
                        project.statusTone === "live"
                          ? "var(--accent)"
                          : "var(--ink-secondary)",
                    }}
                  >
                    {project.status}
                  </span>
                </div>

                <Link href={`/work/${project.id}`} className="block">
                  <h3 className="text-lg font-semibold tracking-[-0.02em] leading-snug pt-0.5 group-hover:text-[var(--accent)] transition-colors">
                    {project.subtitle}
                  </h3>
                </Link>

                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {project.impactHeadline}
                </p>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between gap-3">
              <span
                className="font-mono-tech text-[10px] tracking-[0.08em] uppercase truncate"
                style={{ color: "var(--muted)" }}
              >
                {project.category}
              </span>
              <Link
                href={`/work/${project.id}`}
                className="shrink-0 inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-[0.08em] font-medium transition-colors hover:text-[var(--accent)]"
              >
                <span>Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
