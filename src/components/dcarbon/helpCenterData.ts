export type GuideCategory =
  | "All Categories"
  | "Solar Owners"
  | "Industry Partners"
  | "REC Buyers";

export interface ArticleSection {
  id: string;
  label: string;
  paragraphs: string[];
  bullets?: string[];
  /** Optional video embed inserted right after this section */
  videoAfter?: {
    title: string;
    channel: string;
    subscribers: string;
    youtubeId: string;
    thumbnail: string;
  };
}

export interface HelpArticle {
  id: string;
  category: Exclude<GuideCategory, "All Categories">;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  readMoreColor: "#056C69" | "#00B4AE";
  hasBorder?: boolean;
  sections: ArticleSection[];
}

export const AUDIENCE_TOPICS = [
  {
    id: "owners",
    title: "Solar Facility Owners",
    description:
      "Enroll residential or commercial solar systems, authorize utility meters, and track TREC payouts.",
    examples: "Eligibility · Utility authorization · Quarterly payment schedules",
    icon: "/projects/rec-website/help-center/topic-building-a.png",
    filterCategory: "Solar Owners" as GuideCategory,
  },
  {
    id: "partners",
    title: "Partners",
    description:
      "Manage EPC channel referrals, lender portfolios, and TPO rev-share statements in one place.",
    examples: "Partner onboarding · Revenue share tiers · Bulk client enrollment",
    icon: "/projects/rec-website/help-center/topic-building-b.png",
    filterCategory: "Industry Partners" as GuideCategory,
  },
  {
    id: "agents",
    title: "Sales Agents",
    description:
      "Track upfront spiffs, residual referrals, and proposal add-ons for every solar homeowner you refer.",
    examples: "Referral links · Lead attribution · Commission statements",
    icon: "/projects/rec-website/help-center/topic-building-a.png",
    filterCategory: "Industry Partners" as GuideCategory,
  },
  {
    id: "operators",
    title: "Commercial Operators",
    description:
      "Automate WREGIS registration, CEC RPS eligibility documentation, and multi-site compliance audits.",
    examples: "Multi-site sync · WREGIS minting · Compliance grade reporting",
    icon: "/projects/rec-website/help-center/topic-building-b.png",
    filterCategory: "REC Buyers" as GuideCategory,
  },
] as const;

export interface QuickLinkGuide {
  title: string;
  subtitle: string;
  targetArticleId: string;
  steps: string[];
}

export const QUICK_LINKS: QuickLinkGuide[] = [
  {
    title: "Track my payout",
    subtitle: "Quarterly TREC settlement timeline & statement breakdown",
    targetArticleId: "homeowner-payouts",
    steps: [
      "Log in to your DCarbon dashboard and open Recent Statements in the left sidebar.",
      "Review verified monthly MWh production synced automatically from your utility meter.",
      "Once WREGIS issues your quarterly certificates and DCarbon settles placement, payouts disburse via ACH or check within 15 business days.",
    ],
  },
  {
    title: "Missing documents guide",
    subtitle: "Resolving pending PTO or interconnection verification items",
    targetArticleId: "regulatory-compliance",
    steps: [
      "Locate your Permission to Operate (PTO) letter from your California or Arizona utility provider (PG&E, SCE, SDG&E, APS, or SRP).",
      "Confirm the system installation date (within 15 years) and utility service account number match your enrollment profile.",
      "Upload the PDF directly under Pending Actions in the DCarbon portal—our certification team reviews submissions within 48 hours.",
    ],
  },
  {
    title: "Instapull authorization",
    subtitle: "Zero-hardware automated utility meter connection",
    targetArticleId: "technical-integrations",
    steps: [
      "Click Connect Utility Meter during enrollment to launch the secure Instapull OAuth handshake.",
      "Sign in with your existing utility credentials (DCarbon never stores your password and never alters your NEM credits or utility bill).",
      "Once authorized, 15-minute interval solar export data flows automatically for monthly WREGIS verification.",
    ],
  },
];

