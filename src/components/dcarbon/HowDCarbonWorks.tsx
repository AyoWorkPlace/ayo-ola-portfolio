"use client";

import React, { useEffect, useRef, useState } from "react";

interface HowDCarbonWorksProps {
  forceMobile?: boolean;
}

const STEPS = [
  {
    num: "1",
    title: "Register",
    desc: "Authorize automated utility data sharing and enroll with DCarbon for free in just a few minutes.",
    iconsOff: [
      "/projects/rec-website/how-it-works/step1-a-off.svg",
      "/projects/rec-website/how-it-works/step1-b-off.svg",
    ],
    iconsOn: [
      "/projects/rec-website/how-it-works/step1-a-on.svg",
      "/projects/rec-website/how-it-works/step1-b-on.svg",
    ],
    hasChain: true,
  },
  {
    num: "2",
    title: "Turn-Key Certification",
    desc: "We handle system certifications and monthly TREC reporting to regional energy authorities.",
    iconsOff: [
      "/projects/rec-website/how-it-works/step2-a-off.svg",
      "/projects/rec-website/how-it-works/step2-b-off.svg",
    ],
    iconsOn: [
      "/projects/rec-website/how-it-works/step2-a-on.svg",
      "/projects/rec-website/how-it-works/step2-b-on.svg",
    ],
    hasChain: true,
  },
  {
    num: "3",
    title: "You Earn",
    desc: "We sell certified RECs/TRECs to renewable energy buyers and share the earnings with you.",
    iconsOff: [
      "/projects/rec-website/how-it-works/step3-a-off.svg",
      "/projects/rec-website/how-it-works/step3-b-off.svg",
      "/projects/rec-website/how-it-works/step3-c-off.svg",
    ],
    iconsOn: [
      "/projects/rec-website/how-it-works/step3-a-on.svg",
      "/projects/rec-website/how-it-works/step3-b-on.svg",
      "/projects/rec-website/how-it-works/step3-c-on.svg",
    ],
    hasChain: false,
  },
] as const;

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function TriangleChain({ active }: { active: boolean }) {
  return (
    <div className="flex items-center gap-[3px] shrink-0" aria-hidden="true">
      {Array.from({ length: 7 }).map((_, i) => {
        const fill = active
          ? i % 2 === 0
            ? "#039994"
            : "#FFDF22"
          : "#039994";
        return (
          <svg
            key={i}
            width="7"
            height="8"
            viewBox="0 0 7 8"
            fill="none"
            className="transition-colors duration-300"
          >
            <path d="M0.5 1L6.2 4L0.5 7V1Z" fill={fill} />
          </svg>
        );
      })}
    </div>
  );
}

