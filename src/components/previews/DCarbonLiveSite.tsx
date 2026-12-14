"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Menu,
  Search,
  ShieldCheck,
  Sun,
  Users,
  X,
} from "lucide-react";

export type DCarbonPage =
  | "home"
  | "solar-owners"
  | "about"
  | "help"
  | "careers";

interface DCarbonLiveSiteProps {
  interactive?: boolean;
  viewMode?: "desktop" | "mobile";
  initialPage?: DCarbonPage;
  onPageChange?: (page: DCarbonPage) => void;
}

const TEAM_MEMBERS = [
  {
    name: "Phillip Kopp",
    role: "President, Chairman",
    bio: "Entrepreneur with a passion for the planet, multiple exits in energy technology and software, and 15 US patents.",
    initials: "PK",
    accent: "linear-gradient(155deg, #00B4AE 0%, #056C69 58%, #A3D94B 100%)",
  },
  {
    name: "Corban Lester",
    role: "Sr. Director, Renewable Energy & Sustainability",
    bio: "Energy and sustainability leader with 15+ years delivering clean-energy programs to utilities and corporations.",
    initials: "CL",
    accent: "linear-gradient(155deg, #039994 0%, #013331 65%, #4C78A8 100%)",
  },
  {
    name: "Himanshu Shukla",
    role: "Director of Operations",
    bio: "Oversees California RPS compliance workflows, automated utility verification, and reliable REC registry issuance.",
    initials: "HS",
    accent: "linear-gradient(155deg, #056C69 0%, #012444 65%, #00B4AE 100%)",
  },
  {
    name: "Nicholas Lee",
    role: "Board Member",
    bio: "Guides market governance, institutional buyer relationships, and long-term infrastructure strategy.",
    initials: "NL",
    accent: "linear-gradient(155deg, #013331 0%, #056C69 55%, #FFB300 100%)",
  },
];

const HELP_GUIDES = [
  {
    category: "Solar Owners",
    title: "Regulatory & Compliance",
    summary:
      "Documentation required to qualify your California solar facility for WREGIS-registered Renewable Energy Certificate issuance.",
  },
  {
    category: "Industry Partners",
    title: "Technical Integrations (The Data Engine)",
    summary:
      "Automated utility data connections that verify generation without manual spreadsheets or estimation models.",
  },
  {
    category: "REC Buyers",
    title: "Financials & Referrals",
    summary:
      "How verified solar generation converts into certified TRECs and distributes revenue transparently on schedule.",
  },
  {
    category: "Solar Owners",
    title: "Track Your Payout Schedule",
    summary:
      "Understand quarterly verification cycles, direct deposit setup, and statement transparency with zero upfront fees.",
  },
];

const HIRING_STEPS = [
  {
    n: "1",
    title: "Application Review",
    body: "Our team evaluates your experience, technical background, and alignment with DCarbon Solutions' regulatory and infrastructure standards.",
  },
  {
    n: "2",
    title: "Initial Screening",
    body: "A structured conversation to understand your expertise, collaborative approach, and interest in regulated clean-energy markets.",
  },
  {
    n: "3",
    title: "Technical / Functional Assessment",
    body: "Role-specific evaluation assessing problem-solving ability, domain rigor, and attention to compliance or system integrity.",
  },
  {
    n: "4",
    title: "Leadership Interview",
    body: "Discussion with senior leadership focused on accountability, communication, and alignment with DCarbon Solutions' governance standards.",
  },
  {
    n: "5",
    title: "Offer & Onboarding",
    body: "Formal offer and structured onboarding designed for clarity, compliance readiness, and operational alignment from day one.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Is there any upfront cost for solar owners to join DCarbon?",
    a: "No. DCarbon unlocks certified Tradeable Renewable Energy Certificates (TRECs) from eligible solar installations with zero upfront cost.",
  },
  {
    q: "Does enrolling affect my existing solar net-metering setup?",
    a: "No—your physical electricity generation and utility savings remain untouched. TRECs represent the verified environmental attribute of your clean energy.",
  },
  {
    q: "How are certificates verified for California RPS & Green-e buyers?",
    a: "Generation data is verified through automated utility connections and registered through WREGIS for full monthly vintage traceability.",
  },
];

