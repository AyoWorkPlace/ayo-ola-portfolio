"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  DCarbonButton,
  DCarbonFilterPills,
  DCarbonPagination,
} from "./DCarbonButton";
import { PRESS_RELEASES, type PressCategory } from "./pressData";
import { MatCalendarToday } from "./MaterialIcons";

const ABOUT_SLIDES = [
  {
    src: "/projects/rec-website/careers/standards.jpg",
    alt: "DCarbon leadership and analysts reviewing verified California solar telemetry",
  },
  {
    src: "/projects/rec-website/careers/why-growth.jpg",
    alt: "DCarbon Solutions team collaborating in California",
  },
  {
    src: "/projects/rec-website/careers/why-vision.jpg",
    alt: "Distributed California solar microgrid and clean-energy infrastructure",
  },
] as const;

const ABOUT_ROTATE_MS = 5000;

const CATEGORIES: PressCategory[] = [
  "All Categories",
  "Solar Owners",
  "Industry Partners",
  "REC Buyers",
];

interface DCarbonMediaCenterProps {
  forceMobile?: boolean;
  onSelectRelease: (releaseId: string) => void;
  onNotify: (msg: string) => void;
}

export function DCarbonMediaCenter({
  forceMobile = false,
  onSelectRelease,
  onNotify,
}: DCarbonMediaCenterProps) {
  const m = forceMobile;
  const aboutRef = useRef<HTMLElement>(null);
  const elapsedRef = useRef(0);
  const [aboutSlide, setAboutSlide] = useState(0);
  const [aboutProgress, setAboutProgress] = useState(0);
  const [aboutInView, setAboutInView] = useState(false);
  const [aboutHeld, setAboutHeld] = useState(false);

  const [selectedCategory, setSelectedCategory] =
    useState<PressCategory>("All Categories");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (!aboutRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setAboutInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(aboutRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!aboutHeld) return;
    const release = () => setAboutHeld(false);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, [aboutHeld]);

  useEffect(() => {
    if (!aboutInView || aboutHeld) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTs, 100);
      lastTs = now;
      elapsedRef.current += dt;

      if (elapsedRef.current >= ABOUT_ROTATE_MS) {
        elapsedRef.current = 0;
        setAboutProgress(0);
        setAboutSlide((prev) => (prev + 1) % ABOUT_SLIDES.length);
        return;
      }

      setAboutProgress(
        Math.min((elapsedRef.current / ABOUT_ROTATE_MS) * 100, 100)
      );
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [aboutInView, aboutHeld, aboutSlide]);

  const advanceAboutSlide = () => {
    elapsedRef.current = 0;
    setAboutProgress(0);
    setAboutSlide((prev) => (prev + 1) % ABOUT_SLIDES.length);
  };

  const filteredReleases = useMemo(() => {
    if (selectedCategory === "All Categories") return PRESS_RELEASES;
    return PRESS_RELEASES.filter((r) => r.category === selectedCategory);
  }, [selectedCategory]);

  const perPage = 4;
  const totalPages = Math.max(1, Math.ceil(filteredReleases.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const visibleReleases = filteredReleases.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  return (
    <div className="w-full bg-white text-[#1E1E1E]">
      {/* ================================================================
          01 / MEDIA CENTER HERO (620fr Copy + 620fr Digital Network Visual)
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
                : "grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-10 items-center"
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
                DCarbon Media Center &amp; Press
              </h1>
              <p
                className={`${
                  m
                    ? "text-[15.5px] leading-[24px]"
                    : "text-[16.5px] sm:text-[18px] leading-[27px] sm:leading-[29px]"
                } font-normal text-[#4B5563] max-w-[54ch]`}
              >
                Official announcements, California clean-energy market
                milestones, press resources, and executive perspectives from
                DCarbon Solutions.
              </p>
            </div>

            {/* Right Visual (Digital Renewable Energy Network) */}
            <div
              className={`w-full ${
                m ? "h-[240px]" : "h-[320px] sm:h-[400px]"
              } rounded-[12px] overflow-hidden bg-[#4C78A8] shadow-md`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/rec-website/media-center/hero-network.jpg"
                alt="California distributed solar renewable energy digital network"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          02 / ABOUT DCARBON SOLUTIONS (612fr Photo + Progress Track | 612fr Copy)
      ================================================================ */}
      <section
        ref={aboutRef}
        onPointerDown={() => setAboutHeld(true)}
        className="bg-white border-t border-[#e5e7eb]/60 select-none"
      >
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-12"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-14 lg:py-20"
          }`}
        >
          <div
            className={`grid ${
              m
                ? "grid-cols-1 gap-8"
                : "grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center"
            }`}
          >
            {/* Left Auto-Advancing Photo + Progress Bar (gap 16px) */}
            <div className="w-full flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={advanceAboutSlide}
                aria-label="Next DCarbon gallery photo"
                className={`relative w-full ${
                  m ? "h-[240px]" : "h-[300px] sm:h-[384px]"
                } rounded-[12px] overflow-hidden bg-[#4C78A8] cursor-pointer shadow-sm block`}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={ABOUT_SLIDES[aboutSlide].src}
                    src={ABOUT_SLIDES[aboutSlide].src}
                    alt={ABOUT_SLIDES[aboutSlide].alt}
                    initial={{ opacity: 0.25, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                </AnimatePresence>
              </button>

              {/* Exact Figma Image Progress Track (rgba(0,180,174,0.24) + #056C69 fill) */}
              <div
                onClick={advanceAboutSlide}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    advanceAboutSlide();
                  }
                }}
                aria-label="Advance gallery slide"
                className="relative w-full h-1 rounded-full overflow-hidden cursor-pointer"
                style={{ backgroundColor: "rgba(0, 180, 174, 0.24)" }}
              >
                <span
                  className="absolute inset-y-0 left-0 bg-[#056C69] rounded-full block"
                  style={{
                    width: `${
                      ((aboutSlide + aboutProgress / 100) /
                        ABOUT_SLIDES.length) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* Right About Copy */}
            <div className="flex flex-col items-start gap-4 max-w-[64ch]">
              <h2 className="text-[24px] sm:text-[26px] leading-[32px] font-semibold text-[#056C69]">
                About DCarbon Solutions
              </h2>
              <div className="flex flex-col gap-4 text-[15.5px] sm:text-[16px] leading-[26px] font-normal text-[#4B5563]">
                <p>
                  DCarbon Solutions is a California-based climate-fintech and
                  renewable energy infrastructure company unlocking the hidden
                  value of Tradeable Renewable Energy Certificates (TRECs) for
                  distributed solar owners, industry partners, and institutional
                  clean-energy buyers.
                </p>
                <p>
                  Through automated utility meter integrations (InstaPull),
                  turn-key CEC RPS eligibility filings, and Qualified Reporting
                  Entity (QRE) WREGIS management, DCarbon eliminates upfront
                  certification barriers so residential and commercial solar
                  systems earn transparent, recurring quarterly revenue without
                  modifying utility plans or NEM credits.
                </p>
                <p>
                  Registered with CEC, WREGIS, and WECC, DCarbon connects
                  thousands of local solar rooftops directly to California
                  utilities, CCAs, brokers, and RE100 corporations pursuing
                  verifiable, community-backed decarbonization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          03 / PRESS RELEASES SECTION (#F6F9FC, Category Filters + Rows + Pagination)
      ================================================================ */}
      <section className="bg-[#F6F9FC] border-y border-[#e5e7eb]/70">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14 gap-8"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-14 lg:py-20 gap-10"
          } flex flex-col items-start`}
        >
          {/* Press Header & Unified Category Filter Pills */}
          <div className="w-full flex flex-col items-start gap-5 sm:gap-6">
            <h2
              className={`${
                m
                  ? "text-[28px] leading-[35px]"
                  : "text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px]"
              } font-bold tracking-[-0.02em] text-[#056C69]`}
            >
              Press Releases
            </h2>

            <DCarbonFilterPills
              categories={CATEGORIES}
              selected={selectedCategory}
              onSelect={(cat) => {
                setSelectedCategory(cat);
                setCurrentPage(1);
              }}
            />
          </div>

          {/* Press Release List (768fr content / 472fr photo, balanced row proportions) */}
          <div className="w-full flex flex-col gap-9">
            {visibleReleases.map((release) => (
              <article
                key={release.id}
                className={`w-full grid ${
                  m
                    ? "grid-cols-1 gap-5"
                    : "grid-cols-1 lg:grid-cols-[768fr_472fr] gap-6 lg:gap-10 items-center"
                }`}
              >
                {/* Left Content */}
                <div className="flex flex-col items-start">
                  {/* Metadata Row: Category Tag + Calendar Date */}
                  <div className="w-full flex flex-wrap items-center gap-4 sm:gap-6">
                    <div
                      className="h-8 pr-5 inline-flex items-center gap-4"
                      style={{ backgroundColor: "rgba(3, 153, 148, 0.16)" }}
                    >
                      <span className="w-1 h-8 bg-[#056C69] rounded-r-[4px] block shrink-0" />
                      <span className="text-[13.5px] leading-[18px] font-semibold text-[#056C69]">
                        {release.category}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-2 text-[14px] leading-[20px] font-medium text-[#4B5563]">
                      <MatCalendarToday className="w-4 h-4 text-[#056C69] shrink-0" />
                      <span>{release.date}</span>
                    </span>
                  </div>

                  {/* Summary Block */}
                  <div
                    className={`w-full flex flex-col items-start gap-3 ${
                      m ? "py-4 px-1" : "py-4 px-5 sm:px-6"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectRelease(release.id)}
                      className="text-left group cursor-pointer"
                    >
                      <h3 className="text-[19px] sm:text-[21px] leading-[26px] sm:leading-[29px] font-semibold text-[#012444] group-hover:text-[#056C69] transition-colors">
                        {release.headline}
                      </h3>
                    </button>

                    <p className="text-[15px] sm:text-[15.5px] leading-[24px] sm:leading-[25px] font-normal text-[#4B5563] max-w-[64ch]">
                      {release.excerpt}
                    </p>

                    <DCarbonButton
                      variant="tertiary"
                      size="sm"
                      onClick={() => onSelectRelease(release.id)}
                    >
                      Read More
                    </DCarbonButton>
                  </div>
                </div>

                {/* Right Editorial Photo (Balanced 232px height, rounded 12px) */}
                <button
                  type="button"
                  onClick={() => onSelectRelease(release.id)}
                  aria-label={`Read press release: ${release.headline}`}
                  className={`group relative w-full ${
                    m ? "h-[200px]" : "h-[216px] sm:h-[232px]"
                  } rounded-[12px] overflow-hidden bg-[#4C78A8] cursor-pointer shadow-xs block`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={release.image}
                    alt={release.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </button>
              </article>
            ))}
          </div>

          {/* Uniform Pagination Bar */}
          <DCarbonPagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>

      {/* ================================================================
          04 / LEADERSHIP QUOTE SECTION (Centered 783px, #00B4AE Pill Track + Phillip Kopp)
      ================================================================ */}
      <section className="bg-white">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-16 lg:py-20"
          } flex flex-col items-center`}
        >
          <div
            className={`w-full max-w-[783px] flex flex-row items-start ${
              m ? "gap-5" : "gap-8 sm:gap-10"
            }`}
          >
            {/* Left Vertical Accent Track with 72px #00B4AE Pill */}
            <div className="relative w-2 self-stretch shrink-0 flex items-center">
              <span className="w-2 h-[72px] rounded-full bg-[#00B4AE] block" />
            </div>

            {/* Right Quote & Attribution */}
            <div className="flex-1 flex flex-col items-start gap-3">
              {/* Opening Double Quote Glyph (#012444) */}
              <svg
                width="28"
                height="22"
                viewBox="0 0 28 22"
                fill="none"
                aria-hidden="true"
                className="text-[#012444] shrink-0"
              >
                <path
                  d="M11.6 0.8L8.4 10.6C10.9 11.4 12.6 13.5 12.6 16.2C12.6 19.3 10.2 21.6 6.8 21.6C3.2 21.6 0.6 18.8 0.6 14.8C0.6 12.5 1.3 10.1 2.7 7.6L6.6 0.8H11.6ZM26.6 0.8L23.4 10.6C25.9 11.4 27.6 13.5 27.6 16.2C27.6 19.3 25.2 21.6 21.8 21.6C18.2 21.6 15.6 18.8 15.6 14.8C15.6 12.5 16.3 10.1 17.7 7.6L21.6 0.8H26.6Z"
                  fill="currentColor"
                />
              </svg>

              <blockquote className="text-[17px] sm:text-[18.5px] leading-[27px] sm:leading-[29px] font-medium text-[#4B5563]">
                &ldquo;Distributed solar owners generate some of the highest-impact
                clean electricity on the grid, yet their environmental attributes
                have historically gone unmonetized. DCarbon exists to return that
                verified value directly to the families, businesses, and partners
                building a cleaner grid.&rdquo;
              </blockquote>

              {/* Attribution Row (56px Circular #056C69 Portrait + Name & Title) */}
              <div className="flex items-center gap-3.5 pt-2">
                <div className="w-14 h-14 rounded-full bg-[#056C69] overflow-hidden shrink-0 border border-[#00B4AE]/30">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/rec-website/Team%20headshot/Phillip%20Kopp%20portrait.svg"
                    alt="Phillip Kopp"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col items-start gap-0.5">
                  <span className="text-[17px] sm:text-[18px] leading-[22px] font-semibold text-[#013331]">
                    Phillip Kopp
                  </span>
                  <span className="text-[14px] leading-[18px] font-normal text-[#013331]/80">
                    President &amp; Chairman
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          05 / MEDIA CONTACT SECTION (#056C69, Exact Figma Spec)
      ================================================================ */}
      <section className="bg-[#056C69] text-[#E5E7EB]">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14 gap-4"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-14 lg:py-20 gap-4"
          } flex flex-col items-start`}
        >
          <h2 className="text-[22px] sm:text-[24px] leading-[29px] font-bold text-[#E5E7EB]">
            Media &amp; Press Contacts
          </h2>

          <div
            className={`w-full grid ${
              m ? "grid-cols-1 gap-6" : "grid-cols-1 lg:grid-cols-2 gap-8"
            } items-start`}
          >
            {/* Left Column: Press & Compliance Emails (gap 16px, 0px label-to-email gap) */}
            <div className="flex flex-col items-start gap-4">
              <div className="flex flex-col items-start">
                <span className="text-[18px] leading-[28px] font-bold text-[#E5E7EB]">
                  Press &amp; Media Inquiries
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onNotify("press@dcarbon.solutions copied (preview mode)")
                  }
                  className="text-[16px] leading-[24px] font-normal text-[#E5E7EB] hover:text-[#FFDF22] transition-colors cursor-pointer"
                >
                  press@dcarbon.solutions
                </button>
              </div>

              <div className="flex flex-col items-start">
                <span className="text-[18px] leading-[28px] font-bold text-[#E5E7EB]">
                  Compliance &amp; Regulatory Inquiries
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onNotify(
                      "compliance@dcarbon.solutions copied (preview mode)"
                    )
                  }
                  className="text-[16px] leading-[24px] font-normal text-[#E5E7EB] hover:text-[#FFDF22] transition-colors cursor-pointer"
                >
                  compliance@dcarbon.solutions
                </button>
              </div>
            </div>

            {/* Right Column: Leadership Interviews (18px/28px label + 16px/24px description) */}
            <div className="flex flex-col items-start">
              <span className="text-[18px] leading-[28px] font-semibold text-[#E5E7EB]">
                Leadership Interviews
              </span>
              <p className="text-[16px] leading-[24px] font-normal text-[#E5E7EB]">
                To arrange an executive interview with Phillip Kopp, Corban
                Lester, or our Technical Advisory Board—or to request media kit
                assets and California REC market data—reach out to our press
                desk directly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
