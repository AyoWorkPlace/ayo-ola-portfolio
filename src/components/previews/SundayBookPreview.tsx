"use client";

import React from "react";
import { Layers, Lock, Smartphone, Sparkles } from "lucide-react";

/**
 * Zero-IP-leak archival mobile preview for Ayo's 95%-built pre-launch consumer app.
 * Communicates 0→1 craft and interview walkthrough readiness without exposing private concept details.
 */
export function SundayBookPreview({ compact = true }: { compact?: boolean }) {
  return (
    <div
      className={`w-full flex flex-col items-center justify-center ${
        compact ? "py-5 px-4" : "py-10 px-6"
      }`}
    >
      <div
        className={`relative w-full ${
          compact ? "max-w-[248px]" : "max-w-[320px]"
        } rounded-[28px] border-[4px] border-[#1c1c21] bg-[#0e0f12] text-[#f6f4ee] shadow-xl overflow-hidden select-none`}
      >
        {/* Status Bar */}
        <div className="flex items-center justify-between px-4 pt-2.5 pb-1.5 text-[9px] font-mono-tech text-white/60">
          <span>9:41</span>
          <span className="w-14 h-3 rounded-full bg-black border border-white/10" />
          <span>5G</span>
        </div>

        {/* Header */}
        <div className="px-4 pb-2.5 flex items-center justify-between gap-2 border-b border-white/10">
          <span className="font-mono-tech text-[9px] tracking-[0.14em] uppercase text-white/60">
            PRE-LAUNCH · 0→1
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[8.5px] font-mono-tech uppercase tracking-wider bg-[#e64823]/20 text-[#ff7c5c] border border-[#e64823]/30">
            <Lock className="w-2.5 h-2.5" />
            <span>Stealth</span>
          </span>
        </div>

        {/* Abstract Architectural Visual Stage */}
        <div className="p-4 space-y-3.5">
          <div
            className="relative rounded-2xl p-4 overflow-hidden border border-white/10"
            style={{
              background:
                "linear-gradient(145deg, rgba(230,72,35,0.22) 0%, rgba(28,31,42,0.95) 55%, rgba(14,15,18,1) 100%)",
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 border border-white/15">
                <Smartphone className="w-4 h-4 text-[#ff8668]" />
              </span>
              <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-white/65">
                95% BUILT
              </span>
            </div>

            <div className="text-[14px] font-semibold tracking-[-0.02em] leading-snug text-white">
              Independent Consumer Mobile App
            </div>
            <p className="text-[11px] leading-relaxed text-white/65 mt-1.5">
              Full interactive app, Figma system &amp; AI media workflow—demoed
              live during interviews.
            </p>
          </div>

          {/* Capability Signals */}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-1">
              <Layers className="w-3.5 h-3.5 text-[#ff8668]" />
              <div className="text-[10.5px] font-semibold text-white">
                Design System
              </div>
              <div className="text-[9.5px] text-white/55">
                Adaptive mobile UI
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-1">
              <Sparkles className="w-3.5 h-3.5 text-[#ff8668]" />
              <div className="text-[10.5px] font-semibold text-white">
                AI Pipeline
              </div>
              <div className="text-[9.5px] text-white/55">
                Serialized media UX
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5 pt-0.5">
            <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-wider text-white/55">
              <span>Release Readiness</span>
              <span className="text-white/85 font-semibold">95%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: "95%",
                  background:
                    "linear-gradient(90deg, #e64823 0%, #ff8668 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
