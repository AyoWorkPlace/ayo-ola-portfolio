"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Check, Copy, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { Magnetic } from "./Magnetic";

interface HeroProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onOpenRoleFit: () => void;
}

const EASE_SWISS = [0.22, 1, 0.36, 1] as const;

export function Hero({ onCopyEmail, emailCopied, onOpenRoleFit }: HeroProps) {
  const [coords, setCoords] = useState({ x: 420, y: 180 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const padCoord = (n: number) => String(n).padStart(4, "0");

  return (
    <section
      id="top"
      className="relative border-b border-hairline hero-atmosphere overflow-hidden"
    >
      {/* Subtle animated architectural grid guides matching Option B */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1380px] hidden lg:grid grid-cols-3"
        aria-hidden="true"
      >
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, ease: EASE_SWISS }}
          style={{ transformOrigin: "top" }}
          className="border-r border-hairline h-full"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, delay: 0.08, ease: EASE_SWISS }}
          style={{ transformOrigin: "top" }}
          className="border-r border-hairline h-full"
        />
        <div className="h-full" />
      </div>

      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-10 sm:pb-14">
        {/* Top Swiss Drafting Metadata Row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_SWISS }}
          className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-12 font-mono-tech text-[11px] tracking-[0.12em] uppercase"
          style={{ color: "var(--muted)" }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block w-1.5 h-1.5 rounded-full lg:hidden"
              style={{ backgroundColor: "var(--accent)" }}
            />
            <span>{SITE_CONFIG.location}</span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span>
              X:{padCoord(coords.x)} · Y:{padCoord(coords.y)}
            </span>
            <span className="opacity-35">/</span>
            <span>EDITION 2026</span>
          </div>
        </motion.div>

        {/* Museum-Grade Editorial Headline */}
        <div className="max-w-5xl">
          <div className="overflow-hidden pb-1">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.85, ease: EASE_SWISS }}
              className="font-serif-editorial italic font-normal text-[clamp(3.3rem,9.2vw,7.4rem)] leading-[0.94] tracking-[-0.025em]"
            >
              AI Product &amp;
            </motion.h1>
          </div>
          <div className="overflow-hidden pb-2">
            <motion.div
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.85, delay: 0.1, ease: EASE_SWISS }}
              className="flex items-start gap-2 sm:gap-4"
            >
              <span className="font-semibold text-[clamp(2.9rem,8.4vw,6.8rem)] leading-[0.96] tracking-[-0.045em]">
                Design Engineer
              </span>
              <span
                className="font-mono-tech text-xs sm:text-sm font-medium mt-2 sm:mt-4"
                style={{ color: "var(--accent)" }}
              >
                [01]
              </span>
            </motion.div>
          </div>
        </div>

        {/* Subcopy + Magnetic Actions Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: EASE_SWISS }}
          className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
        >
          <div className="lg:col-span-6 space-y-5">
            <p
              className="text-base sm:text-[19px] leading-[1.55] max-w-xl"
              style={{ color: "var(--ink-secondary)" }}
            >
              {SITE_CONFIG.tagline}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 pt-1">
              <Magnetic className="block w-full sm:inline-block sm:w-auto">
                <a
                  href="#works"
                  className="group w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full text-sm font-medium transition-transform active:scale-[0.97]"
                  style={{
                    backgroundColor: "var(--ink)",
                    color: "var(--bg)",
                  }}
                >
                  <span>Explore Selected Works</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>

              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:contents gap-2.5">
                <Magnetic className="block w-full sm:inline-block sm:w-auto">
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-full border border-hairline-strong text-sm font-medium transition-colors hover:border-[var(--ink)] active:scale-[0.97] cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: "var(--surface-subtle)" }}
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" style={{ color: "var(--green)" }} />
                        <span>Copied Email</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 opacity-75 shrink-0" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </Magnetic>

                <Magnetic className="block w-full sm:inline-block sm:w-auto">
                  <button
                    type="button"
                    onClick={onOpenRoleFit}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-full border border-hairline text-sm font-medium transition-colors hover:border-[var(--accent)] active:scale-[0.97] cursor-pointer whitespace-nowrap"
                    style={{ color: "var(--accent)", backgroundColor: "var(--accent-soft)" }}
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>Check Role Fit</span>
                  </button>
                </Magnetic>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-left lg:text-right space-y-1.5">
              <div style={{ color: "var(--muted)" }}>SELECTED WORKS / 2026</div>
              <div className="flex flex-wrap lg:justify-end gap-x-3 gap-y-1">
                <span>01 WKFORCE</span>
                <span className="opacity-30">·</span>
                <span>02 DCARBON WEBSITE</span>
                <span className="opacity-30">·</span>
                <span>03 STEALTH MOBILE APP</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 5-Second Recruiter Signal Strip */}
      <div className="relative border-t border-hairline">
        <div className="mx-auto max-w-[1380px] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)]">
          {SITE_CONFIG.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36 + idx * 0.06, ease: EASE_SWISS }}
              className="px-4 sm:px-8 py-4 flex items-center justify-between gap-4"
            >
              <span
                className="font-mono-tech text-[10px] tracking-[0.14em] uppercase"
                style={{ color: "var(--muted)" }}
              >
                {stat.label}
              </span>
              <span className="text-xs sm:text-[13px] font-medium text-right">
                {stat.value}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
