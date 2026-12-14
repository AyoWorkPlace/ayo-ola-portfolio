"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { DCarbonButton } from "./DCarbonButton";
import { HowDCarbonWorks } from "./HowDCarbonWorks";
import { DCarbonHelpCenter } from "./DCarbonHelpCenter";
import { DCarbonHelpArticle } from "./DCarbonHelpArticle";
import { DCarbonTeam } from "./DCarbonTeam";
import { DCarbonCareers } from "./DCarbonCareers";
import { DCarbonJobDetail } from "./DCarbonJobDetail";
import { DCarbonMediaCenter } from "./DCarbonMediaCenter";
import { DCarbonPressArticle } from "./DCarbonPressArticle";
import {
  MatCall,
  MatKeyboardArrowDown,
  MatMail,
  SocialLinkedInIcon,
  SocialXIcon,
} from "./MaterialIcons";

export type DCarbonPage =
  | "home"
  | "team"
  | "careers"
  | "job-detail"
  | "press"
  | "press-article"
  | "help-center"
  | "help-article";

interface DCarbonTreatedHomeProps {
  /** Forces mobile layout when previewed inside a 390px frame */
  forceMobile?: boolean;
  /** Disables pointer interaction when shown in a passive thumbnail */
  interactive?: boolean;
  /** Top offset in px for sticky navbar (e.g. 48 when below staging toolbar) */
  stickyTopPx?: number;
  /** Optional controlled active subpage (defaults to internal state starting on "home") */
  page?: DCarbonPage;
  /** Callback when the user navigates between DCarbon pages */
  onPageChange?: (next: DCarbonPage) => void;
  /** Optional scroll container ref when embedded inside a scrollable pop-out modal */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  /** Renders only Navbar + Hero + Partner Strip for lightweight homepage thumbnail previews */
  previewFoldOnly?: boolean;
}

type NavSectionKey = "owners" | "partners" | "buyers" | "resources";

const NAV_ITEMS: { key: NavSectionKey; label: string; href: string }[] = [
  { key: "owners", label: "Solar Owners", href: "#dc-owners" },
  { key: "partners", label: "Industry Partners", href: "#dc-partners" },
  { key: "buyers", label: "REC Buyers", href: "#dc-buyers" },
  { key: "resources", label: "Resources", href: "#dc-platform" },
];

const PARTNER_LOGOS = [
  {
    name: "Plug it In",
    src: "/projects/rec-website/hero/logo-plugitin.png",
    w: 92,
    h: 28,
  },
  {
    name: "Mavericks Microgrids",
    src: "/projects/rec-website/hero/logo-mavericks.png",
    w: 142,
    h: 28,
  },
  {
    name: "Sungreen",
    src: "/projects/rec-website/hero/logo-sungreen.png",
    w: 98,
    h: 31,
  },
  {
    name: "WattHub",
    src: "/projects/rec-website/hero/logo-watthub.png",
    w: 92,
    h: 28,
  },
  {
    name: "Synergy",
    src: "/projects/rec-website/hero/logo-synergy.png",
    w: 116,
    h: 28,
  },
] as const;

const HERO_MONTHS = [
  { m: "Jan", recs: 50, pct: 50 },
  { m: "Feb", recs: 32, pct: 33 },
  { m: "Mar", recs: 42, pct: 43 },
  { m: "Apr", recs: 22, pct: 23 },
  { m: "May", recs: 63, pct: 64 },
  { m: "Jun", recs: 53, pct: 54 },
  { m: "Jul", recs: 50, pct: 50 },
  { m: "Aug", recs: 22, pct: 23 },
  { m: "Sep", recs: 32, pct: 33 },
  { m: "Oct", recs: 50, pct: 50 },
  { m: "Nov", recs: 63, pct: 64 },
  { m: "Dec", recs: 50, pct: 50 },
];

const PLATFORM_SLIDES = [
  {
    id: "solar-production",
    title: "Includes automated Utility meter data integration",
    icon: "/projects/rec-website/platform/icon-meter.png",
    mockup: "/projects/rec-website/solar-production.svg",
    mockupAlt: "DCarbon iPad dashboard displaying automated solar production meter data",
  },
  {
    id: "recs-portfolio",
    title: "Track portfolio level production & health",
    icon: "/projects/rec-website/platform/icon-portfolio.png",
    mockup: "/projects/rec-website/RECs-portfolio.svg",
    mockupAlt: "DCarbon iPad dashboard displaying portfolio-level REC production and health",
  },
  {
    id: "earnings-table",
    title: "Transparent Earnings with detailed performance and payment reporting",
    icon: "/projects/rec-website/platform/icon-earnings.png",
    mockup: "/projects/rec-website/earnings-table.svg",
    mockupAlt: "DCarbon iPad dashboard displaying transparent earnings and payment statements",
  },
  {
    id: "certified-enrollment",
    title: "Turn-key, full enrollment and certification",
    icon: "/projects/rec-website/platform/icon-certification.png",
    mockup: "/projects/rec-website/certified-enrollment.webp",
    mockupAlt: "DCarbon iPad dashboard displaying turn-key solar enrollment and WREGIS certification",
  },
] as const;

const PLATFORM_ROTATE_MS = 5500;

const OWNER_TABS = {
  residential: {
    eyebrow: "For Solar Homeowners",
    cta: "Enroll My Solar System for Free",
    benefits: [
      "Free to join",
      "Earn 1 point per unused kWh sent to the grid 24/7",
      "No impact on utility bill or NEM credits",
    ],
    requirements: [
      "Currently for CA solar generators",
      "System may be installed up to 13 years ago",
      "Purchased with Cash or Financed (Leased or PPAs may not qualify, please contact us)",
    ],
    bannerImage: "/projects/rec-website/solar-owners/residential.jpg",
    bannerAlt:
      "Modern California home with solar panels on the roof and backyard pergola",
    bannerTitle: "Earn Rewards by sending Solar Energy back into the Grid",
    bannerBody:
      "Earn points from DCarbon for each unused kWh of solar production and redeem for cash.",
  },
  commercial: {
    eyebrow: "For Commercial Solar Owners and PPA Developers",
    cta: "Enroll Commercial Solar Free",
    benefits: [
      "Transparent quarterly payments made on TREC sales",
      "Track & manage your solar portfolio performance for free",
      "Turn-key solar asset REC certification",
    ],
    requirements: [
      "Commercial, Industrial and Merchant solar generators",
      "Portfolio enrollment available",
      "Subject to contract eligibility review",
    ],
    bannerImage: "/projects/rec-website/solar-owners/commercial.jpg",
    bannerAlt:
      "Close-up of a commercial solar farm photovoltaic array in California",
    bannerTitle: "Reduce C&I Solar Energy Cost up to 40%",
    bannerBody:
      "DCarbon provides Commercial & Industrial solar owners automated REC generation sales & management",
  },
} as const;

const PARTNER_SEGMENTS = [
  {
    id: "epcs",
    badge: "Contractors & EPCs",
    icon: "/projects/rec-website/partners/icon-epcs.png",
    photo: "/projects/rec-website/partners/photo-epcs.jpg",
    photoAlt:
      "Solar EPC engineers and contractors collaborating over blueprints beside rooftop solar panels",
    headline:
      "Re-engage customers, enhance proposals and earn up to 35% revenue share",
    body: "More than money! DCarbon differentiates our partners from the competition. You get free access to energy data, additional benefits to offer solar owners, while earning residual revenue share for up to 7 years per new enrollment.",
    cta: "Become a Partner",
    stat: "Up to 35% residual rev-share for 7 years",
  },
  {
    id: "finance",
    badge: "Finance & Home Improvement Lenders",
    icon: "/projects/rec-website/partners/icon-finance.png",
    photo: "/projects/rec-website/partners/photo-finance.jpg",
    photoAlt:
      "Clean-energy finance advisors reviewing solar REC program options with a homeowner",
    headline:
      "Differentiate your offerings and reduce risk with solar REC programs",
    body: "Borrowers get added value from their solar investments, while you reduce credit risk. Financial institutions get free performance data & revenue sharing by referring customers and EPC channel partners to participate in DCarbon REC programs with minimal effort.",
    cta: "Partner With Us",
    stat: "Free performance data & portfolio rev-share",
  },
  {
    id: "tpos",
    badge: "TPOs & Leasing Companies",
    icon: "/projects/rec-website/partners/icon-tpos.png",
    photo: "/projects/rec-website/partners/photo-tpos.jpg",
    photoAlt:
      "Aerial view of commercial warehouses and solar carports across a third-party owned solar portfolio",
    headline:
      "Increase cash flow and decrease risk with up to 80% lifetime rev-share",
    body: "Outsource turn-key REC asset management to DCarbon with full transparency & reporting and up to 80% revenue split.",
    cta: "Monetize Portfolio RECs",
    stat: "Up to 80% lifetime revenue split",
  },
  {
    id: "agents",
    badge: "Solar Sales Agents",
    icon: "/projects/rec-website/partners/icon-agents.png",
    photo: "/projects/rec-website/partners/photo-agents.jpg",
    photoAlt:
      "Solar sales consultant walking through REC earnings on a tablet with a homeowner outside a solar home",
    headline:
      "Help us build DCarbon’s portfolio, professional EPC & finance partner networks",
    body: "Earn upfront spiffs and ongoing residuals by referring residential and commercial solar owners and partners",
    cta: "Start Referring for DCarbon",
    stat: "Upfront spiffs + ongoing residuals",
  },
] as const;

const PARTNER_ROTATE_MS = 6500;

const BUYER_CARDS = [
  {
    title: "REC & Energy Brokers",
    desc: "Access premium CA WREGIS distributed solar TREC supply with Green-e options.",
    cta: "Request Pricing",
    image: "/projects/rec-website/buyers/brokers.jpg",
    imageAlt: "Modern California clean-energy market brokerage workspace",
  },
  {
    title: "CA Utilities & CCAs",
    desc: "RPS eligible book-and-claim and PCC3 compliance RECs from distributed solar that supports communities.",
    cta: "Request Pricing",
    image: "/projects/rec-website/buyers/utilities.jpg",
    imageAlt:
      "Aerial view of a sunny California neighborhood with distributed rooftop solar",
  },
  {
    title: "Corporate Energy Managers",
    desc: "For RE100, SBTi signers and Corporate Scope 2 decarbonization mandates, Green-e certifications, time & location basis available.",
    cta: "Request Pricing",
    image: "/projects/rec-website/buyers/corporate.jpg",
    imageAlt: "Modern California corporate headquarters campus with rooftop solar arrays",
  },
  {
    title: "ESG Consultants",
    desc: "Offer more than a Scope2/3 renewable offset. DCarbon RECs tell a circular economy story, supporting households and small businesses with real, transparent data and compliance grade registration.",
    cta: "Request Pricing",
    image: "/projects/rec-website/buyers/esg.jpg",
    imageAlt:
      "Sustainability consultants discussing circular-economy solar impact beneath solar canopies",
  },
  {
    title: "Energy Transition Cleantech Developers",
    desc: "Offer more than a Scope2/3 renewable offset. DCarbon RECs tell a circular economy story, supporting households and small businesses with real, transparent data and compliance grade registration.",
    cta: "Request Pricing",
    image: "/projects/rec-website/buyers/cleantech.jpg",
    imageAlt:
      "Utility-scale battery energy storage containers beside monocrystalline solar arrays in California",
  },
] as const;