export const GUIDE_ARTICLES: HelpArticle[] = [
  {
    id: "regulatory-compliance",
    category: "Solar Owners",
    title: "Regulatory & Compliance (CEC RPS & WREGIS)",
    summary:
      "Understand how DCarbon certifies your California or Arizona solar facility for Tradeable Renewable Energy Certificates (TRECs) without affecting your NEM credits, ITC, or utility billing. Learn how PTO verification and WREGIS minting turn clean generation into recurring revenue.",
    image: "/projects/rec-website/help-center/guide-regulatory.jpg",
    imageAlt: "California residential solar home certified for WREGIS TRECs",
    readMoreColor: "#056C69",
    sections: [
      {
        id: "cec-eligibility",
        label: "California CEC RPS Eligibility Standards",
        paragraphs: [
          "Every distributed solar installation enrolled with DCarbon undergoes automated eligibility screening against California Energy Commission (CEC) Renewables Portfolio Standard (RPS) guidelines. Residential and commercial systems under 15 years old with active Permission to Operate (PTO) typically qualify without modifying existing utility interconnection agreements.",
          "Because Renewable Energy Certificates track the environmental attributes of clean electricity separately from the physical kilowatt-hours delivered to your property, certifying your system has zero effect on your Net Energy Metering (NEM) bill credits, Investment Tax Credit (ITC), or MACRS depreciation.",
        ],
      },
      {
        id: "wregis-registration",
        label: "Turn-Key WREGIS Generator Registration",
        paragraphs: [
          "Registering an individual solar system directly with WREGIS (Western Renewable Energy Generation Information System) requires specialized compliance filings, qualified reporting entity (QRE) credentials, and ongoing monthly audits. DCarbon absorbs 100% of that regulatory overhead on your behalf.",
        ],
        bullets: [
          "Automated verification of utility PTO letters and single-line interconnection documentation",
          "Bundled small-scale solar aggregation that meets institutional WREGIS minting thresholds",
          "Zero upfront application fees, registry subscriptions, or annual compliance renewal costs",
        ],
      },
      {
        id: "monthly-auditing",
        label: "Monthly Metered Vintage Verification",
        paragraphs: [
          "Once approved, DCarbon acts as your Qualified Reporting Entity (QRE), validating revenue-grade utility meter exports every month. Each 1,000 kWh (1 MWh) of verified renewable generation mints one serialized, auditable WREGIS certificate tied to exact monthly vintage and California location metadata.",
        ],
        videoAfter: {
          title: "How California Solar Owners Earn Verified TRECs with DCarbon",
          channel: "DCarbon Solutions",
          subscribers: "1.4K subscribers",
          youtubeId: "xKxrkht7CpY",
          thumbnail: "/projects/rec-website/help-center/guide-regulatory.jpg",
        },
      },
      {
        id: "ownership-rights",
        label: "Cash, Financed & TPO Ownership Rules",
        paragraphs: [
          "Homeowners and facility operators who purchased their solar array with cash or a solar loan generally retain full REC ownership rights. For leased systems or Power Purchase Agreements (PPAs), TREC ownership is typically held by the Third-Party Owner (TPO)—and DCarbon partners directly with TPO portfolio managers to monetize those assets at scale.",
        ],
      },
    ],
  },
  {
    id: "technical-integrations",
    category: "Industry Partners",
    title: "Technical Integrations (The Data Engine)",
    summary:
      "Connect residential and commercial solar portfolios with zero additional hardware or manual spreadsheet uploads. Our automated utility API and InstaPull data engine pull verified interval generation directly from utilities so every eligible MWh converts seamlessly into certified TRECs.",
    image: "/projects/rec-website/help-center/guide-technical.jpg",
    imageAlt: "Solar EPC engineers reviewing automated utility telemetry",
    readMoreColor: "#00B4AE",
    sections: [
      {
        id: "data-engine",
        label: "The Data Engine Behind DCarbon Solutions",
        paragraphs: [
          "At the heart of DCarbon Solutions is a fully automated renewable energy telemetry pipeline engineered to remove friction for solar owners, EPCs, lenders, and commercial asset operators. Rather than installing secondary hardware meters or asking facility managers to upload monthly PDF utility bills, DCarbon connects directly to verified utility and inverter data streams.",
          "This continuous data engine validates solar export intervals, flags inverter downtime early, and formats generation logs into WREGIS-compliant QRE reporting packages—turning dormant solar production records into audit-ready financial assets.",
        ],
      },
      {
        id: "secure-utility",
        label: "Secure Utility Integrations",
        paragraphs: [
          "DCarbon integrates natively with California and Southwest Investor-Owned Utilities (PG&E, SCE, SDG&E) as well as leading commercial inverter monitoring platforms.",
        ],
        bullets: [
          "Zero extra metering hardware, truck rolls, or site downtime required",
          "Automated 15-minute and hourly interval production synchronization",
          "Read-only utility scopes that never alter billing plans, tariffs, or NEM credits",
          "Real-time anomaly detection when an enrolled site stops reporting",
        ],
      },
      {
        id: "instapull-auth",
        label: "InstaPull-Powered Data Authorization",
        paragraphs: [
          "Through our InstaPull-powered OAuth authorization workflow, solar owners and operators can connect their utility meter in under two minutes from any phone or desktop browser. Credentials are encrypted in transit and never stored by DCarbon.",
        ],
        bullets: [
          "One-click OAuth handshake directly with your utility portal",
          "Instant confirmation of service account, PTO eligibility, and historical meter export",
          "Automatic token refresh so quarterly TREC reporting runs hands-free",
        ],
      },
      {
        id: "rec-calculation",
        label: "Automated REC Calculation Engine",
        paragraphs: [
          "As verified solar generation streams into DCarbon, our calculation engine aggregates eligible kilowatt-hours into serialized megawatt-hour (MWh) certificates and projects real-time quarterly earnings across single homes or multi-megawatt commercial portfolios.",
        ],
        bullets: [
          "1,000 verified kWh = 1 WREGIS-certified Tradeable Renewable Energy Certificate (TREC)",
          "Time-and-location stamping ready for California RPS and Scope 2 hourly matching",
          "Automated revenue-share waterfalls for EPC channel partners and sales agents",
        ],
        videoAfter: {
          title: "DCarbon Technical Integrations: Zero-Hardware Utility Meter Sync",
          channel: "DCarbon Solutions",
          subscribers: "1.4K subscribers",
          youtubeId: "xKxrkht7CpY",
          thumbnail: "/projects/rec-website/help-center/guide-technical.jpg",
        },
      },
      {
        id: "security-infrastructure",
        label: "Enterprise-Grade Security & Infrastructure",
        paragraphs: [
          "Protecting utility account privacy and institutional audit integrity is foundational to DCarbon's cloud architecture.",
        ],
        bullets: [
          "TLS 1.3 encryption in transit and AES-256 encryption at rest across all telemetry stores",
          "Role-based access control (RBAC) separating owners, EPC partners, and portfolio auditors",
          "Immutable audit logs preserving raw interval timestamps for WREGIS and Green-e verification",
        ],
      },
      {
        id: "built-for-scale",
        label: "Built for Scale",
        paragraphs: [
          "Whether you are enrolling a single 8 kW residential rooftop or onboarding a 25,000-site TPO and lender portfolio, DCarbon's API-first ingestion architecture scales effortlessly with bulk CSV/API onboarding and automated status webhooks.",
        ],
      },
    ],
  },
  {
    id: "financials-referrals",
    category: "REC Buyers",
    title: "Financials & Audit Trails (Scope 2 & Payouts)",
    summary:
      "Explore how DCarbon structures transparent quarterly TREC settlements, book-and-claim PCC3 compliance packages, and hourly time-and-location energy matching for California utilities, CCAs, corporate RE100 buyers, and ESG advisory teams.",
    image: "/projects/rec-website/help-center/guide-financials.jpg",
    imageAlt: "Clean-energy market advisors reviewing REC compliance statements",
    readMoreColor: "#00B4AE",
    hasBorder: true,
    sections: [
      {
        id: "trec-pricing",
        label: "Transparent TREC Valuation & Quarterly Settlements",
        paragraphs: [
          "DCarbon aggregates distributed California solar generation into institutional-scale tranches that command stronger market pricing than individual rooftops could ever negotiate independently. Every quarter, enrolled owners and partners receive a clear statement itemizing verified MWh produced, RECs minted, average settlement price, and net earnings.",
        ],
      },
      {
        id: "pcc3-compliance",
        label: "CA RPS PCC3, Green-e & Corporate Scope 2 Compliance",
        paragraphs: [
          "For utilities, Community Choice Aggregators (CCAs), and RE100 corporate energy buyers, DCarbon delivers traceable distributed-solar RECs that satisfy both regulatory mandates and high-impact circular-economy ESG goals.",
        ],
        bullets: [
          "CEC RPS-eligible book-and-claim and PCC3 compliance certificates",
          "Optional Green-e Energy certification for voluntary corporate decarbonization",
          "Monthly vintage and California utility territory location attribution",
        ],
        videoAfter: {
          title: "Understanding Verified California Solar RECs & Scope 2 Reporting",
          channel: "DCarbon Solutions",
          subscribers: "1.4K subscribers",
          youtubeId: "xKxrkht7CpY",
          thumbnail: "/projects/rec-website/help-center/guide-financials.jpg",
        },
      },
      {
        id: "audit-trails",
        label: "End-to-End WREGIS Retirement Audit Trails",
        paragraphs: [
          "Every REC transfer is tracked from metered residential or commercial inverter export all the way to final WREGIS certificate retirement, giving ESG consultants and corporate sustainability auditors complete confidence against double-counting.",
        ],
      },
    ],
  },
  {
    id: "homeowner-payouts",
    category: "Solar Owners",
    title: "How Quarterly TREC Payouts & Revenue Sharing Work",
    summary:
      "See how unused kWh exported back to the grid convert into points and quarterly cash payouts. DCarbon covers 100% of certification, registry, and brokerage overhead up front and shares proceeds transparently as certificates settle.",
    image: "/projects/rec-website/solar-owners/commercial.jpg",
    imageAlt: "High-efficiency solar panels generating clean energy",
    readMoreColor: "#056C69",
    sections: [
      {
        id: "earning-points",
        label: "1 Point per Unused kWh Exported 24/7",
        paragraphs: [
          "Whenever your California solar system produces more clean electricity than your home consumes, those surplus kilowatt-hours flow onto the local grid. DCarbon automatically tracks that verified production and credits your account—zero upfront fees and zero impact on your utility bill.",
        ],
      },
      {
        id: "quarterly-disbursement",
        label: "Quarterly Statements & Direct Payouts",
        paragraphs: [
          "At the close of each calendar quarter, DCarbon reconciles WREGIS issuance and buyer settlements, publishing a downloadable statement directly in your dashboard and disbursing your earnings share promptly.",
        ],
      },
    ],
  },
  {
    id: "partner-revshare",
    category: "Industry Partners",
    title: "Structuring 35%–80% Lifetime Revenue Share for Partners",
    summary:
      "Learn how solar contractors earn up to 35% residual revenue share for 7 years and how third-party ownership (TPO) asset managers outsource full REC monetization with up to an 80% lifetime revenue split.",
    image: "/projects/rec-website/partners/photo-tpos.jpg",
    imageAlt: "Commercial rooftops and solar carports across a TPO portfolio",
    readMoreColor: "#00B4AE",
    sections: [
      {
        id: "epc-tier",
        label: "Contractors & EPCs: Up to 35% Residual Share",
        paragraphs: [
          "Solar installers and EPCs can re-engage past customers going back up to 13 years and strengthen new sales proposals with an added post-install income stream—earning up to 35% residual revenue share for 7 years per enrolled system.",
        ],
      },
      {
        id: "tpo-tier",
        label: "TPOs & Leasing Portfolios: Up to 80% Split",
        paragraphs: [
          "Third-party asset owners outsource complete WREGIS certification, QRE meter verification, and REC brokerage to DCarbon with full portfolio transparency and up to an 80% lifetime revenue split.",
        ],
      },
    ],
  },
  {
    id: "buyer-procurement",
    category: "REC Buyers",
    title: "Securing 2027 CA RPS 52% Compliance Supply Early",
    summary:
      "California RPS mandates rise to 52% renewables by 2027 while future-delivery TREC pricing has climbed over 2x year-over-year. Learn how forward offtake agreements lock in local distributed solar RECs at predictable pricing.",
    image: "/projects/rec-website/buyers/utilities.jpg",
    imageAlt: "California community neighborhood with distributed rooftop solar",
    readMoreColor: "#00B4AE",
    hasBorder: true,
    sections: [
      {
        id: "rps-trajectory",
        label: "California RPS 2027 Demand Outlook",
        paragraphs: [
          "As California accelerates toward 52% renewable procurement by 2027 and 60% by 2030, compliant distributed solar TREC supply has tightened rapidly. Forward offtake contracts protect load-serving entities and corporate Scope 2 buyers from spot-market volatility.",
        ],
      },
      {
        id: "forward-offtake",
        label: "Spot & Multi-Year Forward Offtake Options",
        paragraphs: [
          "DCarbon works directly with REC brokers, utilities, CCAs, and corporate sustainability teams to structure custom quarterly delivery schedules backed by verified California rooftop solar installations.",
        ],
      },
    ],
  },
];
