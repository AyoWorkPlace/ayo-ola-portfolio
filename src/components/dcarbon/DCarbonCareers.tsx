"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { DCarbonButton, DCarbonPagination } from "./DCarbonButton";
import { JOB_OPENINGS } from "./careersData";
import { MatLocationOn, MatWork } from "./MaterialIcons";

const WHY_JOIN_CARDS = [
  {
    id: "impact",
    title: "Meaningful Market Impact",
    description:
      "Your work contributes directly to strengthening renewable energy markets—helping homeowners, commercial operators, and utilities turn verified clean generation into measurable grid decarbonization.",
    image: "/projects/rec-website/careers/why-impact.jpg",
    imageAlt: "Modern California distributed solar arrays powering local communities",
    hasBorder: true,
  },
  {
    id: "growth",
    title: "Structured Growth Environment",
    description:
      "We operate with defined governance, clear accountability, and direct leadership access so every engineer, compliance specialist, and commercial lead can own high-leverage outcomes.",
    image: "/projects/rec-website/careers/why-growth.jpg",
    imageAlt: "DCarbon team collaborating around a sunlit California studio desk",
    hasBorder: false,
  },
  {
    id: "vision",
    title: "Long-Term Infrastructure Vision",
    description:
      "DCarbon Solutions is designed for durability, not short-term hype. We are building the automated registry, telemetry, and settlement rails that will underpin distributed solar RECs for decades.",
    image: "/projects/rec-website/careers/why-vision.jpg",
    imageAlt: "Golden-hour California solar and battery energy infrastructure",
    hasBorder: false,
  },
] as const;

const HIRING_STEPS = [
  {
    num: "1",
    title: "Application Review",
    description:
      "Our team evaluates your experience, technical background, and alignment with DCarbon’s regulatory and infrastructure standards.",
  },
  {
    num: "2",
    title: "Initial Screening",
    description:
      "A structured conversation to understand your expertise, career goals, and how your work connects to clean-energy markets.",
  },
  {
    num: "3",
    title: "Technical / Functional Assessment",
    description:
      "Role-specific evaluation to assess real-world problem-solving across engineering architecture, REC compliance, or commercial strategy.",
  },
  {
    num: "4",
    title: "Leadership Interview",
    description:
      "Discussion with senior leadership focused on accountability, cross-functional execution, and long-term ownership at DCarbon.",
  },
  {
    num: "5",
    title: "Offer & Onboarding",
    description:
      "Selected candidates receive a formal offer and structured onboarding plan spanning WREGIS operations, platform systems, and team rituals.",
  },
] as const;

interface DCarbonCareersProps {
  forceMobile?: boolean;
  onSelectJob: (jobId: string) => void;
  onNotify: (msg: string) => void;
}

