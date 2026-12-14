"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BUILDER_LOOP } from "@/data/portfolio";

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="process" className="border-b border-hairline">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 py-8 sm:py-10 flex flex-wrap items-end justify-between gap-4 border-b border-hairline">
        <div>
          <div
            className="font-mono-tech text-[11px] tracking-[0.14em] uppercase mb-2"
            style={{ color: "var(--accent)" }}
          >
            [03] HOW I BUILD
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em]">
            One tight loop{" "}
            <span className="font-serif-editorial italic font-normal">
              instead of three slow handoffs.
            </span>
          </h2>
        </div>
        <p className="text-sm max-w-md" style={{ color: "var(--muted)" }}>
          Compressing UX design, frontend craft, and AI-accelerated engineering
          means your team goes from ambiguous idea to polished software faster.
        </p>
      </div>

      <div className="mx-auto max-w-[1380px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
        {BUILDER_LOOP.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.step}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className="relative text-left p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors cursor-pointer"
              style={{
                backgroundColor: isActive
                  ? "var(--surface-subtle)"
                  : "transparent",
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="process-top-bar"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ backgroundColor: "var(--accent)" }}
                />
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.12em] uppercase">
                  <span
                    style={{
                      color: isActive ? "var(--accent)" : "var(--muted)",
                    }}
                  >
                    {item.step} / {item.label}
                  </span>
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {item.detail}
                </p>
              </div>

              <div
                className="pt-4 border-t border-hairline font-mono-tech text-[10.5px] uppercase tracking-[0.08em]"
                style={{ color: "var(--muted)" }}
              >
                {item.deliverable}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