function StepCircle({
  num,
  ringProgress,
  onClick,
}: {
  num: string;
  ringProgress: number;
  onClick: () => void;
}) {
  const r = 18;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - clamp01(ringProgress));

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Highlight Step ${num}`}
      className="relative w-10 h-10 rounded-full bg-[#056C69] text-white font-bold text-[15px] flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105"
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        className="absolute inset-0 -rotate-90 pointer-events-none"
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r={r}
          fill="none"
          stroke="#FFB200"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="relative z-10">{num}</span>
    </button>
  );
}

const CYCLE_MS = 10500;

export function HowDCarbonWorks({ forceMobile = false }: HowDCarbonWorksProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const elapsedRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);
  const [isHeld, setIsHeld] = useState(false);

  // Start looping animation when section enters viewport (low threshold so tall mobile viewports always trigger)
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Release click-and-hold pause even if pointer leaves section before release
  useEffect(() => {
    if (!isHeld) return;
    const release = () => setIsHeld(false);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, [isHeld]);

  // Continuous looping timer (never pauses on hover; only pauses while clicking & holding)
  useEffect(() => {
    if (!inView || isHeld) return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTs, 100);
      lastTs = now;
      elapsedRef.current = (elapsedRef.current + dt) % CYCLE_MS;
      setProgress(elapsedRef.current / CYCLE_MS);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, isHeld]);

  // Timeline segments (0 -> 1, then loops cleanly back to 0):
  // 0.00 - 0.16: Circle 1 #FFB200 ring loads -> Card 1 activates
  // 0.16 - 0.36: Line 1->2 fills with #FFB200
  // 0.36 - 0.52: Circle 2 #FFB200 ring loads -> Card 2 activates
  // 0.52 - 0.72: Line 2->3 fills with #FFB200
  // 0.72 - 0.86: Circle 3 #FFB200 ring loads -> Card 3 activates
  // 0.86 - 1.00: Brief hold showing all 3 completed before restarting
  const c1Ring = clamp01(progress / 0.16);
  const line12 = clamp01((progress - 0.16) / 0.2);
  const c2Ring = clamp01((progress - 0.36) / 0.16);
  const line23 = clamp01((progress - 0.52) / 0.2);
  const c3Ring = clamp01((progress - 0.72) / 0.14);

  const cardActive = [progress >= 0.16, progress >= 0.52, progress >= 0.84];

  const jumpToStep = (stepIndex: number) => {
    const targets = [0.16, 0.52, 0.86];
    elapsedRef.current = targets[stepIndex] * CYCLE_MS;
    setProgress(targets[stepIndex]);
  };

  return (
    <section
      id="dc-how"
      ref={sectionRef}
      onPointerDown={() => setIsHeld(true)}
      className="bg-white select-none"
    >
      <div
        className={`w-full mx-auto ${
          forceMobile
            ? "px-4 py-14"
            : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-16 lg:py-[88px]"
        } flex flex-col items-center gap-10`}
      >
        {/* Title — Harmonized Section H2 */}
        <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px] font-bold tracking-[-0.02em] text-[#056C69] text-center">
          How DCarbon Works
        </h2>

        {/* Step Rail — Pure Scroll-Driven #FFB200 Ring + Connector Lines */}
        {!forceMobile && (
          <div className="hidden md:flex items-center justify-center max-w-3xl w-full mx-auto">
            <StepCircle
              num="1"
              ringProgress={c1Ring}
              onClick={() => jumpToStep(0)}
            />

            <div className="relative flex-1 h-[2px] bg-[#00B4AE] overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-[#FFB200]"
                style={{ width: `${line12 * 100}%` }}
              />
            </div>

            <StepCircle
              num="2"
              ringProgress={c2Ring}
              onClick={() => jumpToStep(1)}
            />

            <div className="relative flex-1 h-[2px] bg-[#00B4AE] overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-[#FFB200]"
                style={{ width: `${line23 * 100}%` }}
              />
            </div>

            <StepCircle
              num="3"
              ringProgress={c3Ring}
              onClick={() => jumpToStep(2)}
            />
          </div>
        )}

        {/* 3 Step Cards (Exact Natural Section Height) */}
        <div
          className={`w-full grid ${
            forceMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"
          } gap-7`}
        >
          {STEPS.map((step, idx) => {
            const active = cardActive[idx];
            const iconSet = active ? step.iconsOn : step.iconsOff;

            return (
              <div
                key={step.title}
                onClick={() => jumpToStep(idx)}
                className="rounded-[14px] overflow-hidden bg-white flex flex-col cursor-pointer transition-all duration-500"
                style={{
                  border: active ? "1px solid #056C69" : "1px solid #E5E7EB",
                  boxShadow: active
                    ? "0px 14px 32px -4px rgba(5, 108, 105, 0.16)"
                    : "0px 8px 24px -2px rgba(3, 31, 41, 0.06)",
                  transform: active ? "translateY(-3px)" : "translateY(0)",
                }}
              >
                <div
                  className="h-[136px] px-5 flex items-center justify-center transition-colors duration-500"
                  style={{
                    backgroundColor: active ? "#056C69" : "#D7E2EC",
                  }}
                >
                  {step.hasChain ? (
                    <div className="flex items-center justify-center gap-2.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={iconSet[0]}
                        alt={`${step.title} step illustration 1`}
                        className="w-[82px] h-[82px] sm:w-[88px] sm:h-[88px] transition-transform duration-500"
                        style={{ transform: active ? "scale(1.03)" : "scale(1)" }}
                      />
                      <TriangleChain active={active} />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={iconSet[1]}
                        alt={`${step.title} step illustration 2`}
                        className="w-[82px] h-[82px] sm:w-[88px] sm:h-[88px] transition-transform duration-500"
                        style={{ transform: active ? "scale(1.03)" : "scale(1)" }}
                      />
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-4 sm:gap-5">
                      {iconSet.map((src, i) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={src}
                          src={src}
                          alt={`${step.title} illustration ${i + 1}`}
                          className="w-[74px] h-[74px] sm:w-[84px] sm:h-[84px] transition-transform duration-500"
                          style={{
                            transform: active ? "scale(1.03)" : "scale(1)",
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="px-6 pt-5 pb-6 flex-1 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="md:hidden inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#056C69] text-white text-xs font-bold">
                      {step.num}
                    </span>
                    <h3 className="text-[19px] sm:text-[20px] leading-[26px] sm:leading-[28px] font-semibold tracking-[-0.01em] text-[#056C69]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-[15px] sm:text-[15.5px] leading-[24px] text-[#4B5563]">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Proof Micro-Tags */}
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-[13.5px] sm:text-[14px] leading-[20px] font-medium text-[#4C78A8]">
          <span>⌜ No hardware or manual reporting ⌟</span>
          <span>⌜ Transparent data &amp; REC earnings ⌟</span>
          <span>⌜ Commercial &amp; Residential solar ⌟</span>
        </div>
      </div>
    </section>
  );
}