const FAQ_LIST = [
  {
    q: "How much does it cost?",
    a: "Free to join. We invest in upfront costs and share revenue when TRECs are sold.",
  },
  {
    q: "Does this affect my NEM credits or tax benefits?",
    a: "No. TRECs are separate from NEM and have no impact on ITC, MACRS, or utility billing.",
  },
  {
    q: "What systems qualify?",
    a: "CA and AZ solar systems less than 15 years old that are operational (PTO received).",
  },
  {
    q: "How do you get production data?",
    a: "Automated utility meter integration with no hardware required.",
  },
  {
    q: "How and when do I get paid?",
    a: "DCarbon aggregates, markets, and sells RECs. You receive quarterly statements and payments.",
  },
  {
    q: "Can I enroll a leased system?",
    a: "If you lease your system, the TPO typically owns TREC rights. We work directly with TPOs.",
  },
];

const STORIES = [
  {
    tag: "CALIFORNIA COMMERCIAL SOLAR CASE",
    visualTitle: "Automated WREGIS onboarding & verified REC monetization",
    heading: "Google Virtual Power Plant in PJM and the Energy Race",
    body: "Google is turning to virtual power plants in PJM to secure clean power for data centers. Here is what this shift means for grid demand and home solar owners.",
    author: "Corban Lester",
    role: "Director Renewable Energy Products",
    m1Val: "$1,500+",
    m1Desc: "Average TREC value unlocked",
    m2Val: "< 3 months",
    m2Desc: "Time to full certification",
    photo: "/projects/rec-website/stories/story-vpp.jpg",
    photoAlt:
      "Modern California solar homes with home battery storage feeding a virtual power plant grid",
  },
  {
    tag: "GRID STORAGE & SOLAR CASE",
    visualTitle: "Billions saved across California & Texas clean grids",
    heading: "Solar and Storage Saved California and Texas Billions",
    body: "Solar and storage saved California $2.5 billion and Texas $3.5 billion in wholesale electricity costs this summer, reshaping grid economics across both states.",
    author: "Phillip Kopp",
    role: "President & Chairman",
    m1Val: "$1,500+",
    m1Desc: "Average TREC value unlocked",
    m2Val: "< 3 months",
    m2Desc: "Time to full certification",
    photo: "/projects/rec-website/stories/story-storage.jpg",
    photoAlt:
      "California utility-scale solar and battery storage facility at golden hour",
  },
  {
    tag: "CALIFORNIA C&I SOLAR CASE",
    visualTitle: "Turn-key TREC revenue for commercial rooftop owners",
    heading: "California Solar RECs: What Commercial Owners Must Know",
    body: "California commercial solar owners often leave valuable renewable energy credits on the table. Learn how RECs work and how monetization offsets operating costs.",
    author: "Phillip Kopp",
    role: "President & Chairman",
    m1Val: "$1,500+",
    m1Desc: "Average TREC value unlocked",
    m2Val: "< 3 months",
    m2Desc: "Time to full certification",
    photo: "/projects/rec-website/stories/story-commercial.jpg",
    photoAlt:
      "California commercial facility rooftop lined with dark monocrystalline solar arrays",
  },
];

