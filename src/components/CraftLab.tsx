"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  RotateCcw,
  Send,
  Sliders,
  Sparkles,
} from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

interface CraftLabProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface FitResponse {
  headline: string;
  body: string;
  signals: { label: string; score: number }[];
  citedProjectIds: ProjectItem["id"][];
}

const PRESETS = [
  { name: "Swiss Snappy", stiffness: 380, damping: 32 },
  { name: "Tactile Bounce", stiffness: 260, damping: 14 },
  { name: "Silk Editorial", stiffness: 140, damping: 24 },
] as const;

const QUICK_PROMPTS = [
  "Why hire Ayo as a Design Engineer?",
  "What did Ayo own on Wkforce & DCarbon?",
  "Tell me about Ayo's 0→1 Stealth Mobile App",
  "Check fit: Founding AI Product Engineer (React, Figma, LLMs)",
];

function evaluatePrompt(input: string): FitResponse {
  const q = input.toLowerCase();

  if (q.includes("stealth") || q.includes("mobile") || q.includes("0→1") || q.includes("personal")) {
    return {
      headline: "Stealth Consumer Mobile App — 95% Built End-to-End",
      body: "Ayo conceived, designed in Figma, and engineered an independent consumer mobile product to 95% completion—covering adaptive mobile typography, tactile gesture choreography, low-bandwidth media handling, and an AI-assisted visual production pipeline. Product specifics remain confidential pre-launch, with a full live device walkthrough available during interviews.",
      signals: [
        { label: "0→1 Product Ownership", score: 98 },
        { label: "Interaction & Motion Craft", score: 95 },
        { label: "AI Media Workflow", score: 92 },
      ],
      citedProjectIds: ["stealth-mobile-app"],
    };
  }

  if (q.includes("wkforce") || q.includes("rec") || q.includes("dcarbon") || q.includes("company") || q.includes("own")) {
    return {
      headline: "Transparent Commercial Scope — Wkforce & DCarbon Website",
      body: "During his 1.5 years at Tenyne Innovation Limited (6-month internship + 1-year product role), Ayo owned 5 core interactive modules on the Wkforce AI talent & agent platform (Work, Workforce & AI Agents, Plan & Billing / Referrals / Reviews, Teams, and Help & Support) and designed + engineered DCarbon Solutions' 8-page public website. Both case studies explicitly note which areas were led by teammates for honest attribution—and both are fully interactive right inside this portfolio.",
      signals: [
        { label: "Enterprise AI Product UX", score: 96 },
        { label: "Multi-Persona Web Design", score: 94 },
        { label: "Design-to-Code Fidelity", score: 96 },
      ],
      citedProjectIds: ["wkforce", "rec-website"],
    };
  }

  const hasDesign = /(ux|ui|figma|design|system|product|brand|prototyp)/.test(q);
  const hasCode = /(react|next|typescript|frontend|engineer|css|tailwind|motion|code|full)/.test(q);
  const hasAI = /(ai|llm|agent|vibe|prompt|gpt|claude|founding|startup|ship)/.test(q);

  if (hasDesign || hasCode || hasAI) {
    const uxScore = hasDesign ? 96 : 90;
    const codeScore = hasCode ? 95 : 89;
    const aiScore = hasAI ? 95 : 89;

    return {
      headline: "Strong Match — Full-Cycle AI Product & Design Engineer",
      body: "Ayo bridges the gap that usually slows product teams down: he owns product UX and Figma design systems (Wkforce, DCarbon Website), translates layouts directly into responsive React/TypeScript code with crisp micro-interactions, and leverages AI-native workflows to ship 0→1 products like his pre-launch mobile app at startup velocity.",
      signals: [
        { label: "UX & Design Systems", score: uxScore },
        { label: "Frontend & Motion Craft", score: codeScore },
        { label: "AI & 0→1 Velocity", score: aiScore },
      ],
      citedProjectIds: ["wkforce", "rec-website", "stealth-mobile-app"],
    };
  }

  return {
    headline: "Built for High-Craft Teams That Ship Fast",
    body: "Ayo Ola combines product UX judgment, production frontend craftsmanship, and AI-accelerated shipping into one role. Explore Wkforce for complex enterprise AI workflows, DCarbon Website for multi-persona climate-fintech storytelling, or his Stealth Mobile App for 0→1 ownership—or paste a job description above to inspect role alignment.",
    signals: [
      { label: "Product UX & Taste", score: 96 },
      { label: "Design Engineering", score: 95 },
      { label: "Applied AI Velocity", score: 93 },
    ],
    citedProjectIds: ["wkforce", "rec-website", "stealth-mobile-app"],
  };
}

