"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Command, Moon, Search, Sun } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import { useDeviceShortcut } from "@/hooks/useDeviceShortcut";

interface HeaderProps {
  onOpenCommand: () => void;
}

export function Header({ onOpenCommand }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const shortcutPlatform = useDeviceShortcut();

  return (
    <header
      className="sticky top-0 z-50 border-b border-hairline backdrop-blur-md"
      style={{
        backgroundColor:
          theme === "paper"
            ? "rgba(246, 244, 238, 0.86)"
            : "rgba(10, 10, 12, 0.84)",
      }}
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 h-14 flex items-center justify-between gap-4">
        {/* Brand Monogram */}
        <Link
          href="/"
          className="font-semibold tracking-[-0.03em] text-sm sm:text-[15px] uppercase flex items-center gap-2 group"
        >
          <span
            className="inline-block w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: "var(--accent)" }}
          />
          <span>{SITE_CONFIG.monogram}</span>
        </Link>

        {/* Editorial Swiss Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.12em] uppercase"
          style={{ color: "var(--muted)" }}
        >
          <Link
            href="/#works"
            className="px-2 py-1 transition-colors hover:text-[var(--ink)]"
          >
            INDEX
          </Link>
          <span className="opacity-35">/</span>
          <Link
            href="/#lab"
            className="px-2 py-1 transition-colors hover:text-[var(--ink)]"
          >
            LAB
          </Link>
          <span className="opacity-35">/</span>
          <Link
            href="/#process"
            className="px-2 py-1 transition-colors hover:text-[var(--ink)]"
          >
            PROCESS
          </Link>
          <span className="opacity-35">/</span>
          <Link
            href="/#contact"
            className="px-2 py-1 transition-colors hover:text-[var(--ink)]"
          >
            INFO
          </Link>
          <span className="opacity-35">/</span>
          <a
            href={SITE_CONFIG.socials.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2 py-1 transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--ink)" }}
          >
            <span>RESUME</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </nav>

        {/* Right Utility Controls: Mobile Resume + Theme Switch + OS-aware Quick Menu + Availability */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Resume Link (visible when desktop nav is collapsed) */}
          <a
            href={SITE_CONFIG.socials.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="md:hidden inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-hairline text-[10.5px] font-mono-tech tracking-[0.06em] uppercase transition-colors hover:border-hairline-strong"
            style={{
              backgroundColor: "var(--surface-subtle)",
              color: "var(--ink)",
            }}
          >
            <span>CV</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          {/* Paper / Obsidian tactile switch */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "paper" ? "Obsidian dark" : "Paper light"} mode`}
            className="relative flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-hairline text-[11px] font-mono-tech tracking-[0.06em] uppercase transition-colors hover:border-hairline-strong cursor-pointer"
            style={{ backgroundColor: "var(--surface-subtle)" }}
          >
            {theme === "paper" ? (
              <>
                <Sun className="w-3 h-3" style={{ color: "var(--accent)" }} />
                <span className="hidden sm:inline">PAPER</span>
              </>
            ) : (
              <>
                <Moon className="w-3 h-3" style={{ color: "var(--accent)" }} />
                <span className="hidden sm:inline">OBSIDIAN</span>
              </>
            )}
          </button>

          {/* OS & Device-Aware Quick Menu / Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick search and command menu"
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-hairline text-[11px] font-mono-tech tracking-[0.06em] transition-colors hover:border-hairline-strong cursor-pointer"
            style={{
              backgroundColor: "var(--surface-subtle)",
              color: "var(--ink-secondary)",
            }}
          >
            {shortcutPlatform === "mac" ? (
              <>
                <Command className="w-3 h-3" />
                <span>K</span>
              </>
            ) : shortcutPlatform === "desktop" ? (
              <span>CTRL K</span>
            ) : (
              <Search className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Live Availability Indicator */}
          <Link
            href="/#contact"
            className="hidden lg:flex items-center gap-2 pl-2 font-mono-tech text-[11px] tracking-[0.1em] uppercase transition-opacity hover:opacity-80"
          >
            <span className="relative flex h-2 w-2">
              <motion.span
                animate={{ scale: [1, 2.2, 1], opacity: [0.75, 0, 0.75] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inline-flex h-full w-full rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: "var(--accent)" }}
              />
            </span>
            <span>{SITE_CONFIG.availability}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