export function DCarbonTreatedHome({
  forceMobile = false,
  interactive = true,
  stickyTopPx = 0,
  page,
  onPageChange,
  scrollContainerRef,
  previewFoldOnly = false,
}: DCarbonTreatedHomeProps) {
  const [internalPage, setInternalPage] = useState<DCarbonPage>("home");
  const [activeArticleId, setActiveArticleId] = useState<string>(
    "technical-integrations"
  );
  const [activeJobId, setActiveJobId] = useState<string>(
    "regulatory-compliance-manager"
  );
  const [activePressId, setActivePressId] = useState<string>(
    "solar-power-savings"
  );
  const currentPage = page ?? internalPage;

  const setActivePage = (next: DCarbonPage) => {
    setInternalPage(next);
    onPageChange?.(next);
  };

  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroVisualWrapRef = useRef<HTMLDivElement>(null);
  const resourcesMenuRef = useRef<HTMLDivElement>(null);
  const partnerPillsTrackRef = useRef<HTMLDivElement>(null);
  const partnerPillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [isNarrowViewport, setIsNarrowViewport] = useState(false);
  const [heroVisualScale, setHeroVisualScale] = useState(0.54);
  const mouseX = useMotionValue(520);
  const mouseY = useMotionValue(260);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.55 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.55 });
  const heroGlowBg = useMotionTemplate`radial-gradient(640px circle at ${smoothX}px ${smoothY}px, rgba(5, 108, 105, 0.14), rgba(5, 108, 105, 0.04) 42%, transparent 72%)`;
  const [cursorSpotVisible, setCursorSpotVisible] = useState(false);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    if (!cursorSpotVisible) {
      setCursorSpotVisible(true);
    }
  };

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<NavSectionKey>("owners");
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [hoveredHeroCard, setHoveredHeroCard] = useState<
    "ipad" | "recs" | "earnings" | null
  >(null);
  const [ownerTab, setOwnerTab] = useState<"residential" | "commercial">(
    "residential"
  );
  const [partnerIdx, setPartnerIdx] = useState(0);
  const [partnerProgress, setPartnerProgress] = useState(0);
  const [partnerPaused, setPartnerPaused] = useState(false);
  const [partnerInView, setPartnerInView] = useState(false);
  const partnersSectionRef = useRef<HTMLElement>(null);
  const partnerElapsedRef = useRef(0);
  const [focusedBuyer, setFocusedBuyer] = useState(0);
  const buyersTrackRef = useRef<HTMLDivElement>(null);
  const [platformIdx, setPlatformIdx] = useState(0);
  const [platformProgress, setPlatformProgress] = useState(0);
  const [platformPaused, setPlatformPaused] = useState(false);
  const [platformInView, setPlatformInView] = useState(false);
  const platformSectionRef = useRef<HTMLElement>(null);
  const platformElapsedRef = useRef(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [storyIdx, setStoryIdx] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const m = forceMobile || isNarrowViewport;
  const owner = OWNER_TABS[ownerTab];
  const partnerSeg = PARTNER_SEGMENTS[partnerIdx];
  const platformSlide = PLATFORM_SLIDES[platformIdx];
  const story = STORIES[storyIdx];

  // Detect real mobile viewports (< 768px) so live phones get the exact same mobile polish as the 390px preview
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsNarrowViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Measure mobile Hero visual container so the exact 3-object desktop visual scales proportionally without altering layout
  useEffect(() => {
    if (!m || currentPage !== "home" || !heroVisualWrapRef.current) return;
    const el = heroVisualWrapRef.current;
    const computeScale = () => {
      const w = el.clientWidth;
      if (w > 0) {
        // 648px covers the 620px canvas plus the slight right overhang of the Earnings card
        setHeroVisualScale(Math.min(1, w / 648));
      }
    };
    computeScale();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(computeScale);
      ro.observe(el);
      return () => ro.disconnect();
    }
  }, [m, currentPage]);

  // Keep Industry Partner pills natural edge-clamped: 1st starts flush left, middle ones center, last rests flush right
  useEffect(() => {
    if (!m || currentPage !== "home") return;
    const track = partnerPillsTrackRef.current;
    const pill = partnerPillRefs.current[partnerIdx];
    if (!track || !pill) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    let targetLeft = 0;
    if (partnerIdx === 0) {
      targetLeft = 0;
    } else if (partnerIdx === PARTNER_SEGMENTS.length - 1) {
      targetLeft = maxScroll;
    } else {
      const trackRect = track.getBoundingClientRect();
      const pillRect = pill.getBoundingClientRect();
      const pillCenterInScroll =
        track.scrollLeft + (pillRect.left - trackRect.left) + pillRect.width / 2;
      targetLeft = Math.min(
        maxScroll,
        Math.max(0, pillCenterInScroll - track.clientWidth / 2)
      );
    }
    track.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });
  }, [m, currentPage, partnerIdx]);

  // Reset transient hover states when switching pages
  useEffect(() => {
    setHoveredHeroCard(null);
    setCursorSpotVisible(false);
    setResourcesOpen(false);
    setMobileMenuOpen(false);
  }, [currentPage]);

  // Close Resources dropdown, mobile drawer, and video modal on outside click or Escape
  useEffect(() => {
    if (!resourcesOpen && !videoModalOpen && !mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setResourcesOpen(false);
        setVideoModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (
        resourcesOpen &&
        resourcesMenuRef.current &&
        !resourcesMenuRef.current.contains(e.target as Node)
      ) {
        setResourcesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onMouseDown);
    };
  }, [resourcesOpen, videoModalOpen, mobileMenuOpen]);

  // Track sticky scroll state + active section for green underline on yellow track (supports both window and modal scroll container)
  useEffect(() => {
    if (!interactive) return;

    const scrollEl = scrollContainerRef?.current ?? null;
    const sectionPairs: { id: string; key: NavSectionKey }[] = [
      { id: "dc-owners", key: "owners" },
      { id: "dc-partners", key: "partners" },
      { id: "dc-buyers", key: "buyers" },
      { id: "dc-platform", key: "resources" },
      { id: "dc-faq", key: "resources" },
      { id: "dc-story", key: "resources" },
    ];

    const onScroll = () => {
      const scrollY = scrollEl ? scrollEl.scrollTop : window.scrollY;
      setIsScrolled(scrollY > 24);

      if (currentPage !== "home") return;

      if (scrollY < 260) {
        setActiveNav("owners");
        return;
      }

      const containerTop = scrollEl ? scrollEl.getBoundingClientRect().top : 0;
      const probeY = containerTop + stickyTopPx + 140;
      let current: NavSectionKey = "owners";
      for (const pair of sectionPairs) {
        const el = document.getElementById(pair.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = pair.key;
        }
      }
      setActiveNav(current);
    };

    onScroll();
    const target: EventTarget = scrollEl ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [interactive, stickyTopPx, currentPage, scrollContainerRef]);

  // Release click-and-hold pause cleanly even if pointer drags outside section before release
  useEffect(() => {
    if (!partnerPaused && !platformPaused) return;
    const releaseAll = () => {
      setPartnerPaused(false);
      setPlatformPaused(false);
    };
    window.addEventListener("pointerup", releaseAll);
    window.addEventListener("pointercancel", releaseAll);
    return () => {
      window.removeEventListener("pointerup", releaseAll);
      window.removeEventListener("pointercancel", releaseAll);
    };
  }, [partnerPaused, platformPaused]);

  // Observe when #dc-partners enters viewport so auto-progress starts naturally (re-attaches whenever returning to Home)
  useEffect(() => {
    if (!interactive || currentPage !== "home" || !partnersSectionRef.current) {
      setPartnerInView(false);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setPartnerInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(partnersSectionRef.current);
    return () => {
      observer.disconnect();
      setPartnerInView(false);
    };
  }, [interactive, currentPage]);

  // Smooth pill progress bar auto-advancing across the 4 Industry Partner segments
  useEffect(() => {
    if (!interactive || currentPage !== "home" || !partnerInView || partnerPaused)
      return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTs, 100);
      lastTs = now;
      partnerElapsedRef.current += dt;

      if (partnerElapsedRef.current >= PARTNER_ROTATE_MS) {
        partnerElapsedRef.current = 0;
        setPartnerProgress(0);
        setPartnerIdx((prev) => (prev + 1) % PARTNER_SEGMENTS.length);
        return;
      }

      setPartnerProgress(
        Math.min((partnerElapsedRef.current / PARTNER_ROTATE_MS) * 100, 100)
      );
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [interactive, currentPage, partnerInView, partnerPaused, partnerIdx]);

  const handleSelectPartner = (idx: number) => {
    partnerElapsedRef.current = 0;
    setPartnerProgress(0);
    setPartnerIdx(idx);
  };

  // Observe when #dc-platform enters viewport so the 4-slide yellow timer runs naturally (re-attaches whenever returning to Home)
  useEffect(() => {
    if (!interactive || currentPage !== "home" || !platformSectionRef.current) {
      setPlatformInView(false);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setPlatformInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(platformSectionRef.current);
    return () => {
      observer.disconnect();
      setPlatformInView(false);
    };
  }, [interactive, currentPage]);

  // Smooth yellow timer progress advancing across the 4 Platform feature slides
  useEffect(() => {
    if (!interactive || currentPage !== "home" || !platformInView || platformPaused)
      return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTs, 100);
      lastTs = now;
      platformElapsedRef.current += dt;

      if (platformElapsedRef.current >= PLATFORM_ROTATE_MS) {
        platformElapsedRef.current = 0;
        setPlatformProgress(0);
        setPlatformIdx((prev) => (prev + 1) % PLATFORM_SLIDES.length);
        return;
      }

      setPlatformProgress(
        Math.min((platformElapsedRef.current / PLATFORM_ROTATE_MS) * 100, 100)
      );
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [interactive, currentPage, platformInView, platformPaused, platformIdx]);

  const handleSelectPlatform = (idx: number) => {
    platformElapsedRef.current = 0;
    setPlatformProgress(0);
    setPlatformIdx(idx);
  };

  const scrollBuyersBy = (direction: -1 | 1) => {
    const nextIdx =
      (focusedBuyer + direction + BUYER_CARDS.length) % BUYER_CARDS.length;
    setFocusedBuyer(nextIdx);
    if (buyersTrackRef.current) {
      const firstCard = buyersTrackRef.current.firstElementChild as HTMLElement | null;
      const gapPx = m ? 16 : 24;
      const cardStep = firstCard ? firstCard.offsetWidth + gapPx : m ? 320 : 408;
      if (
        direction === 1 &&
        buyersTrackRef.current.scrollLeft + buyersTrackRef.current.clientWidth >=
          buyersTrackRef.current.scrollWidth - 24
      ) {
        buyersTrackRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else if (direction === -1 && buyersTrackRef.current.scrollLeft <= 12) {
        buyersTrackRef.current.scrollTo({
          left: buyersTrackRef.current.scrollWidth,
          behavior: "smooth",
        });
      } else {
        buyersTrackRef.current.scrollBy({
          left: direction * cardStep,
          behavior: "smooth",
        });
      }
    }
  };

  const notify = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2600);
  };

  const scrollToTop = () => {
    const scrollEl = scrollContainerRef?.current;
    if (scrollEl) {
      scrollEl.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (rootRef.current) {
      rootRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToTeam = () => {
    setResourcesOpen(false);
    setMobileMenuOpen(false);
    setActiveNav("resources");
    setActivePage("team");
    scrollToTop();
  };

  const navigateToCareers = () => {
    setResourcesOpen(false);
    setMobileMenuOpen(false);
    setActiveNav("resources");
    setActivePage("careers");
    scrollToTop();
  };

  const navigateToJobDetail = (jobId: string) => {
    setResourcesOpen(false);
    setMobileMenuOpen(false);
    setActiveJobId(jobId);
    setActiveNav("resources");
    setActivePage("job-detail");
    scrollToTop();
  };

  const navigateToPress = () => {
    setResourcesOpen(false);
    setMobileMenuOpen(false);
    setActiveNav("resources");
    setActivePage("press");
    scrollToTop();
  };

  const navigateToPressArticle = (releaseId: string) => {
    setResourcesOpen(false);
    setMobileMenuOpen(false);
    setActivePressId(releaseId);
    setActiveNav("resources");
    setActivePage("press-article");
    scrollToTop();
  };

  const navigateToHelpCenter = () => {
    setResourcesOpen(false);
    setMobileMenuOpen(false);
    setActiveNav("resources");
    setActivePage("help-center");
    scrollToTop();
  };

  const navigateToArticle = (articleId: string) => {
    setResourcesOpen(false);
    setMobileMenuOpen(false);
    setActiveArticleId(articleId);
    setActiveNav("resources");
    setActivePage("help-article");
    scrollToTop();
  };

  const navigateToHomeSection = (
    sectionId: string,
    navKey: NavSectionKey = "owners"
  ) => {
    setResourcesOpen(false);
    setMobileMenuOpen(false);
    setActiveNav(navKey);
    const wasOtherPage = currentPage !== "home";
    if (wasOtherPage) {
      setActivePage("home");
    }
    window.setTimeout(
      () => {
        if (sectionId === "dc-top") {
          scrollToTop();
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      },
      wasOtherPage ? 60 : 0
    );
  };

  const effectiveActiveNav: NavSectionKey =
    currentPage === "help-center" ||
    currentPage === "help-article" ||
    currentPage === "team" ||
    currentPage === "careers" ||
    currentPage === "job-detail" ||
    currentPage === "press" ||
    currentPage === "press-article"
      ? "resources"
      : activeNav;

  return (
    <div
      ref={rootRef}
      className={`w-full overflow-x-clip bg-white text-[#013331] ${
        interactive ? "" : "pointer-events-none select-none"
      }`}
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", var(--font-sans), sans-serif',
      }}
    >
      {/* ================================================================
          STICKY NAVBAR (Yellow Track #FFDF22 + Sliding Green Active Underline #056C69)
      ================================================================ */}
      <header
        style={{ top: stickyTopPx }}
        className={`sticky z-40 transition-all duration-300 ${
          isScrolled || currentPage !== "home" || mobileMenuOpen || m
            ? "bg-white/95 backdrop-blur-md border-b border-[#e5e7eb] shadow-[0_4px_20px_rgba(1,51,49,0.06)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div
          className={`mx-auto ${
            m ? "px-4 h-16" : "max-w-[1440px] px-5 sm:px-10 lg:px-20 h-[76px]"
          } flex items-center justify-between gap-4`}
        >
          {/* Official DCarbon Solutions Logo */}
          <button
            type="button"
            onClick={() => navigateToHomeSection("dc-top", "owners")}
            aria-label="DCarbon home"
            className="flex items-center shrink-0 cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/projects/rec-website/hero/dcarbon-official-logo.png"
              alt="DCarbon Solutions"
              className="h-[34px] sm:h-[40px] w-auto block"
            />
          </button>

          {/* Center Nav Links + Full-Width Yellow Track (#FFDF22) & Green Active Underline (#056C69) */}
          {!m && (
            <nav
              aria-label="DCarbon primary navigation"
              className="hidden lg:flex flex-col items-start justify-between pt-2"
            >
              <div className="flex items-center gap-9 pb-2 text-[15px] leading-[22px] font-medium tracking-[-0.01em] text-[#374151]">
                {NAV_ITEMS.map((item) => {
                  const isActive = effectiveActiveNav === item.key;
                  const isResources = item.key === "resources";

                  return (
                    <div
                      key={item.key}
                      ref={isResources ? resourcesMenuRef : undefined}
                      className="relative"
                    >
                      {isResources ? (
                        <button
                          type="button"
                          aria-expanded={resourcesOpen}
                          onClick={() => setResourcesOpen((o) => !o)}
                          className={`inline-flex items-center gap-0.5 transition-colors hover:text-[#056C69] cursor-pointer ${
                            isActive ? "text-[#013331] font-semibold" : ""
                          }`}
                        >
                          <span>Resources</span>
                          <MatKeyboardArrowDown
                            className={`w-[19px] h-[19px] transition-transform duration-200 ${
                              resourcesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            navigateToHomeSection(
                              item.href.replace("#", ""),
                              item.key
                            )
                          }
                          className={`transition-colors hover:text-[#056C69] cursor-pointer ${
                            isActive ? "text-[#013331] font-semibold" : ""
                          }`}
                        >
                          {item.label}
                        </button>
                      )}

                      {isActive && (
                        <motion.span
                          layoutId="dc-nav-green-indicator"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute left-0 right-0 -bottom-[10px] h-[2px] bg-[#056C69] z-10"
                        />
                      )}

                      {isResources && resourcesOpen && (
                        <div className="absolute right-0 mt-3.5 w-64 rounded-xl border border-[#e5e7eb] bg-white shadow-lg p-1.5 z-50 text-[13.5px]">
                          {[
                            ["About", "Our mission and operating model", "dc-how"],
                            ["Team", "Leadership and technical advisors", "team"],
                            ["Press", "Company news and announcements", "press"],
                            ["Careers", "Join the DCarbon team", "careers"],
                            ["Blog", "Renewable energy insights", "dc-story"],
                            ["Help Center", "Guides and platform support", "help-center"],
                          ].map(([lbl, sub, target]) => (
                            <button
                              key={lbl}
                              type="button"
                              onClick={() => {
                                if (target === "help-center") {
                                  navigateToHelpCenter();
                                } else if (target === "team") {
                                  navigateToTeam();
                                } else if (target === "careers") {
                                  navigateToCareers();
                                } else if (target === "press") {
                                  navigateToPress();
                                } else {
                                  navigateToHomeSection(target, "resources");
                                }
                              }}
                              className="w-full text-left block px-3 py-2 rounded-lg hover:bg-[#f0fdfa] group cursor-pointer"
                            >
                              <div className="font-semibold text-[#013331] group-hover:text-[#056C69]">
                                {lbl}
                              </div>
                              <div className="text-[12.5px] leading-[17px] text-[#4B5563]">
                                {sub}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="w-full h-[2px] bg-[#FFDF22]" />
            </nav>
          )}

          {/* Desktop Right Nav Actions — Tertiary Log in + Primary Start for Free */}
          {!m && (
            <div className="hidden lg:flex items-center gap-6 shrink-0">
              <DCarbonButton
                variant="tertiary"
                size="sm"
                underline
                onClick={() => notify("Login portal opens in production")}
              >
                Log in
              </DCarbonButton>
              <DCarbonButton
                variant="primary"
                size="sm"
                onClick={() => navigateToHomeSection("dc-cta", "owners")}
              >
                Start for Free
              </DCarbonButton>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className={`${
              m ? "inline-flex" : "inline-flex lg:hidden"
            } p-2 rounded-lg border border-[#056C69]/25 bg-white/70 text-[#013331] cursor-pointer`}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Drawer — Floating Overlay (Never Pushes Hero/Page Content Down) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setMobileMenuOpen(false)}
                aria-hidden="true"
                className="absolute inset-x-0 top-full h-[100vh] bg-black/30 backdrop-blur-[1px] z-40"
              />
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-full z-50 max-h-[calc(100vh-116px)] overflow-y-auto border-b border-[#e5e7eb] bg-white px-5 py-4 space-y-1.5 text-sm font-medium text-[#374151] shadow-2xl"
              >
                {[
                  ["Solar Owners", "dc-owners", "owners"],
                  ["Industry Partners", "dc-partners", "partners"],
                  ["REC Buyers", "dc-buyers", "buyers"],
                  ["How DCarbon Works", "dc-how", "resources"],
                  ["Sell & Earn RECs", "dc-platform", "resources"],
                  ["FAQ", "dc-faq", "resources"],
                  ["Team", "team", "resources"],
                  ["Careers", "careers", "resources"],
                  ["Press & Media", "press", "resources"],
                  ["Help Center", "help-center", "resources"],
                ].map(([lbl, target, key]) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => {
                      if (target === "help-center") {
                        navigateToHelpCenter();
                      } else if (target === "team") {
                        navigateToTeam();
                      } else if (target === "careers") {
                        navigateToCareers();
                      } else if (target === "press") {
                        navigateToPress();
                      } else {
                        navigateToHomeSection(target, key as NavSectionKey);
                      }
                    }}
                    className={`w-full text-left block py-2 border-b border-[#f3f4f6] cursor-pointer ${
                      (target === "team" && currentPage === "team") ||
                      (target === "press" &&
                        (currentPage === "press" ||
                          currentPage === "press-article")) ||
                      (target === "careers" &&
                        (currentPage === "careers" ||
                          currentPage === "job-detail")) ||
                      (target === "help-center" &&
                        (currentPage === "help-center" ||
                          currentPage === "help-article")) ||
                      (currentPage === "home" && activeNav === key)
                        ? "text-[#056C69] font-semibold"
                        : ""
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
                <div className="pt-2.5">
                  <DCarbonButton
                    variant="primary"
                    size="sm"
                    fullWidth
                    onClick={() => navigateToHomeSection("dc-cta", "owners")}
                  >
                    Start for Free
                  </DCarbonButton>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {currentPage === "team" ? (
        <DCarbonTeam
          forceMobile={m}
          onNavigateCta={() => navigateToHomeSection("dc-cta", "owners")}
          onNotify={notify}
        />
      ) : currentPage === "careers" ? (
        <DCarbonCareers
          forceMobile={m}
          onSelectJob={navigateToJobDetail}
          onNotify={notify}
        />
      ) : currentPage === "job-detail" ? (
        <DCarbonJobDetail
          jobId={activeJobId}
          forceMobile={m}
          stickyTopPx={stickyTopPx}
          onNavigateHome={() => navigateToHomeSection("dc-top", "owners")}
          onNavigateCareers={navigateToCareers}
          onNotify={notify}
        />
      ) : currentPage === "press" ? (
        <DCarbonMediaCenter
          forceMobile={m}
          onSelectRelease={navigateToPressArticle}
          onNotify={notify}
        />
      ) : currentPage === "press-article" ? (
        <DCarbonPressArticle
          articleId={activePressId}
          forceMobile={m}
          stickyTopPx={stickyTopPx}
          onNavigateHome={() => navigateToHomeSection("dc-top", "owners")}
          onNavigatePress={navigateToPress}
          onSelectArticle={navigateToPressArticle}
          onNotify={notify}
        />
      ) : currentPage === "help-center" ? (
        <DCarbonHelpCenter
          forceMobile={m}
          onNavigateHome={() => navigateToHomeSection("dc-top", "owners")}
          onSelectArticle={navigateToArticle}
          onNotify={notify}
        />
      ) : currentPage === "help-article" ? (
        <DCarbonHelpArticle
          articleId={activeArticleId}
          forceMobile={m}
          stickyTopPx={stickyTopPx}
          onNavigateHome={() => navigateToHomeSection("dc-top", "owners")}
          onNavigateHelpCenter={navigateToHelpCenter}
          onSelectArticle={navigateToArticle}
          onNotify={notify}
        />
      ) : (
        <>
          {/* ================================================================
              01 / HERO SECTION (Pure White + Faint Cursor-Following #056C69 Gradient)
          ================================================================ */}
      <div
        id="dc-top"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setCursorSpotVisible(false)}
        className={`relative overflow-hidden bg-white ${
          m ? "" : "-mt-[76px] pt-[76px]"
        }`}
      >
        {/* Subtle cursor-following #056C69 ambient radial glow (GPU motion template, zero re-renders) */}
        {!m && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: cursorSpotVisible ? 1 : 0.45,
              background: heroGlowBg,
            }}
          />
        )}

        <section
          className={`relative z-10 mx-auto ${
            m
              ? stickyTopPx > 0
                ? "px-4 pt-16 pb-14"
                : "px-4 pt-12 pb-14"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 pt-16 sm:pt-20 lg:pt-24 pb-16 lg:pb-20"
          }`}
        >
          <div
            className={`grid ${
              m
                ? "grid-cols-1 gap-10"
                : "grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            }`}
          >
            {/* Left Copy (72px Desktop -> Exact 2 Lines; Mobile -> Centered Copy & Equal-Width Centered Buttons) */}
            <div
              className={
                m
                  ? "flex flex-col items-center text-center space-y-5"
                  : "lg:col-span-6 space-y-7"
              }
            >
              <h1
                className={`${
                  m
                    ? "text-[34px] leading-[40px]"
                    : "text-4xl sm:text-5xl lg:text-[60px] lg:leading-[68px] xl:text-[72px] xl:leading-[80px]"
                } font-bold tracking-[-0.03em] text-[#013331]`}
              >
                <span className={m ? "block" : "block lg:whitespace-nowrap"}>
                  Leave No Solar
                </span>
                <span className={m ? "block" : "block lg:whitespace-nowrap"}>
                  Earnings Behind.
                </span>
              </h1>

              <p
                className={`${
                  m
                    ? "text-[15.5px] leading-[24px] max-w-[332px] mx-auto"
                    : "text-[17px] sm:text-[18px] leading-[28px] max-w-[560px]"
                } font-normal tracking-[-0.005em] text-[#4B5563]`}
              >
                Utilities rarely give solar owners full credit for unused
                production. DCarbon&apos;s platform unlocks your unclaimed solar
                REC earnings with no upfront cost.
              </p>

              {/* Hero CTAs — Exact Figma Mobile Spec (32px total side inset -> 326px wide, 40px tall, 18px gap, space-between) */}
              <div
                className={
                  m
                    ? "w-full px-4 mx-auto flex flex-col items-stretch gap-[18px] pt-1"
                    : "flex flex-wrap items-center gap-3.5 pt-0.5"
                }
              >
                <DCarbonButton
                  variant="secondary"
                  size="md"
                  fullWidth={m}
                  onClick={() => setVideoModalOpen(true)}
                  leadingIcon={
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="9"
                        cy="9"
                        r="7.4"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeDasharray="2.5 2"
                      />
                      <path
                        d="M7.5 6.2L12.2 9L7.5 11.8V6.2Z"
                        fill="currentColor"
                      />
                    </svg>
                  }
                >
                  Watch how it works
                </DCarbonButton>

                <DCarbonButton
                  variant="primary"
                  size="md"
                  fullWidth={m}
                  href="#dc-cta"
                >
                  Start for Free
                </DCarbonButton>
              </div>
            </div>

            {/* Right Visual Composition (Unaltered 3-Object Desktop Composition Proportionally Scaled on Mobile) */}
            <div className={m ? "w-full" : "lg:col-span-6"}>
              <div
                ref={heroVisualWrapRef}
                className={m ? "relative w-full overflow-visible" : "w-full"}
                style={
                  m
                    ? { height: `${Math.round(516 * heroVisualScale)}px` }
                    : undefined
                }
              >
                <div
                  onMouseLeave={() => setHoveredHeroCard(null)}
                  className={
                    m
                      ? "relative w-[620px] pb-32 origin-top-left"
                      : "relative mx-auto w-full max-w-[630px] pb-24 sm:pb-32"
                  }
                  style={
                    m
                      ? {
                          transform: `scale(${heroVisualScale})`,
                          left: "4px",
                        }
                      : undefined
                  }
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-12 left-6 w-72 h-72 rounded-full bg-[#013331]/35 blur-[110px]"
                  />

                  {/* 1. Real High-Res iPad Dashboard PNG (Brings to Front on Hover/Tap) */}
                  <motion.div
                    onMouseEnter={() => setHoveredHeroCard("ipad")}
                    onClick={() =>
                      m &&
                      setHoveredHeroCard((prev) =>
                        prev === "ipad" ? null : "ipad"
                      )
                    }
                    animate={
                      hoveredHeroCard === "ipad"
                        ? { scale: 1.03, y: -6, opacity: 1 }
                        : hoveredHeroCard !== null
                          ? { scale: 0.985, y: 0, opacity: 0.92 }
                          : { scale: 1, y: 0, opacity: 1 }
                    }
                    transition={{ type: "spring", stiffness: 300, damping: 26 }}
                    style={{
                      zIndex: hoveredHeroCard === "ipad" ? 45 : 10,
                    }}
                    className={`relative w-[88%] ${
                      m ? "ml-4" : "mx-auto sm:mx-0 sm:ml-4"
                    } cursor-pointer`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/projects/rec-website/hero/ipad-dashboard.png"
                      alt="DCarbon Solar Dashboard on iPad"
                      className="w-full h-auto block drop-shadow-[0_24px_40px_rgba(0,0,0,0.22)]"
                    />
                  </motion.div>

                  {/* 2. Floating RECs Generated Card (Exact Desktop Position Preserved on Mobile) */}
                  <motion.div
                    onMouseEnter={() => setHoveredHeroCard("recs")}
                    onClick={() =>
                      m &&
                      setHoveredHeroCard((prev) =>
                        prev === "recs" ? null : "recs"
                      )
                    }
                    animate={
                      hoveredHeroCard === "recs"
                        ? { scale: 1.035, y: -8, opacity: 1 }
                        : hoveredHeroCard !== null
                          ? { scale: 0.985, y: 0, opacity: 0.92 }
                          : { scale: 1, y: 0, opacity: 1 }
                    }
                    transition={{ type: "spring", stiffness: 300, damping: 26 }}
                    className={`absolute left-[12%] bottom-0 w-[78%] rounded-[16px] p-4 bg-white border border-black/5 cursor-pointer`}
                    style={{
                      zIndex: hoveredHeroCard === "recs" ? 45 : 20,
                      boxShadow:
                        hoveredHeroCard === "recs"
                          ? "-10px -10px 30px rgba(0, 0, 0, 0.18), 16px 18px 38px rgba(1, 51, 49, 0.28)"
                          : "-8px -8px 24px rgba(0, 0, 0, 0.14), 12px 12px 28px rgba(0, 0, 0, 0.20)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#7F7F7F]/25">
                      <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#039994]">
                        <span>RECs Generated</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-[#1E1E1E]">
                        {hoveredMonth !== null ? (
                          <span className="px-2 py-0.5 rounded bg-[#056C69]/10 text-[#056C69] font-semibold">
                            {HERO_MONTHS[hoveredMonth].m}:{" "}
                            {HERO_MONTHS[hoveredMonth].recs} RECs
                          </span>
                        ) : (
                          <>
                            <span className="px-2 py-0.5 rounded bg-[#F1F1F1]">
                              All facilities ▾
                            </span>
                            <span className="px-2 py-0.5 rounded bg-[#F1F1F1]">
                              Yearly ▾
                            </span>
                            <span className="px-2 py-0.5 rounded bg-[#F1F1F1]">
                              2025 ▾
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 flex gap-2.5">
                      <div className="flex flex-col justify-between text-[8.5px] text-[#626060] pb-4 pt-3 select-none">
                        <span className="font-semibold text-[#1E1E1E] -mt-3 mb-1">
                          RECs
                        </span>
                        <span>100</span>
                        <span>75</span>
                        <span>50</span>
                        <span>25</span>
                        <span>0</span>
                      </div>

                      <div className="flex-1 grid grid-cols-12 items-end gap-2.5 h-[146px] pt-3">
                        {HERO_MONTHS.map((bar, idx) => {
                          const isHovered = hoveredMonth === idx;
                          return (
                            <button
                              key={bar.m}
                              type="button"
                              onMouseEnter={() => setHoveredMonth(idx)}
                              onMouseLeave={() => setHoveredMonth(null)}
                              onClick={(e) => {
                                e.stopPropagation();
                                setHoveredMonth(isHovered ? null : idx);
                              }}
                              className="h-full flex flex-col items-center justify-end gap-1.5 cursor-pointer group"
                            >
                              <div className="w-2.5 flex-1 rounded-full bg-[#EEEEEE] flex items-end overflow-hidden">
                                <motion.div
                                  animate={{
                                    height: `${bar.pct}%`,
                                    backgroundColor: isHovered
                                      ? "#056C69"
                                      : "#039994",
                                  }}
                                  transition={{
                                    type: "spring",
                                    stiffness: 360,
                                    damping: 28,
                                  }}
                                  className="w-full rounded-full"
                                />
                              </div>
                              <span className="text-[9px] text-[#1E1E1E]">
                                {bar.m}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>

                  {/* 3. Floating Earnings Card PNG (Exact Desktop Position Preserved on Mobile) */}
                  <motion.div
                    onMouseEnter={() => setHoveredHeroCard("earnings")}
                    onClick={() =>
                      m &&
                      setHoveredHeroCard((prev) =>
                        prev === "earnings" ? null : "earnings"
                      )
                    }
                    animate={
                      hoveredHeroCard === "earnings"
                        ? { scale: 1.04, y: -8, opacity: 1 }
                        : hoveredHeroCard !== null
                          ? { scale: 0.98, y: 0, opacity: 0.92 }
                          : { scale: 1, y: 0, opacity: 1 }
                    }
                    transition={{ type: "spring", stiffness: 300, damping: 26 }}
                    style={{
                      zIndex: hoveredHeroCard === "earnings" ? 45 : 30,
                    }}
                    className="block absolute -right-5 top-[22%] w-[56%] max-w-[345px] cursor-pointer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/projects/rec-website/hero/earnings-card.png"
                      alt="DCarbon 2025 Earnings Growth Chart"
                      className="w-full h-auto block"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            01b / PARTNER TRUST STRIP (Desktop 5-Logo Row | Mobile 2-Visible Right-to-Left Marquee)
        ================================================================ */}
        <section
          className={`bg-[#F4F8FB] border-t border-[#e5e7eb]/70 ${
            m ? "py-7 px-4" : "py-8 sm:py-10 px-5 sm:px-10 lg:px-20"
          }`}
        >
          <div className="mx-auto max-w-[1280px] flex flex-col items-center gap-[20px]">
            <div className="text-[13.5px] sm:text-[14px] leading-[20px] font-medium text-[#4C78A8] tracking-[0.02em]">
              ⌜ &nbsp;Authorized DCarbon Partners&nbsp; ⌟
            </div>

            {m ? (
              /* Mobile Marquee: ~2 partner logos visible at a time, sliding smoothly right -> left */
              <div
                className="w-full overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)",
                }}
              >
                <motion.div
                  className="flex items-center w-max"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                    <div
                      key={`${logo.name}-${idx}`}
                      className="w-[174px] px-3 flex items-center justify-center shrink-0"
                    >
                      <div
                        role="img"
                        aria-label={logo.name}
                        title={logo.name}
                        className="bg-[#4C78A8] hover:bg-[#056C69] transition-colors duration-200 cursor-pointer shrink-0"
                        style={{
                          width: Math.min(logo.w, 146),
                          height: Math.round(
                            logo.h * (Math.min(logo.w, 146) / logo.w)
                          ),
                          WebkitMaskImage: `url(${logo.src})`,
                          maskImage: `url(${logo.src})`,
                          WebkitMaskRepeat: "no-repeat",
                          maskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                          maskPosition: "center",
                          WebkitMaskSize: "contain",
                          maskSize: "contain",
                        }}
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
            ) : (
              <div className="w-full flex flex-wrap items-center justify-center sm:justify-between gap-x-8 gap-y-5">
                {PARTNER_LOGOS.map((logo) => (
                  <div
                    key={logo.name}
                    role="img"
                    aria-label={logo.name}
                    title={logo.name}
                    className="bg-[#4C78A8] hover:bg-[#056C69] transition-colors duration-200 cursor-pointer shrink-0"
                    style={{
                      width: logo.w,
                      height: logo.h,
                      WebkitMaskImage: `url(${logo.src})`,
                      maskImage: `url(${logo.src})`,
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      maskPosition: "center",
                      WebkitMaskSize: "contain",
                      maskSize: "contain",
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {!previewFoldOnly && (
        <>
      {/* ================================================================
          02 / HOW DCARBON WORKS (Pure Scroll-Driven Progression, Natural Height)
      ================================================================ */}
      <HowDCarbonWorks forceMobile={m} />

      {/* ================================================================
          03 / FOR SOLAR OWNERS (Verbatim Residential & Commercial Tabs)
      ================================================================ */}
      <section
        id="dc-owners"
        className={`mx-auto ${
          m ? "px-4 py-12" : "max-w-[1280px] px-5 sm:px-10 py-16"
        } space-y-7`}
      >
        <div className="space-y-1.5">
          <h2
            className={`${
              m
                ? "text-[28px] leading-[35px]"
                : "text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px]"
            } font-bold tracking-[-0.02em] text-[#056C69]`}
          >
            For Solar Owners
          </h2>
          <p className="text-[17px] sm:text-[19px] leading-[26px] sm:leading-[28px] font-semibold text-[#012444]">
            Turn Your Unused Production Into Income
          </p>
        </div>

        <div className="flex items-center gap-8 border-b border-[#e5e7eb]">
          {(["residential", "commercial"] as const).map((tab) => {
            const active = ownerTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setOwnerTab(tab)}
                className={`relative pb-3 text-[15px] font-semibold capitalize cursor-pointer transition-colors ${
                  active
                    ? "text-[#056C69]"
                    : "text-[#626060] hover:text-[#013331]"
                }`}
              >
                {tab}
                {active && (
                  <motion.span
                    layoutId="dc-owner-tab-bar"
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#056C69]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div
          className={`grid ${
            m
              ? "grid-cols-1 gap-8"
              : "grid-cols-1 lg:grid-cols-[512px_1fr] gap-8 lg:gap-6 items-center"
          }`}
        >
          {/* Left Column (Exact Figma Spec: 512px width, 40px gap, 24px horizontal padding, no bullets) */}
          <div className="flex flex-col items-start gap-8 sm:gap-10">
            {/* Eyebrow + CTA Pill (Frame 1000001524: padding 0 24px, gap 16px) */}
            <div
              className={`flex flex-col items-start gap-4 ${
                m ? "w-full px-4" : "px-0 sm:px-6"
              }`}
            >
              <div className="text-[19px] leading-[25px] font-semibold text-[#056C69]">
                {owner.eyebrow}
              </div>
              <DCarbonButton
                variant="primary"
                size="md"
                fullWidth={m}
                href="#dc-cta"
              >
                {owner.cta}
              </DCarbonButton>
            </div>

            {/* Benefits & Requirements (Frame 1000001525: gap 24px) */}
            <div className="flex flex-col items-start gap-6 w-full">
              {/* Benefits (Frame 1000001522: gap 12px) */}
              <div className="flex flex-col items-start gap-3 w-full">
                <div
                  className={`flex items-center gap-[14px] h-8 ${
                    m ? "px-0" : "px-4 sm:px-6"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/rec-website/solar-owners/icon-benefits.png"
                    alt=""
                    aria-hidden="true"
                    className="w-[23px] h-8 object-contain shrink-0"
                  />
                  <span className="text-[18px] leading-[21px] font-bold text-[#056C69]">
                    Benefits
                  </span>
                </div>
                <div
                  className={`border-l border-[#056C69] w-full ${
                    m ? "pl-4" : "px-4 sm:px-6"
                  }`}
                >
                  <ul className="space-y-1.5 text-[15px] sm:text-[15.5px] leading-[24px] font-normal text-[#4B5563] max-w-[400px]">
                    {owner.benefits.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Requirements (Frame 1000001523: gap 12px) */}
              <div className="flex flex-col items-start gap-3 w-full">
                <div
                  className={`flex items-center gap-[14px] h-8 ${
                    m ? "px-0" : "px-4 sm:px-6"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/rec-website/solar-owners/icon-requirements.png"
                    alt=""
                    aria-hidden="true"
                    className="w-[23px] h-8 object-contain shrink-0"
                  />
                  <span className="text-[18px] leading-[21px] font-bold text-[#056C69]">
                    Requirements
                  </span>
                </div>
                <div
                  className={`border-l border-[#056C69] w-full ${
                    m ? "pl-4" : "px-4 sm:pl-6 sm:pr-8"
                  }`}
                >
                  <ul className="space-y-1.5 text-[15px] sm:text-[15.5px] leading-[24px] font-normal text-[#4B5563] max-w-[400px]">
                    {owner.requirements.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual Banner (Exact Figma 744x382 Card + 0.56->1.00 #056C69 Gradient) */}
          <div>
            <div
              className="rounded-[16px] overflow-hidden min-h-[340px] sm:h-[382px] p-5 sm:p-8 flex flex-col justify-end relative bg-[#013331]"
              style={{
                boxShadow: "0px 12px 32px -4px rgba(3, 31, 41, 0.08)",
              }}
            >
              {/* Real AI-Generated Photorealistic Solar Banner Image with Smooth Tab Crossfade */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={owner.bannerImage}
                  src={owner.bannerImage}
                  alt={owner.bannerAlt}
                  initial={{ opacity: 0.2, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </AnimatePresence>

              {/* Exact Figma Overlay Card: padding 20px 24px, gap 8px, linear-gradient(180deg, rgba(5,108,105,0.56) 0%, #056C69 100%), rounded 12px */}
              <div
                className="relative z-10 rounded-[12px] backdrop-blur-[4px] px-6 py-5 flex flex-col items-start gap-2"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(5, 108, 105, 0.56) 0%, #056C69 100%)",
                }}
              >
                <h3 className="text-[20px] leading-[27px] sm:text-[23px] sm:leading-[32px] font-bold text-[#FFB300] tracking-[-0.01em]">
                  {owner.bannerTitle}
                </h3>
                <p
                  className="text-[15px] sm:text-[15.5px] leading-[24px] font-medium max-w-[700px]"
                  style={{ color: "rgba(255, 255, 255, 0.94)" }}
                >
                  {owner.bannerBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          04 / FOR INDUSTRY PARTNERS (Exact Figma Spec + Green Progress Pills + SVG Chart)
      ================================================================ */}
      <section
        id="dc-partners"
        ref={partnersSectionRef}
        onPointerDown={() => setPartnerPaused(true)}
        className="bg-[#F6F9FC] border-y border-[#e5e7eb]/70 overflow-hidden select-none"
      >
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-16 lg:py-20"
          } flex flex-col gap-8 lg:gap-10`}
        >
          {/* Header (Frame 427319542 / Frame 427319586) */}
          <div className={m ? "space-y-1.5" : "px-0 sm:px-6 space-y-1.5"}>
            <h2
              className={`${
                m
                  ? "text-[28px] leading-[35px]"
                  : "text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px]"
              } font-bold tracking-[-0.02em] text-[#1E1E1E]`}
            >
              For Industry Partners
            </h2>
            <p
              className={`${
                m
                  ? "text-[17px] leading-[25px]"
                  : "text-[17px] sm:text-[19px] leading-[26px] sm:leading-[28px]"
              } font-medium text-[#056C69]`}
            >
              Create New Revenue Streams from Your Solar Business
            </p>
          </div>

          {/* 4-Segment Partner Progress-Bar Pills (Desktop Wrap | Mobile Natural Edge-Clamped Scroll Row: 1st Left -> Middle Centered -> Last Right) */}
          <div
            ref={partnerPillsTrackRef}
            className={
              m
                ? "relative w-full max-w-full flex flex-nowrap items-center gap-2.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                : "px-0 sm:px-6 flex flex-wrap gap-2.5"
            }
          >
            {PARTNER_SEGMENTS.map((seg, idx) => {
              const active = idx === partnerIdx;
              const fillPct = active ? partnerProgress : 0;

              return (
                <button
                  key={seg.id}
                  ref={(el) => {
                    partnerPillRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleSelectPartner(idx)}
                  className={`relative shrink-0 overflow-hidden rounded-full text-[13.5px] sm:text-[14px] font-semibold border transition-colors cursor-pointer select-none ${
                    active
                      ? "bg-[#E2F2F1] text-[#056C69] border-[#056C69]"
                      : "bg-white text-[#374151] border-[#d6dfe8] hover:border-[#056C69] hover:text-[#056C69]"
                  }`}
                >
                  {/* Base pill label */}
                  <span className="relative z-10 inline-flex items-center gap-2 px-4 py-2 whitespace-nowrap">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={seg.icon}
                      alt=""
                      aria-hidden="true"
                      className="w-4 h-4 object-contain shrink-0"
                    />
                    <span>{seg.badge}</span>
                  </span>

                  {/* Clipped primary green #056C69 progress fill overlay */}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 bg-[#056C69] text-white inline-flex items-center gap-2 px-4 py-2 whitespace-nowrap"
                      style={{
                        clipPath: `inset(0 ${Math.max(0, 100 - fillPct)}% 0 0)`,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={seg.icon}
                        alt=""
                        aria-hidden="true"
                        className="w-4 h-4 object-contain shrink-0"
                      />
                      <span>{seg.badge}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* 2-Column Content Split (Frame 427319626: 704px left / 560px right, 16px gap) */}
          <div
            className={`grid ${
              m
                ? "grid-cols-1 gap-8"
                : "grid-cols-1 lg:grid-cols-[704fr_560fr] gap-8 lg:gap-4 items-center"
            }`}
          >
            {/* Left Content Card (Frame 427319623 / Frame 427319649) */}
            <div className="rounded-[12px] py-4 sm:py-6 sm:pb-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={partnerSeg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-start gap-8"
                >
                  <div className="flex flex-col items-start gap-4 w-full">
                    {/* Icon + Segment Title (Frame 1000001342) */}
                    <div className={m ? "flex items-center gap-3" : "flex items-center gap-3 px-0 sm:px-8"}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={partnerSeg.icon}
                        alt=""
                        aria-hidden="true"
                        className="w-8 h-8 object-contain shrink-0"
                      />
                      <span className="text-[17px] leading-[24px] font-semibold text-[#1E1E1E]">
                        {partnerSeg.badge}
                      </span>
                    </div>

                    {/* Headline + Body (Frame 427319652) */}
                    <div className="flex flex-col items-start gap-4 w-full">
                      {/* Frame 1000001339: 1px solid #056C69 left border */}
                      <div
                        className={`${
                          m ? "pl-4" : "px-4 sm:px-8"
                        } border-l border-[#056C69] w-full`}
                      >
                        <h3
                          className={`${
                            m
                              ? "text-[22px] leading-[29px]"
                              : "text-[24px] leading-[32px] sm:text-[28px] sm:leading-[36px]"
                          } font-semibold text-[#056C69] tracking-[-0.015em]`}
                        >
                          {partnerSeg.headline}
                        </h3>
                      </div>

                      {/* Frame 1000001340 */}
                      <div className={m ? "pl-4" : "px-4 sm:px-8 w-full"}>
                        <p
                          className={`${
                            m
                              ? "text-[15px] leading-[24px]"
                              : "text-[16px] leading-[26px] sm:text-[16.5px] sm:leading-[27px]"
                          } font-normal text-[#4B5563]`}
                        >
                          {partnerSeg.body}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Secondary CTA Pill */}
                  <div className={m ? "w-full px-4 pt-1" : "px-4 sm:px-8"}>
                    <DCarbonButton
                      variant="secondary"
                      size="md"
                      fullWidth={m}
                      href="#dc-cta"
                    >
                      {partnerSeg.cta}
                    </DCarbonButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Visual (Frame 1000001344: Ambient #013331 Glow + 568x420 Photo + Real Frame 3 9539 SVG) */}
            <div className="relative pb-6 sm:pb-14">
              {/* Ellipse 14 ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-10 top-14 w-[320px] h-[320px] rounded-full bg-[#013331]/30 blur-[100px]"
              />

              {/* Rectangle 4967: 16px rounded partner photo with subtle 20% dark tint */}
              <div
                className={`relative z-10 rounded-[16px] overflow-hidden shadow-lg bg-[#013331] ${
                  m ? "h-[260px]" : "h-[300px] sm:h-[420px]"
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={partnerSeg.photo}
                    src={partnerSeg.photo}
                    alt={partnerSeg.photoAlt}
                    initial={{ opacity: 0.2, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                </AnimatePresence>

                {/* Figma Rectangle 4967 linear-gradient(0deg, rgba(0,0,0,0.2), rgba(0,0,0,0.2)) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-black/20"
                />
              </div>

              {/* Exact Figma Partner Commission Chart SVG (Frame 3 9539.svg) */}
              <motion.div
                whileHover={m ? undefined : { y: -4, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className={`relative z-20 ${
                  m
                    ? "-mt-14 ml-auto w-[92%] max-w-[330px]"
                    : "sm:absolute sm:-right-4 sm:-bottom-4 -mt-14 sm:mt-0 ml-auto w-[92%] sm:w-[412px]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/projects/rec-website/partners/partner-commission-chart.svg"
                  alt="DCarbon Partner Commission performance chart"
                  className="w-full h-auto block"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          05 / FOR REC BUYERS (5-Card Carousel: 3 Full Cards + Peek of 4th Card)
      ================================================================ */}
      <section id="dc-buyers" className="overflow-x-clip">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-20"
          } space-y-8`}
        >
          <div className="space-y-3">
            <h2
              className={`${
                m
                  ? "text-[26px] leading-[33px]"
                  : "text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px]"
              } font-bold tracking-[-0.02em] text-[#1E1E1E] max-w-3xl`}
            >
              For RPS compliance, Utilities, CCA&apos;s, CARB, Green-e and
              Corporate REC Buyers
            </h2>
            <p className="text-[17px] sm:text-[19px] leading-[26px] sm:leading-[28px] font-medium text-[#056C69] max-w-2xl">
              Premium California RPS eligible book-and-claim, PCC3 and Green-e
              RECs from Distributed Solar
            </p>
            <div className="text-[15px] font-bold text-[#012444] pt-1">
              DCarbon Premium RPS RECs
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap gap-2">
                {[
                  ["CEC RPS eligible", "bg-[#E6EEF6] text-[#012444]"],
                  ["WREGIS Registered", "bg-[#DDF1F0] text-[#056C69]"],
                  ["Monthly Vintage", "bg-[#E6EEF6] text-[#012444]"],
                  ["Small-Scale Solar Origin", "bg-[#DDF1F0] text-[#056C69]"],
                  ["Time & Location Data", "bg-[#E6EEF6] text-[#012444]"],
                ].map(([label, cls]) => (
                  <span
                    key={label}
                    className={`px-3 py-1.5 rounded-md text-[13px] leading-[18px] font-medium ${cls}`}
                  >
                    {label}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous buyer program"
                  onClick={() => scrollBuyersBy(-1)}
                  className="w-9 h-9 rounded-full border border-[#056C69] text-[#056C69] flex items-center justify-center hover:bg-[#056C69]/10 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next buyer program"
                  onClick={() => scrollBuyersBy(1)}
                  className="w-9 h-9 rounded-full bg-[#00B4AE]/25 text-[#013331] flex items-center justify-center hover:bg-[#00B4AE]/40 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal 5-Card Carousel: Mathematically Exact 3 Full Cards + 25% of 4th Card */}
          <div
            ref={buyersTrackRef}
            className={`flex flex-row items-start ${
              m ? "gap-4" : "gap-6"
            } overflow-x-auto scroll-smooth snap-x snap-mandatory py-6 -my-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
          >
            {BUYER_CARDS.map((card, idx) => (
              <div
                key={card.title}
                onMouseEnter={() => setFocusedBuyer(idx)}
                className={`group shrink-0 snap-start flex flex-col items-start overflow-hidden bg-white border border-transparent hover:border-[#056C69] hover:-translate-y-1 rounded-[12px] transition-all duration-300 ${
                  m
                    ? "w-[calc((100%-16px)/1.25)] h-[396px]"
                    : "w-[calc((100%-16px)/1.25)] md:w-[calc((100%-48px)/2.25)] lg:w-[calc((100%-72px)/3.25)] h-[416px]"
                }`}
                style={{
                  boxShadow: "0px 6px 20px rgba(1, 36, 68, 0.10)",
                }}
              >
                {/* Top Photo Header (Balanced 184px height) */}
                <div className="w-full h-[184px] bg-[#4C78A8] overflow-hidden shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                {/* Card Body & Footer (Crisp proportional height, zero awkward empty void) */}
                <div
                  className={`w-full flex-1 flex flex-col justify-between items-start ${
                    m ? "p-5 gap-4" : "p-6 gap-4"
                  }`}
                >
                  {/* Title + Description */}
                  <div className="flex flex-col items-start gap-2 w-full">
                    <h3 className="text-[19px] leading-[26px] sm:text-[20px] sm:leading-[27px] font-semibold text-[#1E1E1E]">
                      {card.title}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15px] leading-[23px] font-normal text-[#4B5563]">
                      {card.desc}
                    </p>
                  </div>

                  {/* Dashed Footer Tertiary Action */}
                  <div className="w-full h-[46px] border-t border-dashed border-[#ADAEBC] flex items-end shrink-0">
                    <DCarbonButton variant="tertiary" size="sm" href="#dc-cta">
                      {card.cta}
                    </DCarbonButton>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-12 sm:pt-16 text-center max-w-3xl mx-auto space-y-3">
            <div className="text-[20px] sm:text-[22px] leading-[28px] font-bold text-[#056C69]">
              CA RPS reaches 52% renewables by 2027.
            </div>
            <p className="text-[15px] sm:text-[15.5px] leading-[25px] text-[#4B5563]">
              Get ahead of RPS increases and the Scope 2 transition to time &amp;
              location dependent energy. TREC future delivery prices are already
              increasing over 2x from last year due to demand. Speak with us to
              secure high quality renewable supplies before shortfalls begin and
              prices climb further.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          06 / SELL AND EARN FROM SOLAR RECS (Slanted Dark Pine Option B + 4 SVG Slides)
      ================================================================ */}
      <section
        id="dc-platform"
        ref={platformSectionRef}
        onPointerDown={() => setPlatformPaused(true)}
        className="relative bg-white overflow-hidden select-none"
      >
        {/* Slanted #013331 Dark Pine Backdrop (Exact Option B 4° diagonal cut) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#013331]"
          style={{
            clipPath: m
              ? "polygon(0 0%, 100% 3%, 100% 100%, 0% 97%)"
              : "polygon(0 0%, 100% 9.8%, 100% 100%, 0% 90.2%)",
          }}
        >
          {/* Figma Ellipse 42: Centered golden ambient glow behind the iPad */}
          <div
            className="absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 w-[326px] h-[326px] rounded-full"
            style={{
              background: "rgba(255, 223, 34, 0.8)",
              filter: "blur(200px)",
            }}
          />
        </div>

        {/* Main Content Stack (Frame 427319553: max 1280px, gap 48px) */}
        <div
          className={`relative z-10 mx-auto text-white ${
            m
              ? "px-4 py-20 gap-9"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 pt-28 pb-28 lg:pt-[130px] lg:pb-[130px] gap-10 lg:gap-12"
          } flex flex-col items-center`}
        >
          {/* Header (Harmonized Section Scale) */}
          <div className="w-full max-w-[1232px] px-0 sm:px-6 flex flex-col items-center gap-2 text-center">
            <h2
              className={`${
                m
                  ? "text-[28px] leading-[35px]"
                  : "text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px]"
              } font-bold tracking-[-0.02em] text-white`}
            >
              Sell and Earn from Solar RECs
            </h2>
            <p
              className={`${
                m
                  ? "text-[15.5px] leading-[24px]"
                  : "text-[16.5px] sm:text-[18px] leading-[26px] sm:leading-[28px]"
              } font-normal text-white/90 max-w-[66ch]`}
            >
              Turn-Key REC Management, Automation and partnering to simplify
              TREC earnings.
            </p>
          </div>

          {/* Center 748x356 iPad SVG Mockup Showcase */}
          <div className="w-full max-w-[748px] aspect-[748/356] relative flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={platformSlide.id}
                src={platformSlide.mockup}
                alt={platformSlide.mockupAlt}
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.99 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-contain block select-none"
              />
            </AnimatePresence>
          </div>

          {/* Full-Width Image-Timer Track (Line 12 #056C69 + Line 13 #FFDF22 quarter progress) */}
          <div className="w-full relative h-[2px] bg-[#056C69] overflow-hidden">
            <div
              className="absolute top-0 bottom-0 bg-[#FFDF22]"
              style={{
                left: `${platformIdx * 25}%`,
                width: `${(Math.max(platformProgress, 4) / 100) * 25}%`,
              }}
            />
          </div>

          {/* Platform Feature Pillars: Desktop 4-Col Grid | Mobile Single Active Pillar Auto-Switching on Timer */}
          {m ? (
            <div className="w-full flex flex-col items-center gap-5">
              <div className="w-full min-h-[120px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={platformSlide.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full flex flex-row items-center gap-4 px-4 py-3 rounded-[12px] bg-white/[0.04] border border-white/10"
                  >
                    <div className="h-[52px] pl-3.5 pr-1 border-l-2 border-[#FFDF22] flex items-center shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={platformSlide.icon}
                        alt=""
                        aria-hidden="true"
                        className="h-[44px] w-auto max-w-[48px] object-contain shrink-0"
                      />
                    </div>
                    <p className="text-[15px] leading-[23px] font-medium text-white text-left">
                      {platformSlide.title}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Mobile Pillar Selector Dots */}
              <div className="flex items-center justify-center gap-2">
                {PLATFORM_SLIDES.map((slide, idx) => {
                  const active = idx === platformIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      aria-label={`Show platform feature ${idx + 1}: ${slide.title}`}
                      onClick={() => handleSelectPlatform(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? "w-7 bg-[#FFDF22]"
                          : "w-2 bg-white/30 hover:bg-white/55"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {PLATFORM_SLIDES.map((slide, idx) => {
                const active = idx === platformIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => handleSelectPlatform(idx)}
                    className={`group flex flex-col items-start gap-4 text-left transition-opacity duration-300 cursor-pointer ${
                      active ? "opacity-100" : "opacity-[0.32] hover:opacity-75"
                    }`}
                    style={
                      active
                        ? {
                            filter: "drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))",
                          }
                        : undefined
                    }
                  >
                    {/* Top Icon Row with 1px solid #FFDF22 left border (h 56px, px 24px) */}
                    <div className="w-full h-[56px] px-6 border-l border-[#FFDF22] flex items-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={slide.icon}
                        alt=""
                        aria-hidden="true"
                        className="h-[50px] w-auto max-w-[54px] object-contain shrink-0"
                      />
                    </div>

                    {/* Feature Description */}
                    <div className="w-full px-6">
                      <p className="text-[15px] lg:text-[16px] leading-[24px] lg:leading-[25px] font-medium text-white">
                        {slide.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ================================================================
          07 / FREQUENTLY ASKED QUESTIONS (Exact Figma Spec + One Open at a Time)
      ================================================================ */}
      <section id="dc-faq" className="bg-white">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14 gap-8"
              : "max-w-[1080px] px-5 sm:px-10 lg:px-0 py-16 lg:py-20 gap-10 lg:gap-12"
          } flex flex-col items-center`}
        >
          {/* Heading */}
          <h2
            className={`${
              m
                ? "text-[28px] leading-[35px]"
                : "text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px]"
            } font-bold tracking-[-0.02em] text-[#012444] text-center px-4 sm:px-6`}
          >
            Frequently Asked Questions
          </h2>

          {/* FAQ Cards Stack (Frame 1000001372: centered 768px cards, 16px gap, 8px radius, one expanded at a time) */}
          <div className="w-full max-w-[768px] flex flex-col gap-4">
            {FAQ_LIST.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="w-full rounded-[8px] bg-[#056C69] text-white overflow-hidden transition-shadow hover:shadow-md"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className={`w-full ${
                      m ? "px-5" : "px-6"
                    } pt-4 ${
                      isOpen ? "pb-2" : "pb-4"
                    } flex items-center justify-between gap-6 text-left cursor-pointer transition-[padding] duration-200`}
                  >
                    <span
                      className={`${
                        m
                          ? "text-[16.5px] leading-[24px]"
                          : "text-[17.5px] leading-[26px] sm:text-[19px] sm:leading-[28px]"
                      } font-semibold text-white`}
                    >
                      {item.q}
                    </span>

                    {/* Exact Figma 24x24 Plus / Minus Stroke Icon (18px x 2.25px white bars) */}
                    <span
                      className="relative w-6 h-6 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <span className="w-[18px] h-[2.25px] bg-white rounded-full block" />
                      <span
                        className={`absolute w-[2.25px] h-[18px] bg-white rounded-full transition-all duration-200 ${
                          isOpen
                            ? "scale-y-0 opacity-0"
                            : "scale-y-100 opacity-100"
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className={m ? "px-5 pb-4" : "px-6 pb-4"}>
                          <div className="pt-2 border-t border-[#039994]">
                            <p className="text-[15px] sm:text-[16px] leading-[24px] font-medium text-[#E5E7EB]">
                              {item.a}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Contact Us Prompt */}
          <div className="text-center text-[15.5px] sm:text-[16.5px] leading-[26px] font-normal text-[#012444] px-4 sm:px-6">
            Can&apos;t find what you&apos;re looking for?{" "}
            <a
              href="#dc-cta"
              className="font-semibold text-[#056C69] underline underline-offset-4 hover:text-[#013331] transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================
          08 / FACILITY SUCCESS STORY (Exact Figma Spec + 3 Editorial Photos)
      ================================================================ */}
      <section id="dc-story" className="bg-white">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-10 gap-6"
              : "max-w-[1160px] px-5 sm:px-10 lg:px-0 py-10 lg:py-12 gap-7"
          } flex flex-col items-center`}
        >
          {/* Success Story Card (1160px, padding 24px, gap 36px, #FAFDFD, 1.25px rgba(3,153,148,0.55), rounded 20px) */}
          <div
            className="w-full rounded-[20px] bg-[#FAFDFD] p-5 sm:p-6 flex flex-col gap-7 sm:gap-9"
            style={{
              border: "1.25px solid rgba(3, 153, 148, 0.55)",
              boxShadow: "0px 12px 32px -4px rgba(3, 31, 41, 0.16)",
            }}
          >
            {/* Top 2-Column Split (560.75fr / 504.75fr, gap 44px) */}
            <div
              className={`grid ${
                m
                  ? "grid-cols-1 gap-6"
                  : "grid-cols-1 lg:grid-cols-[560fr_504fr] gap-7 lg:gap-11 items-center"
              }`}
            >
              {/* Left Media Panel (290px height, 14px radius, photo + subtle Figma gradient wash) */}
              <div className="relative rounded-[14px] overflow-hidden min-h-[250px] sm:h-[290px] p-6 sm:p-7 flex flex-col justify-between text-white bg-[#056C69]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={story.photo}
                    src={story.photo}
                    alt={story.photoAlt}
                    initial={{ opacity: 0.2, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                </AnimatePresence>

                {/* Subtle brand-tinted legibility gradient preserving photo richness */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(106.7deg, rgba(1, 36, 68, 0.42) 0%, rgba(5, 108, 105, 0.68) 76.92%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#013331]/70 via-transparent to-[#012444]/35"
                />

                <div className="relative z-10 text-[12px] leading-[16px] font-semibold uppercase tracking-[0.12em] text-white/95">
                  {story.tag}
                </div>
                <div className="relative z-10 text-[19px] sm:text-[21px] leading-[26px] sm:leading-[28px] font-bold text-white max-w-[360px]">
                  {story.visualTitle}
                </div>
              </div>

              {/* Right Story Copy (gap 16px) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={story.heading}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-start gap-4"
                >
                  <h3 className="text-[23px] leading-[30px] sm:text-[27px] sm:leading-[34px] font-bold tracking-[-0.015em] text-[#012444]">
                    {story.heading}
                  </h3>
                  <p className="text-[15.5px] leading-[25px] font-normal text-[#4B5563]">
                    {story.body}
                  </p>

                  <div className="flex flex-col items-start gap-3">
                    <div className="flex flex-col items-start">
                      <span className="text-[16.5px] leading-[23px] font-bold text-[#056C69]">
                        {story.author}
                      </span>
                      <span className="text-[14px] leading-[20px] font-normal text-[#4B5563]">
                        {story.role}
                      </span>
                    </div>
                    <DCarbonButton
                      variant="tertiary"
                      size="sm"
                      underline
                      onClick={() =>
                        notify("Full story article opens in production")
                      }
                    >
                      Read the full story
                    </DCarbonButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Exact Figma Divider Line (Rectangle 4984: 1px #00B4AE) */}
            <div className="w-full h-[1px] bg-[#00B4AE]" />

            {/* Bottom 2-Column Metrics */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12">
              <div className="flex flex-col items-center gap-1.5 text-center">
                <div className="text-[32px] sm:text-[36px] leading-[42px] font-bold text-[#012444]">
                  {story.m1Val}
                </div>
                <p className="text-[14.5px] sm:text-[15px] leading-[22px] font-normal text-[#4B5563] max-w-[420px]">
                  {story.m1Desc}
                </p>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <div className="text-[32px] sm:text-[36px] leading-[42px] font-bold text-[#012444]">
                  {story.m2Val}
                </div>
                <p className="text-[14.5px] sm:text-[15px] leading-[22px] font-normal text-[#4B5563] max-w-[420px]">
                  {story.m2Desc}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Pagination Dots (18px x 18px, 14px gap, 1.5px solid #056C69, active #FFB300) */}
          <div className="flex items-center justify-center gap-[14px]">
            {STORIES.map((s, idx) => {
              const active = storyIdx === idx;
              return (
                <button
                  key={s.heading}
                  type="button"
                  onClick={() => setStoryIdx(idx)}
                  aria-label={`View success story ${idx + 1}`}
                  className={`w-[18px] h-[18px] rounded-full border-[1.5px] border-[#056C69] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#FFB300]"
                      : "bg-white hover:bg-[#FFB300]/30"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          09 / CONVERSION CTA BANNER (Exact Figma Spec)
      ================================================================ */}
      <section id="dc-cta" className="bg-[#056C69]">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-14 lg:py-20"
          }`}
        >
          <div
            className={`flex flex-col ${
              m ? "gap-8" : "lg:flex-row lg:justify-between lg:items-start gap-10 lg:gap-14"
            }`}
          >
            {/* Left Copy & 2 Pill Buttons (Centered & Full Width on Mobile) */}
            <div
              className={`flex flex-col gap-4 max-w-[820px] ${
                m ? "items-center text-center w-full" : "items-start"
              }`}
            >
              <h2 className="text-[24px] sm:text-[28px] leading-[32px] sm:leading-[36px] font-bold tracking-[-0.015em] text-white">
                Ready to Unlock Your Solar&apos;s Full Potential?
              </h2>
              <p className="text-[15.5px] sm:text-[16px] leading-[25px] font-normal text-[#E5E7EB]">
                For many solar facility owners in California, the energy
                generated is only half the story. DCarbon turns that production
                into verified revenue streams without new hardware or
                operational disruption.
              </p>

              <div
                className={
                  m
                    ? "w-full px-4 flex flex-col items-center gap-[18px] pt-2"
                    : "flex flex-wrap items-center gap-3.5 pt-1"
                }
              >
                {/* Primary on Dark: Enroll as Solar Owner */}
                <DCarbonButton
                  variant="primary"
                  tone="on-dark"
                  size="md"
                  fullWidth={m}
                  onClick={() =>
                    notify("Solar owner enrollment opens in production")
                  }
                >
                  Enroll as Solar Owner
                </DCarbonButton>

                {/* Secondary on Dark: Become a Partner */}
                <DCarbonButton
                  variant="secondary"
                  tone="on-dark"
                  size="md"
                  fullWidth={m}
                  onClick={() =>
                    notify("Partner registration opens in production")
                  }
                >
                  Become a Partner
                </DCarbonButton>
              </div>
            </div>

            {/* Right REC Buyer Sales Block */}
            <div
              className={`flex flex-col gap-2.5 shrink-0 w-full lg:w-[290px] ${
                m ? "items-center text-center pt-2 border-t border-white/15" : "items-start"
              }`}
            >
              <div className="text-[16px] leading-[23px] font-semibold text-white">
                Looking to purchase CEC certified or Green-e TRECs?
              </div>
              <DCarbonButton
                variant="tertiary"
                tone="on-dark"
                size="md"
                underline
                onClick={() => notify("REC Buyer sales desk opens in production")}
              >
                Contact Sales
              </DCarbonButton>
            </div>
          </div>
        </div>
      </section>
        </>
      )}
        </>
      )}

      {/* ================================================================
          10 / DEEP PINE FOOTER (#013331 — Exact Figma Spec)
      ================================================================ */}
      {!previewFoldOnly && (
      <footer className="bg-[#013331] text-white">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14 gap-10"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-14 lg:py-20 gap-10 lg:gap-14"
          } flex flex-col`}
        >
          {/* Top Accent Rule (Image-timer: #056C69 full line + 400px glowing #FFDF22 right bar) */}
          <div className="relative w-full h-[2px] bg-[#056C69]">
            <div
              className="absolute right-0 top-0 bottom-0 w-1/2 sm:w-[400px] bg-[#FFDF22]"
              style={{ boxShadow: "0px 4px 16px #FFB300" }}
            />
          </div>

          {/* 5-Column Footer Row (Frame 427319560: gap 40px) */}
          <div
            className={`grid ${
              m
                ? "grid-cols-1 gap-9"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-[334fr_192fr_192fr_192fr_210fr] gap-10"
            } items-start`}
          >
            {/* Brand Column (334px, gap 24px) */}
            <div className="flex flex-col items-start gap-6">
              <button
                type="button"
                onClick={() => navigateToHomeSection("dc-top", "owners")}
                aria-label="DCarbon Solutions Home"
                className="cursor-pointer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/projects/rec-website/hero/dcarbon-official-logo-dark.png"
                  alt="DCarbon Solutions"
                  className="h-[48px] w-auto block"
                />
              </button>
              <p className="text-[15.5px] leading-[24px] font-normal text-white/85 max-w-[320px]">
                Unlocking the full value of solar energy through certified TREC
                monetization.
              </p>

              {/* Social Icons Row (26px icons in #039994, gap 24px) */}
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  aria-label="DCarbon LinkedIn"
                  onClick={() => notify("LinkedIn profile opens in production")}
                  className="text-[#039994] hover:text-[#FFDF22] transition-colors cursor-pointer"
                >
                  <SocialLinkedInIcon className="w-7 h-7" />
                </button>
                <button
                  type="button"
                  aria-label="DCarbon X / Twitter"
                  onClick={() => notify("Twitter / X profile opens in production")}
                  className="text-[#039994] hover:text-[#FFDF22] transition-colors cursor-pointer"
                >
                  <SocialXIcon className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* COMPANY Column */}
            <div className="flex flex-col items-start gap-5">
              <div className="text-[13px] leading-[18px] font-semibold uppercase tracking-[0.12em] text-[#00B4AE]">
                Company
              </div>
              <ul className="flex flex-col items-start gap-3.5 text-[15px] leading-[22px] font-normal text-white/90">
                {[
                  ["About", "dc-how"],
                  ["Team", "team"],
                  ["Careers", "careers"],
                  ["Press", "press"],
                ].map(([label, target]) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() =>
                        target === "team"
                          ? navigateToTeam()
                          : target === "careers"
                            ? navigateToCareers()
                            : target === "press"
                              ? navigateToPress()
                              : navigateToHomeSection(target, "resources")
                      }
                      className="hover:text-[#FFDF22] transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* PLATFORM Column */}
            <div className="flex flex-col items-start gap-5">
              <div className="text-[13px] leading-[18px] font-semibold uppercase tracking-[0.12em] text-[#00B4AE]">
                Platform
              </div>
              <ul className="flex flex-col items-start gap-3.5 text-[15px] leading-[22px] font-normal text-white/90">
                {(
                  [
                    ["For Owners", "dc-owners", "owners"],
                    ["For Partners", "dc-partners", "partners"],
                    ["For Buyers", "dc-buyers", "buyers"],
                    ["Features", "dc-platform", "resources"],
                  ] as const
                ).map(([label, target, navKey]) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => navigateToHomeSection(target, navKey)}
                      className="hover:text-[#FFDF22] transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* RESOURCES Column */}
            <div className="flex flex-col items-start gap-5">
              <div className="text-[13px] leading-[18px] font-semibold uppercase tracking-[0.12em] text-[#00B4AE]">
                Resources
              </div>
              <ul className="flex flex-col items-start gap-3.5 text-[15px] leading-[22px] font-normal text-white/90">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateToHomeSection("dc-faq", "resources")}
                    className="hover:text-[#FFDF22] transition-colors cursor-pointer"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateToHomeSection("dc-story", "resources")}
                    className="hover:text-[#FFDF22] transition-colors cursor-pointer"
                  >
                    Blog
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={navigateToHelpCenter}
                    className="hover:text-[#FFDF22] transition-colors cursor-pointer"
                  >
                    Help Center
                  </button>
                </li>
              </ul>
            </div>

            {/* CONTACT Column (with #039994 Icons) */}
            <div className="flex flex-col items-start gap-5">
              <div className="text-[13px] leading-[18px] font-semibold uppercase tracking-[0.12em] text-[#00B4AE]">
                Contact
              </div>
              <ul className="flex flex-col items-start gap-3.5 text-[15px] leading-[22px] font-normal text-white/90">
                <li>
                  <button
                    type="button"
                    onClick={() => notify("info@dcarbon.solutions (preview mode)")}
                    className="inline-flex items-center gap-3.5 hover:text-[#FFDF22] transition-colors cursor-pointer"
                  >
                    <MatMail className="w-[18px] h-[18px] text-[#039994] shrink-0" />
                    <span>info@dcarbon.solutions</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => notify("+1 (858) 201-9204 (preview mode)")}
                    className="inline-flex items-center gap-3.5 hover:text-[#FFDF22] transition-colors cursor-pointer"
                  >
                    <MatCall className="w-[18px] h-[18px] text-[#039994] shrink-0" />
                    <span>+1 (858) 201-9204</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => notify("LinkedIn profile opens in production")}
                    className="inline-flex items-center gap-3.5 hover:text-[#FFDF22] transition-colors cursor-pointer"
                  >
                    <SocialLinkedInIcon className="w-[18px] h-[18px] text-[#039994] shrink-0" />
                    <span>LinkedIn</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => notify("Twitter / X profile opens in production")}
                    className="inline-flex items-center gap-3.5 hover:text-[#FFDF22] transition-colors cursor-pointer"
                  >
                    <SocialXIcon className="w-[16px] h-[16px] text-[#039994] shrink-0" />
                    <span>Twitter</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Compliance Bar */}
          <div className="w-full flex items-center justify-center gap-4 text-[14px] leading-[22px] font-normal">
            {!m && <div className="hidden lg:block flex-1 h-[1px] bg-[#056C69]" />}

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
              <span className="text-white">© 2026 DCarbon Solutions, Inc.</span>
              <span className="w-[1px] h-4 bg-[#7CABDE] hidden sm:inline-block" aria-hidden="true" />
              <button
                type="button"
                onClick={() => notify("Privacy Policy opens in production")}
                className="text-[#5EEAD4] hover:text-white transition-colors cursor-pointer"
              >
                Privacy
              </button>
              <span className="w-[1px] h-4 bg-[#7CABDE] hidden sm:inline-block" aria-hidden="true" />
              <button
                type="button"
                onClick={() => notify("Terms of Service opens in production")}
                className="text-[#5EEAD4] hover:text-white transition-colors cursor-pointer"
              >
                Terms
              </button>
              <span className="w-[1px] h-4 bg-[#7CABDE] hidden sm:inline-block" aria-hidden="true" />
              <span className="text-white">Registered with CEC, WREGIS, WECC</span>
            </div>

            {!m && <div className="hidden lg:block flex-1 h-[1px] bg-[#056C69]" />}
          </div>
        </div>
      </footer>
      )}

      {/* Watch How It Works Overview Modal */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoModalOpen(false)}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-white text-[#013331] p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#056C69]">
                  How DCarbon Works
                </span>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  className="p-1 rounded-full hover:bg-[#f3f4f6] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="space-y-2.5 text-sm text-[#595959]">
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#056C69] shrink-0 mt-0.5" />
                  <span>
                    <strong>Register with DCarbon for Free:</strong> Authorize
                    automated utility data sharing and enroll in just a few
                    minutes.
                  </span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#056C69] shrink-0 mt-0.5" />
                  <span>
                    <strong>Turn-key Certification:</strong> We handle system
                    certifications and monthly TREC reporting to regional energy
                    authorities.
                  </span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#056C69] shrink-0 mt-0.5" />
                  <span>
                    <strong>You Earn:</strong> We sell certified RECs/TRECs to
                    renewable energy buyers and share the earnings with you.
                  </span>
                </li>
              </ol>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preview Mode Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed bottom-5 right-5 z-[110] px-4 py-2.5 rounded-full bg-[#013331] text-white text-xs font-medium shadow-xl border border-white/15"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