export function DCarbonCareers({
  forceMobile = false,
  onSelectJob,
  onNotify,
}: DCarbonCareersProps) {
  const m = forceMobile;
  const [selectedJobId, setSelectedJobId] = useState<string>(
    JOB_OPENINGS[0].id
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [applyTarget, setApplyTarget] = useState<string | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantNote, setApplicantNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const perPage = 6;
  const totalPages = Math.max(1, Math.ceil(JOB_OPENINGS.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const visibleJobs = JOB_OPENINGS.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const openApplication = (roleTitle: string) => {
    setApplyTarget(roleTitle);
    setSubmitted(false);
  };

  useEffect(() => {
    if (!applyTarget) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setApplyTarget(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [applyTarget]);

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    onNotify(`Application interest recorded for ${applyTarget} (preview mode)`);
  };

  return (
    <div className="w-full bg-white text-[#1E1E1E]">
      {/* ================================================================
          01 / CAREERS HERO (624fr Copy + 624fr 4-Photo Editorial Collage)
      ================================================================ */}
      <section className="bg-white">
        <div
          className={`mx-auto ${
            m
              ? "px-4 pt-12 pb-12"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 pt-16 sm:pt-20 lg:pt-24 pb-16 lg:pb-24"
          }`}
        >
          <div
            className={`grid ${
              m
                ? "grid-cols-1 gap-8"
                : "grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center"
            }`}
          >
            {/* Left Copy */}
            <div className="flex flex-col items-start gap-4 sm:gap-6">
              <h1
                className={`${
                  m
                    ? "text-[30px] leading-[36px]"
                    : "text-[32px] sm:text-[40px] lg:text-[44px] leading-[38px] sm:leading-[48px] lg:leading-[52px]"
                } font-bold tracking-[-0.02em] text-[#056C69]`}
              >
                Build the Infrastructure Behind Clean Energy Markets
              </h1>
              <p
                className={`${
                  m
                    ? "text-[15.5px] leading-[24px]"
                    : "text-[16.5px] sm:text-[18px] leading-[27px] sm:leading-[29px]"
                } font-normal text-[#4B5563] max-w-[54ch]`}
              >
                Join a focused team of engineers, regulatory specialists, and
                renewable-energy operators turning distributed solar generation
                into verified, transparent income across California and beyond.
              </p>
            </div>

            {/* Right 4-Photo Asymmetric Editorial Collage (Exact Figma 624x463 Composition) */}
            <div
              className={`grid grid-cols-12 gap-3 sm:gap-4 ${
                m ? "h-[280px]" : "h-[360px] sm:h-[463px]"
              }`}
            >
              {/* Left Column (7 cols): Top wider photo + Bottom photo */}
              <div className="col-span-6 flex flex-col gap-3 sm:gap-4 h-full">
                <div className="flex-[1.08] rounded-[12px] overflow-hidden bg-[#4C78A8] shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/rec-website/careers/why-growth.jpg"
                    alt="DCarbon engineering and product team collaborating"
                    className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="flex-[0.92] rounded-[12px] overflow-hidden bg-[#4C78A8] shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/rec-website/careers/hero-workspace.jpg"
                    alt="Sunlit California clean-energy studio workspace"
                    className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Right Column (6 cols): Top taller photo + Bottom wider photo (Figma offset!) */}
              <div className="col-span-6 flex flex-col gap-3 sm:gap-4 h-full">
                <div className="flex-[1.22] rounded-[12px] overflow-hidden bg-[#4C78A8] shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/rec-website/careers/why-vision.jpg"
                    alt="California distributed solar microgrid at golden hour"
                    className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="flex-[0.78] rounded-[12px] overflow-hidden bg-[#4C78A8] shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/rec-website/careers/standards.jpg"
                    alt="Clean-energy analysts reviewing compliance telemetry"
                    className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          02 / WHY JOIN DCARBON SOLUTIONS (#F6F9FC, 3 Benefit Cards)
      ================================================================ */}
      <section className="bg-[#F6F9FC] border-y border-[#e5e7eb]/70">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14 gap-8"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-16 lg:py-20 gap-10"
          } flex flex-col items-start`}
        >
          <h2
            className={`${
              m
                ? "text-[28px] leading-[35px]"
                : "text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px]"
            } font-bold tracking-[-0.02em] text-[#056C69]`}
          >
            Why Join DCarbon Solutions
          </h2>

          <div
            className={`w-full grid ${
              m ? "grid-cols-1 gap-6" : "grid-cols-1 md:grid-cols-3 gap-6"
            } items-stretch`}
          >
            {WHY_JOIN_CARDS.map((card) => (
              <div
                key={card.id}
                style={{
                  boxShadow: "0px 6px 20px rgba(1, 36, 68, 0.06)",
                }}
                className="group bg-white rounded-[14px] border border-[#E5EBF0] hover:border-[#056C69]/50 p-2.5 flex flex-col items-start transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-full h-[200px] sm:h-[208px] rounded-[8px] overflow-hidden bg-[#4C78A8] shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="w-full p-4 flex flex-col items-start gap-2.5 flex-1">
                  <h3 className="text-[19px] sm:text-[20px] leading-[26px] sm:leading-[28px] font-semibold text-[#012444]">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-[24px] font-normal text-[#4B5563]">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          03 / PROFESSIONAL STANDARDS (612fr Copy + 612fr Editorial Photo)
      ================================================================ */}
      <section className="bg-white">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-12"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-14 lg:py-16"
          }`}
        >
          <div
            className={`grid ${
              m
                ? "grid-cols-1 gap-8"
                : "grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center"
            }`}
          >
            {/* Left Copy */}
            <div className="flex flex-col items-start gap-4">
              <h2 className="text-[24px] sm:text-[28px] leading-[32px] sm:leading-[36px] font-semibold text-[#012444]">
                Professional Standards
              </h2>

              <div className="flex flex-col items-start gap-3 text-[15.5px] sm:text-[16px] leading-[25px] text-[#4B5563]">
                <p>
                  Because DCarbon manages audited energy telemetry and
                  compliance-grade environmental commodities, every team member
                  operates to institutional standards:
                </p>

                <ul className="space-y-2 pl-5 list-disc marker:text-[#056C69]">
                  <li>
                    Regulatory precision across CEC RPS, WREGIS, and Green-e
                    documentation
                  </li>
                  <li>
                    Transparent communication with solar owners, EPC partners,
                    and utilities
                  </li>
                  <li>
                    Security-first engineering protecting customer utility
                    credentials and interval data
                  </li>
                  <li>
                    High ownership, documented decisions, and measurable
                    execution
                  </li>
                </ul>

                <p className="font-medium text-[#013331]/90 pt-1">
                  We hire people who take pride in building dependable,
                  audit-ready systems that customers trust year after year.
                </p>
              </div>
            </div>

            {/* Right Framed Photo (612x384, border 1px solid #4C78A8, rounded 12px) */}
            <div
              className={`w-full ${
                m ? "h-[240px]" : "h-[300px] sm:h-[384px]"
              } rounded-[12px] overflow-hidden border border-[#4C78A8] bg-[#4C78A8] shadow-sm`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/rec-website/careers/standards.jpg"
                alt="DCarbon governance and energy analysts reviewing compliance systems"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          04 / OUR HIRING PROCESS (5-Step Connected Vertical #056C69 Timeline)
      ================================================================ */}
      <section className="bg-white border-t border-[#e5e7eb]/70">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14 gap-8"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-16 lg:py-20 gap-10"
          } flex flex-col items-start`}
        >
          <h2
            className={`${
              m
                ? "text-[28px] leading-[35px]"
                : "text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px]"
            } font-bold tracking-[-0.02em] text-[#056C69]`}
          >
            Our Hiring Process
          </h2>

          <div className="w-full flex flex-col items-start">
            {HIRING_STEPS.map((step, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === HIRING_STEPS.length - 1;

              return (
                <div
                  key={step.num}
                  className={`w-full flex flex-row items-stretch ${
                    m ? "gap-4" : "gap-6 sm:gap-8"
                  }`}
                >
                  {/* Left Marker + Vertical Connectors (80px col on desktop, 48px circle) */}
                  <div
                    className={`relative ${
                      m ? "w-12" : "w-14 sm:w-20"
                    } shrink-0 flex items-center justify-center`}
                  >
                    {!isFirst && (
                      <span
                        aria-hidden="true"
                        className="absolute top-0 bottom-1/2 left-1/2 -translate-x-1/2 w-[1px] bg-[#056C69]"
                      />
                    )}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-[#056C69]"
                      />
                    )}
                    <span className="relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#056C69] text-white text-[20px] sm:text-[22px] font-bold flex items-center justify-center shadow-xs">
                      {step.num}
                    </span>
                  </div>

                  {/* Right Step Copy (constrained measure for comfortable reading) */}
                  <div className="flex-1 py-5 sm:py-6 flex flex-col items-start gap-1.5 max-w-[66ch]">
                    <h3 className="text-[19px] sm:text-[20px] leading-[27px] font-semibold text-[#012444]">
                      {step.title}
                    </h3>
                    <p className="text-[15px] sm:text-[15.5px] leading-[24px] sm:leading-[25px] font-normal text-[#4B5563]">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          05 / CURRENT OPENINGS (#F6F9FC, 2-Column Interactive Job Cards + Pagination)
      ================================================================ */}
      <section
        id="dc-careers-openings"
        className="bg-[#F6F9FC] border-t border-[#e5e7eb]/70"
      >
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14 gap-8"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-16 lg:py-20 gap-10"
          } flex flex-col items-start`}
        >
          {/* Openings Header + General Application CTA */}
          <div className="w-full flex flex-col items-start gap-3.5 max-w-[68ch]">
            <h2
              className={`${
                m
                  ? "text-[28px] leading-[35px]"
                  : "text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px]"
              } font-bold tracking-[-0.02em] text-[#056C69]`}
            >
              Current Openings
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[26px] sm:leading-[28px] font-normal text-[#4B5563]">
              We are currently hiring across regulatory, infrastructure,
              operations, and market development.
            </p>
            <div className={m ? "w-full pt-1" : "pt-1"}>
              <DCarbonButton
                variant="secondary"
                size="md"
                fullWidth={m}
                onClick={() => openApplication("General Application")}
              >
                General Application
              </DCarbonButton>
            </div>
          </div>

          {/* 2-Column Job Cards Grid (balanced proportional card height) */}
          <div
            className={`w-full grid ${
              m ? "grid-cols-1 gap-5" : "grid-cols-1 lg:grid-cols-2 gap-6"
            } items-stretch`}
          >
            {visibleJobs.map((job) => {
              const isSelected = selectedJobId === job.id;
              return (
                <div
                  key={job.id}
                  onClick={() => {
                    setSelectedJobId(job.id);
                    onSelectJob(job.id);
                  }}
                  className={`group rounded-[12px] bg-white ${
                    m ? "p-5 min-h-0" : "p-5 sm:p-6 min-h-[208px]"
                  } flex flex-col justify-between gap-5 border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "border-[#056C69] shadow-[0_6px_20px_rgba(5,108,105,0.10)]"
                      : "border-[#E5EBF0] hover:border-[#056C69] hover:shadow-[0_6px_20px_rgba(1,36,68,0.08)]"
                  }`}
                >
                  <div className="flex flex-col items-start gap-2.5">
                    <h3 className="text-[19px] sm:text-[20px] leading-[26px] sm:leading-[28px] font-semibold text-[#012444] group-hover:text-[#056C69] transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-[15px] leading-[24px] font-normal text-[#4B5563]">
                      {job.summary}
                    </p>
                  </div>

                  {/* Metadata + Apply Now Row */}
                  <div className="w-full flex flex-wrap items-center justify-between gap-4 pt-1">
                    <div className="flex flex-wrap items-center gap-2.5 text-[14px] leading-[20px] font-medium text-[#056C69]">
                      <span className="inline-flex items-center gap-1.5">
                        <MatLocationOn className="w-4 h-4 shrink-0" />
                        <span>{job.location}</span>
                      </span>
                      <span className="font-bold" aria-hidden="true">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MatWork className="w-4 h-4 shrink-0" />
                        <span>{job.type}</span>
                      </span>
                    </div>

                    <DCarbonButton
                      variant="secondary"
                      size="sm"
                      fullWidth={m}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedJobId(job.id);
                        onSelectJob(job.id);
                      }}
                    >
                      Apply Now
                    </DCarbonButton>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Uniform Pagination Bar */}
          <DCarbonPagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>

      {/* Interactive Role Application Modal */}
      <AnimatePresence>
        {applyTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setApplyTarget(null)}
            className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-white text-[#1E1E1E] p-6 sm:p-7 space-y-5 shadow-2xl border border-[#e5e7eb]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-[#039994]/15 text-[#056C69] text-[12px] font-semibold tracking-wider uppercase">
                    DCARBON CAREERS
                  </span>
                  <h3 className="text-[20px] sm:text-[22px] font-bold text-[#012444] leading-snug">
                    {applyTarget}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setApplyTarget(null)}
                  aria-label="Close application modal"
                  className="p-1.5 rounded-full hover:bg-[#f3f4f6] text-[#595959] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submitted ? (
                <div className="py-4 space-y-4 text-center">
                  <CheckCircle2 className="w-11 h-11 text-[#056C69] mx-auto" />
                  <div className="space-y-1.5">
                    <div className="text-[18px] font-bold text-[#012444]">
                      Interest Received
                    </div>
                    <p className="text-[14.5px] leading-[22px] text-[#4B5563]">
                      Thanks{applicantName ? `, ${applicantName}` : ""}! In the
                      live DCarbon portal, our hiring team follows up securely
                      by email to request your resume and schedule an initial
                      conversation.
                    </p>
                  </div>
                  <DCarbonButton
                    variant="primary"
                    size="sm"
                    showArrow={false}
                    onClick={() => setApplyTarget(null)}
                  >
                    Back to Openings
                  </DCarbonButton>
                </div>
              ) : (
                <form onSubmit={handleSubmitApplication} className="space-y-4">
                  <p className="text-[14.5px] leading-[22px] text-[#4B5563]">
                    Introduce yourself below. Our hiring team reviews every
                    submission directly and follows up by email for resumes and
                    supporting materials.
                  </p>

                  <div className="space-y-1.5">
                    <label className="text-[13.5px] font-medium text-[#012444] block">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Jordan Rivera"
                      className="w-full h-11 px-3.5 rounded-[8px] border border-[#cbd5e1] text-[15px] focus:border-[#056C69] focus:ring-2 focus:ring-[#056C69]/15 outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[13.5px] font-medium text-[#012444] block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="jordan@example.com"
                      className="w-full h-11 px-3.5 rounded-[8px] border border-[#cbd5e1] text-[15px] focus:border-[#056C69] focus:ring-2 focus:ring-[#056C69]/15 outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[13.5px] font-medium text-[#012444] block">
                      Background &amp; Interest
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={applicantNote}
                      onChange={(e) => setApplicantNote(e.target.value)}
                      placeholder="Share a brief note on your experience and why DCarbon excites you..."
                      className="w-full p-3.5 rounded-[8px] border border-[#cbd5e1] text-[15px] focus:border-[#056C69] focus:ring-2 focus:ring-[#056C69]/15 outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-4">
                    <DCarbonButton
                      variant="tertiary"
                      size="sm"
                      showArrow={false}
                      onClick={() => setApplyTarget(null)}
                    >
                      Cancel
                    </DCarbonButton>
                    <DCarbonButton variant="primary" size="sm" type="submit">
                      Submit Interest
                    </DCarbonButton>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
