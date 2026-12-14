"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DCarbonButton } from "./DCarbonButton";
import { SocialLinkedInIcon } from "./MaterialIcons";

const PORTRAIT_CONIC_BG =
  "conic-gradient(from 151.14deg at 50% 50%, #FFDF22 0deg, #00B4AE 235.07deg, #056C69 360deg)";

interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  portrait: string;
  featuredInCarousel?: boolean;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "phillip-kopp",
    name: "Phillip Kopp",
    title: "President & Chairman",
    bio: "25+ year energy technology and SaaS entrepreneur with multiple successful exits and 15 U.S. patents, driving DCarbon's vision to unlock verified solar REC income at scale.",
    portrait: "/projects/rec-website/Team%20headshot/Phillip%20Kopp%20portrait.svg",
    featuredInCarousel: true,
  },
  {
    id: "corban-lester",
    name: "Corban Lester",
    title: "Senior Director, Renewable Energy & Sustainability Solutions",
    bio: "Leads renewable energy product strategy, California RPS compliance structuring, and utility-to-owner TREC commercialization across residential and C&I portfolios.",
    portrait: "/projects/rec-website/Team%20headshot/Corban%20Lester%20portrait.svg",
    featuredInCarousel: true,
  },
  {
    id: "himanshu-shukla",
    name: "Himanshu Shukla",
    title: "Director of Operations",
    bio: "Oversees end-to-end generator onboarding, WREGIS documentation audits, QRE telemetry validation, and seamless quarterly payout operations.",
    portrait: "/projects/rec-website/Team%20headshot/Himanshu%20Shukla%20portrait.svg",
    featuredInCarousel: true,
  },
  {
    id: "nicholas-lee",
    name: "Nicholas Lee",
    title: "Board Member",
    bio: "Advises on corporate governance, institutional capital strategy, and enterprise expansion as DCarbon scales distributed solar aggregation nationwide.",
    portrait: "/projects/rec-website/Team%20headshot/Nicholas%20Lee%20portrait.svg",
    featuredInCarousel: true,
  },
  {
    id: "nicolas-waern",
    name: "Nicolas Waern",
    title: "Innovation Advisor",
    bio: "Digital twin, IoT telemetry, and smart-grid integration specialist guiding DCarbon's real-time energy data engine and automated verification roadmap.",
    portrait: "/projects/rec-website/Team%20headshot/Nicolas%20Waern%20portrait.svg",
    featuredInCarousel: true,
  },
  {
    id: "spondon-dey",
    name: "Spondon Dey",
    title: "Independent Board Advisor",
    bio: "Brings deep experience across clean-energy markets, structured finance, and compliance-grade environmental commodities to strengthen institutional buyer trust.",
    portrait: "/projects/rec-website/Team%20headshot/Spondon%20Dey%20portrait.svg",
  },
  {
    id: "john-sang-ug-bae",
    name: "John Sang Ug Bae",
    title: "Independent Board Advisor",
    bio: "Advises on strategic commercial partnerships, global clean-tech distribution, and long-term renewable energy market expansion.",
    portrait:
      "/projects/rec-website/Team%20headshot/John%20Sang%20Ug%20Bae%20portrait.svg",
  },
];

const CAROUSEL_LEADERS = TEAM_MEMBERS.filter((t) => t.featuredInCarousel);
const CAROUSEL_ROTATE_MS = 5500;

const PILLARS = [
  {
    id: "regulatory",
    title: "Regulatory & Compliance",
    description:
      "Our regulatory specialists oversee every stage of Tradeable Renewable Energy Certificate (TREC) qualification, ensuring distributed solar facilities meet California Energy Commission (CEC) RPS eligibility and WREGIS registry rules with zero operational friction.",
    responsibilities: [
      "CEC RPS pre-certification and REC eligibility verification",
      "PTO documentation review, approval workflows, and QRE audits",
      "Monthly reporting compliance oversight and governance controls",
    ],
    summary:
      "Every certificate minted on DCarbon carries an unbroken, audit-ready regulatory trail.",
    image: "/projects/rec-website/help-center/guide-regulatory.jpg",
    imageAlt: "California solar home with verified utility electric meter",
  },
  {
    id: "technology",
    title: "Technology & Data Infrastructure",
    description:
      "Our engineering and telemetry team powers the automated utility data engine behind DCarbon—ingesting verified solar export intervals via InstaPull OAuth with zero extra metering hardware or manual spreadsheet uploads.",
    responsibilities: [
      "Automated 15-minute utility meter and inverter data ingestion",
      "Real-time MWh-to-REC calculation and portfolio health monitoring",
      "Enterprise-grade security, RBAC permissions, and WREGIS reporting APIs",
    ],
    summary:
      "Built to scale effortlessly from a single rooftop to 25,000+ commercial and TPO sites.",
    image: "/projects/rec-website/help-center/guide-technical.jpg",
    imageAlt: "Solar field engineer inspecting automated telemetry beside commercial inverters",
  },
  {
    id: "market",
    title: "Market Development & Partnerships",
    description:
      "Our commercial team bridges distributed solar generators with institutional clean-energy buyers—equipping EPCs, lenders, TPOs, utilities, and RE100 corporations with high-integrity local solar TRECs and transparent revenue sharing.",
    responsibilities: [
      "Residential, commercial, and TPO portfolio onboarding programs",
      "EPC channel, solar lender, and REC brokerage partnerships",
      "Forward offtake structuring for CA RPS, PCC3, and Green-e mandates",
    ],
    summary:
      "Connecting community solar production with high-demand renewable compliance markets.",
    image: "/projects/rec-website/help-center/guide-financials.jpg",
    imageAlt: "Clean-energy market advisors reviewing REC settlement reports",
  },
] as const;

