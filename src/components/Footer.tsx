"use client";

import React from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { BrandMark } from "./BrandMark";
import { Magnetic } from "./Magnetic";
import { useDeviceShortcut } from "@/hooks/useDeviceShortcut";

interface FooterProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onOpenCommand: () => void;
}

export function Footer({
  onCopyEmail,
  emailCopied,
  onOpenCommand,
}: FooterProps) {
  const shortcutPlatform = useDeviceShortcut();

  const commandHint =
    shortcutPlatform === "mac"
      ? "PRESS ⌘K FOR COMMAND PALETTE"
      : shortcutPlatform === "desktop"
      ? "PRESS CTRL+K FOR COMMAND PALETTE"
      : "OPEN QUICK MENU";
  return (
    <footer id="contact" className="relative">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            <div
              className="font-mono-tech text-[11px] tracking-[0.14em] uppercase"
              style={{ color: "var(--accent)" }}
            >
              [04] OPEN FOR OPPORTUNITIES
            </div>
            <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.035em] leading-[1.02]">
              Need a builder who{" "}
              <span className="font-serif-editorial italic font-normal">
                designs &amp; ships?
              </span>
            </h2>
            <p
              className="text-base sm:text-lg max-w-xl leading-relaxed"
              style={{ color: "var(--ink-secondary)" }}
            >
              Available immediately for{" "}
              <strong className="font-medium text-[var(--ink)]">
                Design Engineer
              </strong>
              ,{" "}
              <strong className="font-medium text-[var(--ink)]">
                AI Product Engineer
              </strong>
              , and{" "}
              <strong className="font-medium text-[var(--ink)]">
                Product Designer (who codes)
              </strong>{" "}
              roles—full-time or founding team.
            </p>

            <div className="flex flex-col min-[430px]:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 pt-2">
              <Magnetic className="block w-full min-[430px]:flex-1 sm:flex-none sm:inline-block sm:w-auto">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full text-sm font-medium transition-transform active:scale-[0.97] whitespace-nowrap"
                  style={{
                    backgroundColor: "var(--ink)",
                    color: "var(--bg)",
                  }}
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </Magnetic>

              <Magnetic className="block w-full min-[430px]:w-auto min-[430px]:shrink-0 sm:inline-block sm:w-auto">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-hairline-strong text-sm font-medium transition-colors hover:border-[var(--ink)] cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: "var(--surface-subtle)" }}
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" style={{ color: "var(--green)" }} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 opacity-75 shrink-0" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Right Socials Index */}
          <div className="lg:col-span-4 space-y-3">
            <div
              className="font-mono-tech text-[10.5px] tracking-[0.14em] uppercase pb-2 border-b border-hairline"
              style={{ color: "var(--muted)" }}
            >
              LINKS &amp; PROFILES
            </div>
            {[
              { label: "Resume (PDF)", href: SITE_CONFIG.socials.resume },
              { label: "GitHub", href: SITE_CONFIG.socials.github },
              { label: "LinkedIn", href: SITE_CONFIG.socials.linkedin },
              { label: "X / Twitter", href: SITE_CONFIG.socials.x },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-2 border-b border-hairline text-sm group hover:text-[var(--accent)] transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Swiss Colophon Bottom Bar */}
      <div className="border-t border-hairline">
        <div
          className="mx-auto max-w-[1380px] px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[10.5px] uppercase tracking-[0.1em]"
          style={{ color: "var(--muted)" }}
        >
          <span className="inline-flex items-center gap-2">
            <BrandMark className="h-[13px] w-auto shrink-0" />
            <span>© 2026 {SITE_CONFIG.monogram} · AI PRODUCT &amp; DESIGN ENGINEER</span>
          </span>
          <button
            type="button"
            onClick={onOpenCommand}
            className="hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {commandHint}
          </button>
        </div>
      </div>
    </footer>
  );
}