export function DCarbonLiveSite({
  interactive = false,
  viewMode = "desktop",
  initialPage = "home",
  onPageChange,
}: DCarbonLiveSiteProps) {
  const [page, setPage] = useState<DCarbonPage>(initialPage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [expandedTeam, setExpandedTeam] = useState(0);
  const [helpQuery, setHelpQuery] = useState("");
  const [helpCategory, setHelpCategory] = useState("All Categories");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const isMobile = viewMode === "mobile";

  const navigate = (next: DCarbonPage) => {
    setPage(next);
    setMobileMenuOpen(false);
    setResourcesOpen(false);
    onPageChange?.(next);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const filteredGuides = useMemo(() => {
    return HELP_GUIDES.filter((g) => {
      const catMatch =
        helpCategory === "All Categories" || g.category === helpCategory;
      const q = helpQuery.trim().toLowerCase();
      const textMatch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [helpCategory, helpQuery]);

  return (
    <div
      ref={scrollContainerRef}
      className={`w-full h-full bg-[#ffffff] text-[#013331] ${
        interactive
          ? "overflow-y-auto"
          : "overflow-hidden pointer-events-none select-none"
      }`}
      style={{ fontFamily: "var(--font-sans), -apple-system, sans-serif" }}
    >
      {/* =======================================================
          DCARBON NAVBAR (Strictly internal navigation — zero external URLs)
      ======================================================= */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#e5e7eb]">
        <div
          className={`mx-auto ${
            isMobile ? "px-4 h-14" : "max-w-[1160px] px-6 h-16"
          } flex items-center justify-between gap-4`}
        >
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => navigate("home")}
            className="flex items-center gap-2 cursor-pointer text-left"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#056C69] text-white font-bold text-sm">
              D
            </span>
            <div className="leading-none">
              <div className="font-bold text-sm tracking-[-0.03em] text-[#013331]">
                DCarbon
              </div>
              <div className="text-[8px] font-semibold tracking-[0.14em] uppercase text-[#039994]">
                SOLUTIONS
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          {!isMobile ? (
            <>
              <nav className="flex items-center gap-6 text-[13.5px] font-medium text-[#374151]">
                <button
                  type="button"
                  onClick={() => navigate("solar-owners")}
                  className={`cursor-pointer transition-colors hover:text-[#056C69] ${
                    page === "solar-owners" ? "text-[#056C69] font-semibold" : ""
                  }`}
                >
                  Solar Owners
                </button>
                <button
                  type="button"
                  onClick={() => navigate("about")}
                  className={`cursor-pointer transition-colors hover:text-[#056C69] ${
                    page === "about" ? "text-[#056C69] font-semibold" : ""
                  }`}
                >
                  About &amp; Team
                </button>
                <button
                  type="button"
                  onClick={() => navigate("help")}
                  className={`cursor-pointer transition-colors hover:text-[#056C69] ${
                    page === "help" ? "text-[#056C69] font-semibold" : ""
                  }`}
                >
                  Help Center
                </button>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setResourcesOpen((o) => !o)}
                    className={`inline-flex items-center gap-1 cursor-pointer transition-colors hover:text-[#056C69] ${
                      page === "careers" ? "text-[#056C69] font-semibold" : ""
                    }`}
                  >
                    <span>Resources</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  {resourcesOpen && (
                    <div className="absolute right-0 mt-2 w-44 rounded-xl border border-[#e5e7eb] bg-white shadow-lg p-1.5 z-40">
                      <button
                        type="button"
                        onClick={() => navigate("help")}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-[#f0fdfa] hover:text-[#056C69] cursor-pointer"
                      >
                        Help Center &amp; Guides
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate("careers")}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-[#f0fdfa] hover:text-[#056C69] cursor-pointer"
                      >
                        Careers &amp; Hiring
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate("about")}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-[#f0fdfa] hover:text-[#056C69] cursor-pointer"
                      >
                        Leadership &amp; Pillars
                      </button>
                    </div>
                  )}
                </div>
              </nav>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("help")}
                  className="text-[13px] font-medium text-[#374151] underline underline-offset-4 hover:text-[#056C69] cursor-pointer"
                >
                  FAQ
                </button>
                <button
                  type="button"
                  onClick={() => navigate("solar-owners")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#056C69] text-white text-[13px] font-medium hover:bg-[#045855] transition-colors cursor-pointer"
                >
                  <span>Get Started Free</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle DCarbon mobile menu"
              className="p-2 rounded-lg border border-[#e5e7eb] text-[#013331] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Mobile Dropdown Drawer */}
        {isMobile && mobileMenuOpen && (
          <div className="border-t border-[#e5e7eb] bg-white px-4 py-3 space-y-1.5">
            {(
              [
                { id: "home", label: "Home" },
                { id: "solar-owners", label: "Solar Owners" },
                { id: "about", label: "About & Leadership Team" },
                { id: "help", label: "Help Center" },
                { id: "careers", label: "Careers & Hiring Process" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium cursor-pointer ${
                  page === item.id
                    ? "bg-[#056C69]/10 text-[#056C69]"
                    : "text-[#374151]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* =======================================================
          PAGE 1: HOME
      ======================================================= */}
      {page === "home" && (
        <div>
          {/* Hero Section */}
          <section
            className={`mx-auto ${
              isMobile ? "px-4 py-8" : "max-w-[1160px] px-6 py-14"
            }`}
          >
            <div
              className={`grid ${
                isMobile ? "grid-cols-1 gap-7" : "grid-cols-12 gap-10 items-center"
              }`}
            >
              <div className={isMobile ? "space-y-4" : "col-span-6 space-y-6"}>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#056C69]/10 text-[#056C69] text-[11px] font-semibold tracking-wide uppercase">
                  <Sun className="w-3.5 h-3.5 text-[#FFB300]" />
                  California RPS &amp; Green-e Certified TRECs
                </span>

                <h1
                  className={`${
                    isMobile ? "text-3xl" : "text-5xl"
                  } font-bold tracking-[-0.03em] leading-[1.08] text-[#013331]`}
                >
                  Unlock the Full Value of Your Solar Energy
                </h1>

                <p className="text-[15px] leading-[1.6] text-[#595959]">
                  DCarbon uncovers the hidden value of certified Tradeable
                  Renewable Energy Certificates (TRECs) from your solar system
                  with no upfront cost. Increase the ROI of your existing system
                  while leading the way towards a 100% renewable energy grid.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate("solar-owners")}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#056C69] text-white text-sm font-medium hover:bg-[#045855] transition-colors cursor-pointer"
                  >
                    <span>Get Started Free</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("help")}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#056C69] text-[#056C69] text-sm font-medium hover:bg-[#056C69]/5 transition-colors cursor-pointer"
                  >
                    <span>Explore How It Works</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Authentic DCarbon Hero Composition Preview */}
              <div className={isMobile ? "" : "col-span-6"}>
                <div className="rounded-2xl border border-[#e5e7eb] overflow-hidden shadow-lg bg-[#f8fbfb]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/rec-website/web/dcarbon-home-hero.jpg"
                    alt="DCarbon Solutions Home Hero Composition"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Partner Trust Bar */}
          <section className="bg-[#f4f8fb] border-y border-[#e5e7eb] py-6 px-4">
            <div className="mx-auto max-w-[1160px] text-center space-y-3">
              <div className="text-xs font-medium text-[#4C78A8] tracking-wide">
                ⌜ Get more from your solar! ⌟
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-bold tracking-tight text-[#374151]/75">
                <span>Plugitin SOLAR</span>
                <span>MAVERICKS MICROGRIDS</span>
                <span>SunGreen SYSTEMS</span>
                <span>Watthub</span>
                <span>Synergy</span>
              </div>
            </div>
          </section>

          {/* Fixed Buyer & Audience Cards (Replaces the unfinished #4C78A8 blue placeholders!) */}
          <section
            className={`mx-auto ${
              isMobile ? "px-4 py-10" : "max-w-[1160px] px-6 py-14"
            } space-y-6`}
          >
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#056C69]">
                DCarbon Premium RPS RECs
              </div>
              <h2
                className={`${
                  isMobile ? "text-2xl" : "text-3xl"
                } font-bold tracking-[-0.025em] text-[#013331]`}
              >
                Built for Solar Owners, Partners &amp; Corporate REC Buyers
              </h2>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "CEC RPS Eligible",
                  "WREGIS Registered",
                  "Monthly Vintage",
                  "Small-Scale Solar Origin",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="px-2.5 py-1 rounded text-[11px] font-medium bg-[#056C69]/10 text-[#056C69]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`grid ${
                isMobile ? "grid-cols-1" : "grid-cols-3"
              } gap-5`}
            >
              {[
                {
                  title: "REC & Energy Brokers",
                  desc: "Access newly aggregated, WREGIS-verified distributed solar supply with transparent monthly vintages.",
                  cta: "Explore Supply",
                  icon: <FileCheck2 className="w-6 h-6 text-white" />,
                  grad: "linear-gradient(135deg, #013331 0%, #056C69 100%)",
                  target: "help" as DCarbonPage,
                },
                {
                  title: "Corporate Energy Managers",
                  desc: "Meet RE100, SBTi, and Scope 2 decarbonization mandates with Green-e certified, location-matched RECs.",
                  cta: "Explore Programs",
                  icon: <Building2 className="w-6 h-6 text-white" />,
                  grad: "linear-gradient(135deg, #056C69 0%, #039994 100%)",
                  target: "about" as DCarbonPage,
                },
                {
                  title: "CA Utilities & CCAs",
                  desc: "Source RPS-eligible book-and-claim compliance certificates while supporting distributed community solar.",
                  cta: "Partner With Us",
                  icon: <ShieldCheck className="w-6 h-6 text-white" />,
                  grad: "linear-gradient(135deg, #012444 0%, #4C78A8 100%)",
                  target: "careers" as DCarbonPage,
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-[#e5e7eb] overflow-hidden bg-white shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="h-28 p-5 flex items-end justify-between"
                      style={{ backgroundImage: card.grad }}
                    >
                      <span className="p-2.5 rounded-lg bg-white/15 backdrop-blur-sm">
                        {card.icon}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">
                        CA RPS · 2027
                      </span>
                    </div>
                    <div className="p-5 space-y-2">
                      <h3 className="text-base font-bold text-[#013331]">
                        {card.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#595959]">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 py-3.5 border-t border-dashed border-[#e5e7eb]">
                    <button
                      type="button"
                      onClick={() => navigate(card.target)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#013331] hover:text-[#056C69] cursor-pointer"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =======================================================
          PAGE 2: SOLAR OWNERS
      ======================================================= */}
      {page === "solar-owners" && (
        <section
          className={`mx-auto ${
            isMobile ? "px-4 py-8" : "max-w-[1040px] px-6 py-12"
          } space-y-10`}
        >
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#056C69]">
              For Residential &amp; Commercial Solar Owners
            </span>
            <h1
              className={`${
                isMobile ? "text-2xl" : "text-4xl"
              } font-bold tracking-[-0.03em] text-[#013331]`}
            >
              Earn Verified Clean-Energy Income From Your Existing Panels
            </h1>
            <p className="text-sm leading-relaxed text-[#595959]">
              You already invested in solar. DCarbon handles regulatory
              registration, utility data verification, and REC market placement
              so you earn recurring revenue with zero paperwork.
            </p>
          </div>

          <div
            className={`grid ${isMobile ? "grid-cols-1" : "grid-cols-3"} gap-4`}
          >
            {[
              {
                step: "01",
                title: "Connect Your Utility Data",
                text: "Authorize automated meter reads in minutes—no spreadsheets or manual monthly uploads.",
              },
              {
                step: "02",
                title: "Automated WREGIS Verification",
                text: "Verified generation converts automatically into compliant, auditable California TRECs.",
              },
              {
                step: "03",
                title: "Predictable Payouts",
                text: "Certificates are sold through DCarbon's marketplace with transparent revenue distribution.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="p-5 rounded-xl border border-[#e5e7eb] bg-[#fafdfd] space-y-2"
              >
                <div className="text-xs font-bold text-[#056C69]">{s.step}</div>
                <h3 className="text-sm font-bold text-[#013331]">{s.title}</h3>
                <p className="text-xs leading-relaxed text-[#595959]">
                  {s.text}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive FAQ */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#013331]">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[#e5e7eb] border border-[#e5e7eb] rounded-xl overflow-hidden">
              {FAQ_ITEMS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q} className="bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-sm font-semibold text-[#013331] cursor-pointer"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#056C69] transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-5 pb-4 text-xs leading-relaxed text-[#595959]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =======================================================
          PAGE 3: ABOUT & TEAM (Interactive Expanding Portrait Strip!)
      ======================================================= */}
      {page === "about" && (
        <section
          className={`mx-auto ${
            isMobile ? "px-4 py-8" : "max-w-[1120px] px-6 py-12"
          } space-y-12`}
        >
          <div
            className={`grid ${
              isMobile ? "grid-cols-1 gap-6" : "grid-cols-12 gap-8 items-center"
            }`}
          >
            <div className={isMobile ? "space-y-3" : "col-span-5 space-y-4"}>
              <h1
                className={`${
                  isMobile ? "text-2xl" : "text-4xl"
                } font-bold tracking-[-0.03em] leading-tight text-[#013331]`}
              >
                The Team Powering Verified Solar Revenue
              </h1>
              <p className="text-sm leading-relaxed text-[#039994]">
                DCarbon Solutions is led by experienced professionals across
                energy markets, regulatory compliance, and technology
                infrastructure—building a trusted Renewable Energy Certificate
                marketplace aligned with California standards.
              </p>
              <p className="text-[11px] text-[#626060]">
                Click any leadership card to expand their profile.
              </p>
            </div>

            {/* Interactive Expanding Leadership Strip (Matching Desktop - 73!) */}
            <div
              className={`${
                isMobile ? "flex flex-col gap-2.5" : "col-span-7 flex gap-2.5 h-[290px]"
              }`}
            >
              {TEAM_MEMBERS.map((member, idx) => {
                const active = expandedTeam === idx;
                return (
                  <button
                    key={member.name}
                    type="button"
                    onClick={() => setExpandedTeam(idx)}
                    style={{ backgroundImage: member.accent }}
                    className={`relative rounded-xl overflow-hidden text-left text-white transition-all duration-300 cursor-pointer flex flex-col justify-between p-4 ${
                      isMobile
                        ? active
                          ? "min-h-[148px]"
                          : "min-h-[58px]"
                        : active
                        ? "flex-[3.4]"
                        : "flex-1"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/25 backdrop-blur-sm font-bold text-xs">
                        {member.initials}
                      </span>
                      {active && (
                        <span className="text-[10px] uppercase tracking-wider bg-black/25 px-2 py-0.5 rounded-full">
                          Advisory Board
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="font-bold text-sm leading-tight">
                        {member.name}
                      </div>
                      {active && (
                        <>
                          <div className="text-[11px] text-white/90 font-medium">
                            {member.role}
                          </div>
                          <p className="text-[11px] leading-snug text-white/80 pt-1">
                            {member.bio}
                          </p>
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Three Pillars (Fixed "RED" -> "REC" typo!) */}
          <div className="rounded-2xl bg-[#f4f8fb] border border-[#e5e7eb] p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-[#013331]">
                The Three Pillars Behind DCarbon Solutions
              </h2>
              <p className="text-xs leading-relaxed text-[#595959] max-w-2xl">
                DCarbon Solutions REC is built at the intersection of energy,
                regulation, and technology—structured across three core pillars
                for operational excellence and regulatory integrity.
              </p>
            </div>
            <div
              className={`grid ${isMobile ? "grid-cols-1" : "grid-cols-3"} gap-4`}
            >
              {[
                {
                  title: "Regulatory & Compliance",
                  body: "Oversees California RPS validation, documentation review, and audit-ready WREGIS reporting.",
                },
                {
                  title: "Technology & Infrastructure",
                  body: "Automated utility integrations and encrypted data pipelines ensuring verifiable MWh tracking.",
                },
                {
                  title: "Market Development & Partnerships",
                  body: "Producer onboarding, broker liquidity, and institutional buyer education across clean-energy markets.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-4 rounded-xl bg-white border border-[#e5e7eb] space-y-1.5"
                >
                  <div className="text-sm font-bold text-[#013331]">
                    {pillar.title}
                  </div>
                  <p className="text-xs leading-relaxed text-[#595959]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =======================================================
          PAGE 4: HELP CENTER (Live Search + Category Filters)
      ======================================================= */}
      {page === "help" && (
        <section
          className={`mx-auto ${
            isMobile ? "px-4 py-8" : "max-w-[1120px] px-6 py-12"
          } space-y-8`}
        >
          <div className="text-[11px] text-[#056C69] font-medium">
            Home &nbsp;&gt;&nbsp; Resources &nbsp;&gt;&nbsp; Help Center
          </div>

          <div
            className={`grid ${
              isMobile ? "grid-cols-1 gap-6" : "grid-cols-12 gap-8"
            }`}
          >
            <div className={isMobile ? "space-y-5" : "col-span-8 space-y-5"}>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#013331]">
                How can we help?
              </h1>

              {/* Working Search Input */}
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-[#4C78A8]/50 bg-white">
                <Search className="w-4 h-4 text-[#4C78A8]" />
                <input
                  type="text"
                  value={helpQuery}
                  onChange={(e) => setHelpQuery(e.target.value)}
                  placeholder="Search Help (try 'compliance', 'payout', 'data')..."
                  className="w-full text-sm outline-none bg-transparent text-[#013331] placeholder:text-[#626060]"
                />
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {[
                  "All Categories",
                  "Solar Owners",
                  "Industry Partners",
                  "REC Buyers",
                ].map((cat) => {
                  const active = helpCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setHelpCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#056C69] text-white border-[#056C69]"
                          : "bg-[#f0fdfa] text-[#056C69] border-[#056C69]/25 hover:border-[#056C69]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Filtered Guide Cards */}
              <div className="space-y-3">
                {filteredGuides.length === 0 ? (
                  <div className="p-6 rounded-xl border border-[#e5e7eb] text-center text-xs text-[#626060]">
                    No guides match &ldquo;{helpQuery}&rdquo;. Try clearing your
                    filter.
                  </div>
                ) : (
                  filteredGuides.map((g) => (
                    <div
                      key={g.title}
                      className="p-4 rounded-xl border border-[#e5e7eb] bg-white space-y-1.5"
                    >
                      <span className="inline-block px-2 py-0.5 text-[10px] font-semibold bg-[#056C69]/10 text-[#056C69] border-l-2 border-[#056C69]">
                        {g.category}
                      </span>
                      <h3 className="text-sm font-bold text-[#013331]">
                        {g.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#595959]">
                        {g.summary}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick Links Sidebar (from Help-Center.png) */}
            <aside className={isMobile ? "" : "col-span-4"}>
              <div className="rounded-xl bg-[#eef8f7] border border-[#056C69]/15 p-5 space-y-3">
                <div className="text-sm font-bold text-[#013331]">
                  Quick Links
                </div>
                {[
                  { label: "Track my payout", query: "payout" },
                  { label: "Missing documents guide", query: "compliance" },
                  { label: "Utility data authorization", query: "data" },
                ].map((ql) => (
                  <button
                    key={ql.label}
                    type="button"
                    onClick={() => {
                      setHelpCategory("All Categories");
                      setHelpQuery(ql.query);
                    }}
                    className="block text-left text-xs font-medium text-[#056C69] hover:underline cursor-pointer"
                  >
                    {ql.label} →
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </section>
      )}

      {/* =======================================================
          PAGE 5: CAREERS (Fixed "DCarbon Solutionsn" copy typos!)
      ======================================================= */}
      {page === "careers" && (
        <section
          className={`mx-auto ${
            isMobile ? "px-4 py-8" : "max-w-[1040px] px-6 py-12"
          } space-y-10`}
        >
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#056C69]">
              Careers at DCarbon Solutions
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#013331]">
              Our Hiring Process
            </h1>
            <p className="text-sm text-[#595959]">
              Structured, transparent evaluation built around clean-energy
              impact and regulatory rigor.
            </p>
          </div>

          <div
            className={`grid ${
              isMobile ? "grid-cols-1 gap-8" : "grid-cols-12 gap-8"
            }`}
          >
            {/* 5-Step Timeline */}
            <div className={isMobile ? "space-y-4" : "col-span-7 space-y-4"}>
              {HIRING_STEPS.map((st) => (
                <div key={st.n} className="flex items-start gap-4">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-[#056C69] text-white font-bold text-xs flex items-center justify-center">
                    {st.n}
                  </span>
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-[#013331]">
                      {st.title}
                    </div>
                    <p className="text-xs leading-relaxed text-[#595959]">
                      {st.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Open Roles Interactive Card */}
            <div className={isMobile ? "" : "col-span-5"}>
              <div className="rounded-xl border border-[#e5e7eb] bg-[#fafdfd] p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[#013331]">
                  <Users className="w-4 h-4 text-[#056C69]" />
                  <span>Sample Open Roles</span>
                </div>
                {[
                  "Regulatory & Compliance Lead",
                  "Market Development Manager",
                  "Energy Data Integrations Engineer",
                ].map((role) => {
                  const picked = selectedRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(picked ? null : role)}
                      className={`w-full text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                        picked
                          ? "border-[#056C69] bg-[#056C69]/10 text-[#013331]"
                          : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#056C69]/50"
                      }`}
                    >
                      <div className="font-semibold flex items-center justify-between">
                        <span>{role}</span>
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            picked ? "text-[#056C69]" : "text-[#e5e7eb]"
                          }`}
                        />
                      </div>
                      <div className="text-[11px] text-[#626060] mt-0.5">
                        California · Hybrid / Remote
                      </div>
                    </button>
                  );
                })}
                {selectedRole && (
                  <div className="p-3 rounded-lg bg-[#056C69] text-white text-xs">
                    Previewing <strong>{selectedRole}</strong> — Hosted demo
                    environment (no external form submission).
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =======================================================
          DCARBON FOOTER
      ======================================================= */}
      <footer className="mt-8 bg-[#013331] text-white/85 px-6 py-8">
        <div className="mx-auto max-w-[1160px] flex flex-wrap items-center justify-between gap-4 text-xs">
          <div>
            <div className="font-bold text-white">DCarbon Solutions</div>
            <div className="text-[11px] text-white/60 mt-0.5">
              Public Website Design Prototype · Hosted Inside Ayo Ola&apos;s
              Portfolio
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-[11px]">
            {(
              [
                ["home", "Home"],
                ["solar-owners", "Solar Owners"],
                ["about", "About"],
                ["help", "Help Center"],
                ["careers", "Careers"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