interface DCarbonTeamProps {
  forceMobile?: boolean;
  onNavigateCta: () => void;
  onNotify: (msg: string) => void;
}

export function DCarbonTeam({
  forceMobile = false,
  onNavigateCta,
  onNotify,
}: DCarbonTeamProps) {
  const m = forceMobile;
  const heroRef = useRef<HTMLElement>(null);
  const elapsedRef = useRef(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideProgress, setSlideProgress] = useState(0);
  const [inView, setInView] = useState(true);
  const [isHeld, setIsHeld] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<string>(
    TEAM_MEMBERS[0].id
  );

  useEffect(() => {
    if (!heroRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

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

  // Smooth auto-progress across the 5 hero leadership portraits (pauses ONLY on click-and-hold)
  useEffect(() => {
    if (!inView || isHeld) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTs, 100);
      lastTs = now;
      elapsedRef.current += dt;

      if (elapsedRef.current >= CAROUSEL_ROTATE_MS) {
        elapsedRef.current = 0;
        setSlideProgress(0);
        setActiveSlide((prev) => (prev + 1) % CAROUSEL_LEADERS.length);
        return;
      }

      setSlideProgress(
        Math.min((elapsedRef.current / CAROUSEL_ROTATE_MS) * 100, 100)
      );
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, isHeld, activeSlide]);

  const handleSelectSlide = (idx: number) => {
    elapsedRef.current = 0;
    setSlideProgress(0);
    setActiveSlide(idx);
  };

  return (
    <div className="w-full bg-white text-[#1E1E1E]">
      {/* ================================================================
          01 / TEAM HERO + INTERACTIVE 5-LEADER EXPANDING PORTRAIT CAROUSEL
      ================================================================ */}
      <section
        ref={heroRef}
        onPointerDown={() => setIsHeld(true)}
        className="bg-white select-none"
      >
        <div
          className={`mx-auto ${
            m
              ? "px-4 pt-12 pb-12"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 pt-16 sm:pt-20 lg:pt-24 pb-16 lg:pb-20"
          }`}
        >
          <div
            className={`grid ${
              m
                ? "grid-cols-1 gap-8"
                : "grid-cols-1 lg:grid-cols-[520fr_736fr] gap-10 lg:gap-12 items-center"
            }`}
          >
            {/* Left Copy (Harmonized Subpage Hero H1 + Accessible Slate Body) */}
            <div className="flex flex-col items-start gap-4 sm:gap-6">
              <h1
                className={`${
                  m
                    ? "text-[30px] leading-[36px]"
                    : "text-[32px] sm:text-[40px] lg:text-[44px] leading-[38px] sm:leading-[48px] lg:leading-[52px]"
                } font-bold tracking-[-0.02em] text-[#056C69]`}
              >
                The Team Behind Verified Solar Revenue
              </h1>
              <p
                className={`${
                  m
                    ? "text-[15.5px] leading-[24px]"
                    : "text-[16.5px] sm:text-[18px] leading-[27px] sm:leading-[29px]"
                } font-normal text-[#4B5563] max-w-[52ch]`}
              >
                DCarbon brings together experienced operators across clean-energy
                regulation, enterprise SaaS, and climate markets to turn
                distributed solar generation into transparent, compliant TREC
                income.
              </p>
            </div>

            {/* Right Interactive Leadership Portrait Carousel (736px, 400px tall, 4px gap) */}
            <div className="w-full flex flex-col items-center gap-6">
              <div
                className={`w-full flex flex-row items-stretch gap-1 ${
                  m ? "h-[300px]" : "h-[340px] sm:h-[400px]"
                }`}
              >
                {CAROUSEL_LEADERS.map((leader, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={leader.id}
                      type="button"
                      onClick={() => handleSelectSlide(idx)}
                      aria-label={`View ${leader.name}, ${leader.title}`}
                      style={{
                        background: PORTRAIT_CONIC_BG,
                        flexGrow: isActive ? (m ? 5 : 3.2) : 1,
                        flexBasis: 0,
                      }}
                      className="relative overflow-hidden transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer text-left group"
                    >
                      {/* Portrait SVG anchored cleanly to bottom */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={leader.portrait}
                        alt={leader.name}
                        className={`absolute inset-x-0 bottom-0 w-full h-full object-cover object-top transition-transform duration-500 ${
                          isActive
                            ? "scale-[1.02]"
                            : "scale-[1.06] opacity-90 group-hover:opacity-100"
                        }`}
                      />

                      {/* Active Caption Overlay (#00B4AE bg, 4px solid #056C69 left accent) */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.25 }}
                            className={`absolute inset-x-0 bottom-0 bg-[#00B4AE] border-l-4 border-[#056C69] ${
                              m ? "px-2.5 py-2" : "px-5 sm:px-6 py-2.5"
                            } flex flex-col justify-center gap-0.5`}
                          >
                            <span
                              className={`${
                                m ? "text-[14.5px] leading-[19px]" : "text-[16px] sm:text-[18px] leading-[22px]"
                              } font-semibold text-white truncate`}
                            >
                              {leader.name}
                            </span>
                            <span
                              className={`${
                                m ? "text-[12px] leading-[16px]" : "text-[13px] sm:text-[14px] leading-[18px]"
                              } font-normal text-white/95 truncate`}
                            >
                              {leader.title}
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>

              {/* 5-Segment Proportional Progress-Bar Pagination (gap 12px, h 4px) */}
              <div className="w-full flex items-center gap-3">
                {CAROUSEL_LEADERS.map((leader, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={leader.id}
                      type="button"
                      onClick={() => handleSelectSlide(idx)}
                      aria-label={`Jump to ${leader.name}`}
                      style={{
                        flexGrow: isActive ? 3.2 : 1,
                        flexBasis: 0,
                        backgroundColor: "rgba(0, 180, 174, 0.24)",
                      }}
                      className="relative h-1 rounded-full overflow-hidden transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
                    >
                      {isActive && (
                        <span
                          className="absolute inset-y-0 left-0 bg-[#056C69] rounded-full block"
                          style={{
                            width: `${Math.max(slideProgress, 4)}%`,
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          02 / THE THREE PILLARS BEHIND DCARBON SOLUTIONS (#F6F9FC)
      ================================================================ */}
      <section className="bg-[#F6F9FC] border-y border-[#e5e7eb]/70">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14 gap-10"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-16 lg:py-20 gap-12"
          } flex flex-col items-start`}
        >
          {/* Section Introduction */}
          <div className="flex flex-col items-start gap-3 max-w-[68ch]">
            <h2
              className={`${
                m
                  ? "text-[28px] leading-[35px]"
                  : "text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px]"
              } font-bold tracking-[-0.02em] text-[#056C69]`}
            >
              The Three Pillars Behind DCarbon Solutions
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[26px] sm:leading-[28px] font-normal text-[#374151]">
              DCarbon operates at the intersection of renewable energy, state
              regulation, and automated telemetry. Our organization is built
              around three core pillars designed to protect market integrity and
              maximize earnings for every enrolled solar facility.
            </p>
          </div>

          {/* 3 Horizontal Pillar Rows (720fr copy / 520fr image, gap 40px) */}
          <div className="w-full flex flex-col gap-10 lg:gap-12">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className={`w-full grid ${
                  m
                    ? "grid-cols-1 gap-6"
                    : "grid-cols-1 lg:grid-cols-[720fr_520fr] gap-8 lg:gap-10 items-center"
                }`}
              >
                {/* Left Copy */}
                <div className="flex flex-col items-start gap-3.5 max-w-[64ch]">
                  <h3 className="text-[20px] sm:text-[22px] leading-[28px] sm:leading-[30px] font-semibold text-[#012444]">
                    {pillar.title}
                  </h3>

                  <div className="flex flex-col items-start gap-3 text-[15.5px] sm:text-[16px] leading-[26px] text-[#4B5563]">
                    <p>{pillar.description}</p>

                    <ul className="space-y-1.5 pl-5 list-disc marker:text-[#056C69]">
                      {pillar.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <p className="font-medium text-[#013331]/85">
                      {pillar.summary}
                    </p>
                  </div>
                </div>

                {/* Right Editorial Image (520x320, rounded 12px) */}
                <div
                  className={`w-full ${
                    m ? "h-[220px]" : "h-[260px] sm:h-[320px]"
                  } rounded-[12px] overflow-hidden bg-[#4C78A8] shadow-sm`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          03 / LEADERSHIP & TECHNICAL ADVISORY BOARD (7-Card 2-Column Grid)
      ================================================================ */}
      <section className="bg-white">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14 gap-8"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-16 lg:py-20 gap-10"
          } flex flex-col items-start`}
        >
          {/* Advisory Board Introduction */}
          <div className="flex flex-col items-start gap-3 max-w-[68ch]">
            <h2
              className={`${
                m
                  ? "text-[28px] leading-[35px]"
                  : "text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px]"
              } font-bold tracking-[-0.02em] text-[#056C69]`}
            >
              Technical Advisory Board &amp; Leadership
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[26px] sm:leading-[28px] font-normal text-[#4B5563]">
              Guided by industry leaders and independent board advisors spanning
              renewable energy markets, regulatory compliance, enterprise
              software, and scalable clean-tech infrastructure.
            </p>
          </div>

          {/* 2-Column Profile Cards Grid (gap 32px, 624px cards) */}
          <div
            className={`w-full grid ${
              m ? "grid-cols-1 gap-5" : "grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8"
            }`}
          >
            {TEAM_MEMBERS.map((member) => {
              const isSelected = selectedCardId === member.id;
              return (
                <div
                  key={member.id}
                  onClick={() => setSelectedCardId(member.id)}
                  style={{
                    boxShadow:
                      "-4px -4px 16px rgba(0, 0, 0, 0.08), 4px 4px 16px rgba(0, 0, 0, 0.08)",
                  }}
                  className={`group rounded-[12px] bg-white p-2 flex ${
                    m
                      ? "flex-col items-start gap-2"
                      : "flex-col sm:flex-row items-start sm:items-center gap-2 sm:min-h-[184px]"
                  } border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "border-[#00B4AE]"
                      : "border-[#E5EBF0] hover:border-[#00B4AE]/80 hover:-translate-y-0.5"
                  }`}
                >
                  {/* 168x168 Conic-Gradient Portrait */}
                  <div
                    style={{ background: PORTRAIT_CONIC_BG }}
                    className={`${
                      m
                        ? "w-full h-[200px]"
                        : "w-full sm:w-[168px] h-[200px] sm:h-[168px]"
                    } rounded-[8px] overflow-hidden shrink-0 relative`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.portrait}
                      alt={member.name}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Right Profile Content (padding: 8px, gap: 16px; 0px padding on header & bio) */}
                  <div className="flex-1 p-2 flex flex-col items-start gap-4 min-w-0 w-full">
                    <div className="w-full p-0 flex items-start justify-between gap-2">
                      <div className="flex-1 p-0 flex flex-col items-start gap-2 min-w-0">
                        <h3 className="text-[18px] leading-[21px] font-semibold text-[#013331]">
                          {member.name}
                        </h3>
                        <p className="text-[14px] leading-[20px] font-normal text-[#056C69]">
                          {member.title}
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-label={`${member.name} LinkedIn profile`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onNotify(
                            `${member.name}'s LinkedIn profile opens in production`
                          );
                        }}
                        className={`p-0 w-6 h-6 flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                          isSelected
                            ? "text-[#00B4AE] hover:text-[#056C69]"
                            : "text-[#056C69]/40 group-hover:text-[#00B4AE]"
                        }`}
                      >
                        <SocialLinkedInIcon className="w-6 h-6" />
                      </button>
                    </div>

                    <div className="w-full p-0 flex items-start">
                      <p className="text-[14px] leading-[21px] font-normal text-[#4B5563]">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          04 / PARTNERSHIP CALL TO ACTION (#056C69)
      ================================================================ */}
      <section className="bg-[#056C69]">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-14 lg:py-20"
          }`}
        >
          <div
            className={`flex flex-col gap-4 max-w-[963px] ${
              m ? "items-center text-center w-full" : "items-start"
            }`}
          >
            <h2
              className={`${
                m
                  ? "text-[24px] leading-[31px]"
                  : "text-[24px] sm:text-[28px] leading-[32px] sm:leading-[36px]"
              } font-bold tracking-[-0.015em] text-white`}
            >
              Partner With the Experts Simplifying Solar RECs
            </h2>
            <p className="text-[15.5px] sm:text-[16px] leading-[25px] font-normal text-[#E5E7EB]">
              Whether you own a solar facility, manage an EPC channel, or source
              verified California TRECs, our team is ready to help you unlock
              long-term renewable value.
            </p>

            <div
              className={
                m
                  ? "w-full flex flex-col items-center gap-3 pt-2"
                  : "flex flex-wrap items-center gap-3.5 pt-1"
              }
            >
              <DCarbonButton
                variant="primary"
                tone="on-dark"
                size="md"
                fullWidth={m}
                onClick={onNavigateCta}
              >
                Register Your Facility
              </DCarbonButton>

              <DCarbonButton
                variant="secondary"
                tone="on-dark"
                size="md"
                fullWidth={m}
                onClick={() =>
                  onNotify("Expert consultation desk opens in production")
                }
              >
                Contact Our Experts
              </DCarbonButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