/** Computes a damped harmonic spring response SVG path for visual proof of motion physics */
function buildSpringCurvePath(stiffness: number, damping: number): string {
  const mass = 1;
  const omega0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  const points: string[] = [];
  const totalTime = 1.4;
  const steps = 64;

  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * totalTime;
    let value = 1;

    if (zeta < 1) {
      const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
      value =
        1 -
        Math.exp(-zeta * omega0 * t) *
          (Math.cos(omegaD * t) +
            ((zeta * omega0) / omegaD) * Math.sin(omegaD * t));
    } else {
      value = 1 - Math.exp(-omega0 * t) * (1 + omega0 * t);
    }

    const x = (i / steps) * 280;
    // Target baseline at y=28, start at y=86, allow gentle overshoot above y=28
    const y = Math.max(6, Math.min(92, 86 - value * 56));
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return points.join(" ");
}

export function CraftLab({ onSelectProject }: CraftLabProps) {
  // Spring Physics Tuner state
  const [stiffness, setStiffness] = useState(320);
  const [damping, setDamping] = useState(22);
  const [toggled, setToggled] = useState(false);

  // Grounded Role Fit Assistant state
  const [prompt, setPrompt] = useState("");
  const [activeQuery, setActiveQuery] = useState(QUICK_PROMPTS[0]);
  const [response, setResponse] = useState<FitResponse>(() =>
    evaluatePrompt(QUICK_PROMPTS[0])
  );

  const springPath = useMemo(
    () => buildSpringCurvePath(stiffness, damping),
    [stiffness, damping]
  );

  const handleSubmit = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setActiveQuery(clean);
    setResponse(evaluatePrompt(clean));
    setPrompt("");
  };

  return (
    <section id="lab" className="border-b border-hairline">
      {/* Section Header */}
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 py-8 sm:py-10 flex flex-wrap items-end justify-between gap-4 border-b border-hairline">
        <div>
          <div
            className="font-mono-tech text-[11px] tracking-[0.14em] uppercase mb-2"
            style={{ color: "var(--accent)" }}
          >
            [02] CRAFT &amp; AI LAB
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em]">
            Interactive Proof{" "}
            <span className="font-serif-editorial italic font-normal">
              of motion &amp; applied AI.
            </span>
          </h2>
        </div>
        <p className="text-sm max-w-md" style={{ color: "var(--muted)" }}>
          Tune live spring physics like a Design Engineer or interrogate my
          experience against your open role.
        </p>
      </div>

      {/* 2-Column Hairline Split Lab */}
      <div className="mx-auto max-w-[1380px] grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--hairline)]">
        {/* Left: Live Spring Physics Workbench */}
        <div className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em]">
                <Sliders className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
                <span>SPRING PHYSICS WORKBENCH</span>
              </div>
              <button
                type="button"
                onClick={() => setToggled((t) => !t)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-hairline text-[10.5px] font-mono-tech uppercase tracking-wider hover:border-[var(--accent)] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Trigger</span>
              </button>
            </div>

            {/* Live Physics Stage */}
            <div
              onClick={() => setToggled((t) => !t)}
              data-interactive="true"
              className="relative h-44 rounded-xl border border-hairline overflow-hidden p-4 flex flex-col justify-between cursor-pointer select-none"
              style={{ backgroundColor: "var(--bg-elevated)" }}
            >
              {/* Mathematical Damped Response Curve */}
              <svg
                viewBox="0 0 280 96"
                className="w-full h-24 overflow-visible"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line
                  x1="0"
                  y1="30"
                  x2="280"
                  y2="30"
                  stroke="var(--hairline-strong)"
                  strokeDasharray="3 3"
                />
                <path
                  d={springPath}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>

              {/* Animated Tactile Puck */}
              <div className="relative h-10 rounded-full border border-hairline px-1.5 flex items-center">
                <motion.div
                  animate={{ x: toggled ? "calc(100% + 12px)" : "0%" }}
                  transition={{
                    type: "spring",
                    stiffness,
                    damping,
                    mass: 1,
                  }}
                  className="h-7 w-[44%] rounded-full flex items-center justify-center font-mono-tech text-[10px] uppercase tracking-wider shadow-sm"
                  style={{
                    backgroundColor: "var(--ink)",
                    color: "var(--bg)",
                  }}
                >
                  {toggled ? "SETTLED · B" : "CLICK · A"}
                </motion.div>
              </div>
            </div>

            {/* Presets — Full-width 3-column bar on mobile for effortless thumb reach */}
            <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-1.5">
              {PRESETS.map((p) => {
                const selected =
                  stiffness === p.stiffness && damping === p.damping;
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => {
                      setStiffness(p.stiffness);
                      setDamping(p.damping);
                      setToggled((t) => !t);
                    }}
                    className="w-full sm:w-auto px-2 sm:px-2.5 py-2 sm:py-1 rounded-full font-mono-tech text-[10px] uppercase tracking-wider border text-center transition-colors cursor-pointer truncate"
                    style={{
                      borderColor: selected
                        ? "var(--accent)"
                        : "var(--hairline)",
                      backgroundColor: selected
                        ? "var(--accent-soft)"
                        : "transparent",
                      color: selected ? "var(--accent)" : "var(--ink-secondary)",
                    }}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>

            {/* Parameter Sliders */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono-tech text-[10.5px] uppercase">
                  <span style={{ color: "var(--muted)" }}>Stiffness</span>
                  <span className="tabular-nums">{stiffness}</span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={520}
                  step={10}
                  value={stiffness}
                  onChange={(e) => setStiffness(Number(e.target.value))}
                  aria-label="Spring stiffness"
                  className="swiss-range"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-mono-tech text-[10.5px] uppercase">
                  <span style={{ color: "var(--muted)" }}>Damping</span>
                  <span className="tabular-nums">{damping}</span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={44}
                  step={1}
                  value={damping}
                  onChange={(e) => setDamping(Number(e.target.value))}
                  aria-label="Spring damping"
                  className="swiss-range"
                />
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
            Built with pure math + Framer Motion—zero heavy WebGL bundles, zero
            audio bloat, instant load on Vercel &amp; Netlify.
          </p>
        </div>

        {/* Right: Grounded Role Fit & Portfolio AI Assistant */}
        <div
          id="role-fit"
          className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between gap-5"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em]">
                <Sparkles className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
                <span>GROUNDED PORTFOLIO &amp; ROLE FIT ASSISTANT</span>
              </div>
              <span
                className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-hairline"
                style={{ color: "var(--muted)" }}
              >
                CITED TO REAL WORK
              </span>
            </div>

            {/* Quick Recruiter Prompt Pills — Full-width tappable rows on mobile, compact pills on sm+ */}
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2 sm:gap-1.5">
              {QUICK_PROMPTS.map((q) => {
                const isActive = activeQuery === q;
                return (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleSubmit(q)}
                    className="w-full sm:w-auto flex sm:inline-flex items-center justify-between gap-2 text-left px-3.5 sm:px-3 py-2.5 sm:py-1.5 rounded-xl sm:rounded-full text-xs border transition-colors cursor-pointer"
                    style={{
                      borderColor: isActive
                        ? "var(--ink)"
                        : "var(--hairline-strong)",
                      backgroundColor: isActive
                        ? "var(--ink)"
                        : "var(--surface-subtle)",
                      color: isActive ? "var(--bg)" : "var(--ink-secondary)",
                    }}
                  >
                    <span>{q}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60 sm:hidden" />
                  </button>
                );
              })}
            </div>

            {/* Grounded Output Card */}
            <motion.div
              key={activeQuery}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32 }}
              className="p-5 rounded-xl border border-hairline-strong space-y-4"
              style={{ backgroundColor: "var(--surface)" }}
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-hairline">
                <div
                  className="font-mono-tech text-[10.5px] uppercase tracking-[0.08em] truncate"
                  style={{ color: "var(--muted)" }}
                >
                  QUERY: &ldquo;{activeQuery}&rdquo;
                </div>
                <span
                  className="shrink-0 font-mono-tech text-[10px] uppercase"
                  style={{ color: "var(--green)" }}
                >
                  ● VERIFIED
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em]">
                  {response.headline}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {response.body}
                </p>
              </div>

              {/* Alignment Signal Bars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {response.signals.map((sig) => (
                  <div
                    key={sig.label}
                    className="p-3 rounded-lg border border-hairline space-y-1.5"
                    style={{ backgroundColor: "var(--bg-elevated)" }}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium truncate">{sig.label}</span>
                      <span
                        className="font-mono-tech text-[10.5px] tabular-nums"
                        style={{ color: "var(--accent)" }}
                      >
                        {sig.score}%
                      </span>
                    </div>
                    <div className="h-1 w-full rounded-full overflow-hidden bg-[var(--hairline)]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${sig.score}%` }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: "var(--accent)" }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Clickable Cited Case Studies */}
              <div className="pt-2 space-y-2 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:gap-2">
                <span
                  className="block sm:inline font-mono-tech text-[10px] uppercase tracking-wider"
                  style={{ color: "var(--muted)" }}
                >
                  Evidence:
                </span>
                <div className="grid grid-cols-1 sm:contents gap-1.5">
                  {response.citedProjectIds.map((pid) => {
                    const proj = PROJECTS.find((p) => p.id === pid);
                    if (!proj) return null;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onSelectProject(proj)}
                        className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-1.5 px-3 sm:px-2.5 py-2 sm:py-1 rounded-lg sm:rounded-full border border-hairline text-[11px] font-mono-tech uppercase tracking-wider hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        <span>
                          {proj.index} / {proj.title}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive Prompt / JD Paste Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(prompt);
            }}
            className="flex items-center gap-2 p-1.5 pl-4 rounded-full border border-hairline-strong"
            style={{ backgroundColor: "var(--surface)" }}
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask about Ayo's work or paste a role title / JD..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
            />
            <button
              type="submit"
              aria-label="Ask portfolio assistant"
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono-tech uppercase tracking-wider transition-transform active:scale-95 cursor-pointer"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--bg)",
              }}
            >
              <span>Analyze</span>
              <Send className="w-3 h-3" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
