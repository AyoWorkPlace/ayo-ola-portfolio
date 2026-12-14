export interface CaseStudyLens {
  title: string;
  tag: string;
  points: string[];
}

export interface InteractiveGuideSpec {
  heading: string;
  summary: string;
  included: string[];
  excludedNote?: string;
}

export interface ProjectItem {
  id: "wkforce" | "rec-website" | "stealth-mobile-app";
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  statusTone: "live" | "prelaunch" | "shipped";
  role: string;
  scopeNote?: string;
  interactiveGuide?: InteractiveGuideSpec;
  impactHeadline: string;
  summary: string;
  stack: string[];
  /** Visual screenshots (with src) or structured architecture deliverables (without src) */
  figmaGallery: {
    label: string;
    caption: string;
    src?: string;
    tag?: string;
  }[];
  lenses: {
    ux: CaseStudyLens;
    engineering: CaseStudyLens;
    aiAndVelocity: CaseStudyLens;
  };
  metrics: { label: string; value: string }[];
}

export const SITE_CONFIG = {
  displayName: "Ayo Ola",
  monogram: "AYO OLA",
  title: "AI Product & Design Engineer",
  tagline:
    "Designing intelligent systems, generative interfaces, and precision software products—from first wireframe to deployed code.",
  location: "Remote · Available Worldwide",
  availability: "AVAILABLE FOR ROLES",
  /** Update these links anytime — they propagate everywhere (Header, Footer, Cmd+K, Role Fit) */
  email: "ayoworkplace@gmail.com",
  socials: {
    github: "https://github.com/AyoWorkPlace",
    linkedin: "https://www.linkedin.com/in/ayo-ola-43836b25b/",
    x: "https://x.com/ayowkp",
    resume: "/Ayo-Ola-Resume-AI-Product-Design-Engineer.pdf",
  },
  stats: [
    { label: "FOCUS", value: "0 → 1 Product & Design Systems" },
    { label: "DISCIPLINES", value: "UX · Frontend · Applied AI" },
    { label: "STATUS", value: "Ready to ship immediately" },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "wkforce",
    index: "01",
    title: "Wkforce",
    subtitle: "AI-Matched Talent & Autonomous Agent Execution Platform",
    category: "Enterprise AI SaaS · Design Engineering",
    year: "2026",
    status: "Live Interactive 5-Module Build · Desktop, Tablet & Mobile",
    statusTone: "live",
    role: "Product Designer & Design Engineer (Tenyne Innovation Limited)",
    scopeNote:
      "Scope & Attribution: Designed and engineered during my 1.5 years at Tenyne Innovation Limited (6-month internship + 1-year product role). After co-designing earlier workspace modules, our team rebuilt Wkforce to make AI-matched hiring and agent execution approachable for non-technical users. I owned the UX refinement, Figma system cleanup, and CSS-to-code frontend implementation across the 5 interactive modules hosted below. The marketing site and other workspace tabs were led by teammates and remain intentionally inactive for honest attribution.",
    interactiveGuide: {
      heading: "What You Can Explore in This Live Prototype",
      summary:
        "Switch between Employer (Ebi Okafor) and Talent (Tara Adeyemi), toggle Light / Dark mode, and test Desktop, Tablet, and Mobile layouts—including the 1:1 scroll-along mobile header and bottom-sheet navigation.",
      included: [
        "Work List & Work Detail (7 contract & AI agent archetypes, Plan, Collaboration, Delivery & Verification drawers)",
        "Workforce & AI Agents Directory (Overview, People & Teams, Company Delegation, Agent Controls & Emergency Stop)",
        "Account → Plan & Billing, Referrals & Reviews (3-step plan upgrade, usage limits, modals & verified reviews)",
        "Account → Teams (17 Leader & Member flows: profile editing, invitations, permissions, readiness & finance splits)",
        "Help & Support (Unified Hub, 8 Getting Started Guides, Ticket List, New Ticket form & 3 ticket detail states)",
      ],
      excludedNote:
        "Honest scope note: Sidebar items owned by other teammates (Console, Today, Find Work, Inbox, Profile, Security, Settings, Expertise, Portfolio, and Rates) are intentionally inactive—clicking any of them displays a clear attribution notice instead of dead links.",
    },
    impactHeadline:
      "Simplified complex human-and-AI-agent contracts, milestone verification, billing, and team permissions into one calm workspace built for non-technical teams.",
    summary:
      "Modern AI workspaces often bury users in developer jargon and fragmented dashboards. On Wkforce—a platform that turns plain-language briefs into semantically matched talent and autonomous AI agents—I owned the UX polish, Figma design system unification, and production frontend code across 5 core execution modules.",
    stack: [
      "Enterprise AI UX",
      "Figma Design Systems",
      "Light & Dark Tokens",
      "Next.js · React · TypeScript",
      "Responsive Design Engineering",
    ],
    figmaGallery: [
      {
        label: "Work List & Multi-Archetype Detail Flows",
        tag: "MODULE 01",
        caption:
          "Employer and Talent perspectives covering active contracts, milestone review drawers, counteroffer modals, dispute states, and AI agent verification checkpoints.",
      },
      {
        label: "Workforce & Connected AI Agents Directory",
        tag: "MODULE 02",
        caption:
          "Unified directory for external professionals, contracted teams, internal company delegation, and connected AI agents with budget ceilings and emergency stop controls.",
      },
      {
        label: "Plan & Billing, Referrals & Contract Reviews",
        tag: "MODULE 03",
        caption:
          "3-step subscription upgrade workflow with prorated checkout math, usage limit alerts, lifecycle modals (Pause/Cancel/Payment Methods), referral tracking, and verified reviews.",
      },
      {
        label: "Teams Management & Help Center",
        tag: "MODULES 04–05",
        caption:
          "Leader and Member team governance (invitations, readiness checks, finance allocations) paired with a searchable Help Hub, 8 getting-started guides, and full support ticket lifecycle.",
      },
    ],
    lenses: {
      ux: {
        title: "UX & Product Judgment",
        tag: "DESIGN",
        points: [
          "Re-architected dense multi-party workflows so non-technical founders can review human deliverables and AI agent verification checkpoints using one consistent mental model.",
          "Designed explicit role boundaries between Employer Owner and Talent views, plus full real-world edge cases: disputed milestones, paused subscriptions, usage limit alerts, and emergency agent stops.",
          "Tailored Phone and Tablet ergonomics with a fixed 5-icon bottom bar, bottom-anchored Account/Help sheets, avatar-to-account routing, and 1:1 scroll-along headers that glide back on upward scroll.",
        ],
      },
      engineering: {
        title: "Design-to-Code System Craft",
        tag: "CODE",
        points: [
          "Unified every module under one semantic Light + Dark token system (#5C2D91 / #9E74D6 accents, neutral paper/obsidian surfaces, 4px controls, 8px cards, and soft hairlines).",
          "Engineered CSS @container-responsive grids so KPI strips, 2-column detail layouts, and 4-tier pricing tables adapt seamlessly across Phone, Tablet, and Desktop without clipped labels.",
          "Shipped accessible keyboard and focus polish across every drawer and modal—including scoped Escape-key capture so inner overlays never unexpectedly exit the host workspace.",
        ],
      },
      aiAndVelocity: {
        title: "AI-Native Workflow & Shipping Velocity",
        tag: "AI + SPEED",
        points: [
          "Moved rapidly from early product explorations into unified Figma design systems—fixing hierarchy, spacing, typography, and real-world edge states before shipping.",
          "Translated cleaned Figma specifications directly into structured, maintainable React/TypeScript production modules using AI-assisted engineering with rigorous visual QA.",
          "Verified every interactive module across Desktop (1440px), Tablet (768px), and Mobile (390px) viewports in live browser audits with zero console errors or layout overflow.",
        ],
      },
    },
    metrics: [
      { label: "Owned Modules", value: "5 Core Flows" },
      { label: "Coverage", value: "Desktop · Tablet · Mobile" },
      { label: "Execution", value: "Figma → Production UI" },
    ],
  },
  {
    id: "rec-website",
    index: "02",
    title: "DCarbon Website",
    subtitle: "DCarbon Solutions — 8-Page Climate-Fintech Public Website",
    category: "Climate Tech · Design Engineering",
    year: "2026",
    status: "Live Interactive 8-Page Build · Desktop & Mobile",
    statusTone: "live",
    role: "Lead Website Designer & Design Engineer (Tenyne Innovation Limited)",
    scopeNote:
      "Scope & Attribution: Designed during my role at Tenyne Innovation Limited. I owned DCarbon Solutions' 8-page public website—Home, Team & Advisory Board, Careers, Job Detail, Media Center, Press Article, Help Center, and Guide Article—and engineered the responsive interactive build hosted below. The internal REC registry platform was designed prior to me joining.",
    interactiveGuide: {
      heading: "What You Can Explore in This Live Website",
      summary:
        "Navigate across all 8 responsive pages directly inside the preview—switch between Desktop and Mobile 390px views, filter guides, test the job application form, and inspect interactive micro-details.",
      included: [
        "Home (3-layer hover Hero, cursor-reactive ambient glow, scroll-driven How It Works, Partner progress tabs & FAQ)",
        "Team & Advisory Board (expanding 5-leader showcase, Three Pillars operating model & 7-member advisory board)",
        "Careers & Job Detail (open role directory linking to full role specification and interactive application form)",
        "Media Center & Press Article (press kit, category filters, pagination & full long-form press reader)",
        "Help Center & Guide Article (instant search, role pathways, filterable Power Guides & scroll-spy Table of Contents)",
      ],
      excludedNote:
        "Honest scope note: Login and Get Started CTAs route to DCarbon's internal REC registry platform, which was designed prior to my tenure and is intentionally excluded from this public website showcase.",
    },
    impactHeadline:
      "Turned California's complex Tradeable Renewable Energy Certificate (TREC) market into an 8-page responsive web experience—routing Solar Owners, Industry Partners, and REC Buyers to clear revenue and compliance value in seconds.",
    summary:
      "Most solar homeowners and commercial operators never monetize their unused clean generation because WREGIS registration, CEC RPS rules, and PCC3 compliance read like dense regulatory legalese. I designed DCarbon Solutions' complete 8-page public website and engineered a responsive Desktop + Mobile 390px build directly inside this portfolio so reviewers can experience every flow firsthand.",
    stack: [
      "Multi-Persona Web UX",
      "Figma Design System",
      "WCAG AA+ Accessibility",
      "Next.js · React · TypeScript",
      "Tailwind CSS · Framer Motion",
    ],
    figmaGallery: [
      {
        label: "Home Hero — Instant TREC Value Story",
        caption:
          "Above-the-fold conversion framing pairing Deep Pine (#013331) & DCarbon Teal (#056C69) with layered iPad, monthly RECs Generated, and 2025 Earnings previews.",
        src: "/projects/rec-website/web/dcarbon-home-hero.jpg",
      },
      {
        label: "Team & Technical Advisory Board",
        caption:
          "Expanding 5-leader portrait showcase paired with the Three Pillars operating model and structured 7-member advisory board cards.",
        src: "/projects/rec-website/web/dcarbon-team-hero.jpg",
      },
      {
        label: "Help Center — Audience & Search Routing",
        caption:
          "Instant keyword search, Quick Link modal walkthroughs, and role-based pathways for Residential Owners, Commercial Operators, Partners, and REC Buyers.",
        src: "/projects/rec-website/web/dcarbon-help-hub.jpg",
      },
      {
        label: "Filterable Power Guides & Long-Form Reader",
        caption:
          "Category-filtered guide index linking to structured technical articles with scroll-spy Table of Contents and click-to-play YouTube walkthroughs.",
        src: "/projects/rec-website/web/dcarbon-help-guides.jpg",
      },
    ],
    lenses: {
      ux: {
        title: "Multi-Persona IA & Responsive UX",
        tag: "DESIGN",
        points: [
          "Segmented 3 distinct audiences directly in the primary navigation (Solar Owners, Industry Partners, REC Buyers) so every visitor lands on concrete TREC revenue or RPS compliance value within seconds.",
          "Architected all 8 public web pages—Home, Team & Advisory Board, Careers, Job Detail + Application Form, Media Center, Press Article, Help Center, and Interactive Guide Article—with shared navigation, filters, and pagination.",
          "Tailored mobile 390px ergonomics rather than simply stacking desktop blocks: centered equal-width CTAs, a 2-logo sliding partner marquee, an edge-clamped scrollable partner pill strip, a single-pillar platform switcher, and a zero-shift floating overlay drawer.",
        ],
      },
      engineering: {
        title: "Design-to-Code System Craft",
        tag: "CODE",
        points: [
          "Consolidated all actions into a strict 3-tier Primary / Secondary / Tertiary pill-with-arrow button component system and completed a full WCAG AA+ color contrast and 68ch typographic measure audit across every page.",
          "Engineered GPU-composited cursor-following ambient glow (useMotionTemplate), hover-to-front 3-layer Hero cards, IntersectionObserver progress timers with click-and-hold pause, and live scroll-spy Table of Contents.",
          "Built the complete 8-page site directly inside this portfolio with locked passive default scrolling, Pop-Out Focus Mode (ESC to exit), orientation-aware Desktop/Mobile switching, and dedicated Full-Screen preview routes.",
        ],
      },
      aiAndVelocity: {
        title: "AI-Assisted Production & QA Velocity",
        tag: "AI + SPEED",
        points: [
          "Art-directed bespoke California residential, commercial solar, partner vertical, and editorial photography to replace raw placeholder frames while keeping visual consistency across all 8 pages.",
          "Paired Figma specifications with agentic React/TypeScript engineering and automated browser QA—catching subtle hydration, scroll-container sticky offset, and mobile overflow defects before shipping.",
          "Authored a custom Figma Desktop Plugin script (Plugin API) to mirror all 8 responsive 390px mobile pages back into editable Figma Auto-Layout artboards with zero external plan limits.",
        ],
      },
    },
    metrics: [
      { label: "Deliverable", value: "8 Responsive Pages" },
      { label: "Design System", value: "WCAG AA+ · 3-Tier UI" },
      { label: "Execution", value: "Figma → Live React" },
    ],
  },
  {
    id: "stealth-mobile-app",
    index: "03",
    title: "Stealth Consumer Mobile App",
    subtitle: "0 → 1 Independent Mobile Product (Pre-Launch · Live Demo in Interviews)",
    category: "Consumer Mobile · Applied AI",
    year: "2026",
    status: "95% Built · Private Pre-Launch",
    statusTone: "prelaunch",
    role: "Founder · Product Designer & Mobile Engineer",
    scopeNote:
      "Pre-Launch Confidentiality: This independent consumer mobile product is 95% complete and being prepared for App Store & Play Store release. Product concept, brand identity, and screens are kept private publicly to protect pre-launch IP—full live app walkthrough and Figma system review are available directly during interviews.",
    impactHeadline:
      "Conceived, designed in Figma, and engineered an independent consumer mobile application to 95% completion—combining high-craft reading ergonomics, gesture choreography, and an AI-assisted media pipeline.",
    summary:
      "Built end-to-end as a solo Product & Design Engineer to prove full 0 → 1 execution: product framing, mobile design system, custom motion choreography, resilient offline/low-bandwidth state handling, and an AI-assisted content production workflow.",
    stack: [
      "0 → 1 Product Strategy",
      "Mobile Design System",
      "Motion & Gesture Craft",
      "AI Media Pipeline",
      "Cross-Platform App Build",
    ],
    figmaGallery: [
      {
        label: "Mobile Design System & Adaptive Typography",
        tag: "DELIVERABLE 01",
        caption:
          "Modular component library built in Figma with strict contrast ratios, fluid type scaling, distraction-free focus states, and one-handed mobile ergonomics.",
      },
      {
        label: "Gesture Hierarchy & 60fps Feed Transitions",
        tag: "DELIVERABLE 02",
        caption:
          "Tactile vertical progression, preloaded media caching, and smooth state transitions engineered to feel native even on constrained mobile networks.",
      },
      {
        label: "AI-Assisted Content & Visual Pipeline",
        tag: "DELIVERABLE 03",
        caption:
          "Structured art-direction workflow using generative AI pipelines to maintain consistent visual style across high-volume serialized content without large studio overhead.",
      },
      {
        label: "App Store & Play Store Architecture",
        tag: "DELIVERABLE 04",
        caption:
          "Clean client data schemas separating content, media cues, and saved user preferences—engineered to 95% release readiness and ready to demo live in interviews.",
      },
    ],
    lenses: {
      ux: {
        title: "0 → 1 Product & Mobile Ergonomics",
        tag: "DESIGN",
        points: [
          "Identified high drop-off friction in legacy long-form mobile reading apps and redesigned the core daily habit loop around effortless one-handed navigation and visual pacing.",
          "Created a full Figma mobile component system covering light/dark contrast, adaptive typography scales, bookmarking flows, and graceful empty/offline states.",
          "Protected visual clarity by iterating on distraction-free focus modes so rich media enhances comprehension without competing against legibility.",
        ],
      },
      engineering: {
        title: "Solo End-to-End Mobile Engineering",
        tag: "CODE",
        points: [
          "Engineered the application to 95% release completion—handling media preloading, smooth scroll snapping, saved user state, and low-bandwidth fallbacks.",
          "Designed clean modular data schemas separating structured text content, scene timing metadata, and user preferences for instant client responsiveness.",
          "Available for a full live device walkthrough and code architecture review during hiring conversations.",
        ],
      },
      aiAndVelocity: {
        title: "AI Production Pipeline & Velocity",
        tag: "AI + SPEED",
        points: [
          "Built a repeatable AI-assisted visual production workflow to maintain cohesive art direction across serialized content at a fraction of traditional production timelines.",
          "Used agentic engineering workflows to move rapidly from Figma component specs into working mobile views while enforcing strict visual and interaction QA.",
        ],
      },
    },
    metrics: [
      { label: "Completion", value: "95% Built" },
      { label: "Ownership", value: "Solo 0 → 1" },
      { label: "Walkthrough", value: "Live in Interviews" },
    ],
  },
];

export const BUILDER_LOOP = [
  {
    step: "01",
    label: "DISCOVER",
    title: "Frame the Real Problem",
    detail:
      "Strip away vague feature requests. Map user friction, business constraints, and the exact edge cases that break real products.",
    deliverable: "Problem spec · Trade-off matrix",
  },
  {
    step: "02",
    label: "DESIGN",
    title: "High-Taste Systems in Figma",
    detail:
      "Typography, hierarchy, responsive grids, empty/loading/error states, and WCAG-checked tokens built like real software components.",
    deliverable: "Design tokens · Production flows",
  },
  {
    step: "03",
    label: "CODE",
    title: "Prototype Directly in Production",
    detail:
      "Skip slow handoff games. Translate layouts straight into React, TypeScript, Tailwind, and 60fps spring physics with obsessive micro-details.",
    deliverable: "Interactive UI · Clean PRs",
  },
  {
    step: "04",
    label: "SHIP AI",
    title: "Integrate AI with Engineering Rigor",
    detail:
      "Use agentic workflows for 10x velocity while owning every system boundary—structured outputs, fallbacks, latency, and real user trust.",
    deliverable: "Live URL · Evaluated UX",
  },
] as const;
