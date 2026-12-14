export interface ResponsibilityGroup {
  heading: string;
  items: string[];
}

export interface JobOpening {
  id: string;
  title: string;
  summary: string;
  location: string;
  type: string;
  featured?: boolean;
  aboutCompany: string;
  roleOverview: string;
  responsibilities: ResponsibilityGroup[];
  requiredQualifications: string[];
  preferredQualifications: string[];
  professionalProfile: string[];
  compensationStructure: string[];
}

const SHARED_ABOUT_DCARBON =
  "DCarbon Solutions is building compliant, automated infrastructure that connects distributed solar generation with institutional Renewable Energy Certificate (REC) markets. By eliminating hardware friction and regulatory overhead, we enable homeowners, commercial operators, EPC partners, and utilities to turn verified clean energy production into recurring, transparent revenue.";

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "regulatory-compliance-manager",
    title: "Regulatory & Compliance Manager",
    summary:
      "Lead regulatory alignment across REC validation, CEC RPS eligibility, WREGIS documentation audits, and reporting governance to protect institutional market integrity.",
    location: "Remote / CA Preferred",
    type: "Full Time",
    featured: true,
    aboutCompany: SHARED_ABOUT_DCARBON,
    roleOverview:
      "The Regulatory & Compliance Manager will lead DCarbon Solutions’ compliance operations across California Energy Commission (CEC) Renewables Portfolio Standard (RPS) eligibility, WREGIS generator certification, and Qualified Reporting Entity (QRE) audit readiness. You will own verification governance and ensure every minted TREC meets the strictest utility and institutional buyer standards.",
    responsibilities: [
      {
        heading: "Regulatory Alignment",
        items: [
          "Monitor California renewable energy compliance requirements, CEC RPS guidebook updates, and WREGIS operating rules.",
          "Translate state policy and registry changes into clear operational checklists and platform validation logic.",
        ],
      },
      {
        heading: "Compliance Operations",
        items: [
          "Oversee REC verification, PTO letter validation, and generator onboarding documentation workflows.",
          "Establish scalable QA sampling and monthly QRE meter-reporting review calendars.",
        ],
      },
      {
        heading: "Risk & Governance",
        items: [
          "Identify regulatory risk exposure across residential, commercial, and TPO solar portfolios.",
          "Implement mitigation controls, immutable audit documentation, and external auditor readiness.",
        ],
      },
      {
        heading: "Cross-Functional Collaboration",
        items: [
          "Work closely with Technology & Infrastructure teams to automate eligibility screening and registry filings.",
          "Support Market Development with institutional buyer diligence, PCC3 packages, and Green-e certification inquiries.",
        ],
      },
    ],
    requiredQualifications: [
      "5+ years of experience in renewable energy compliance, environmental commodities, or utility regulatory operations.",
      "Working knowledge of California RPS guidelines, WREGIS registry procedures, and solar interconnection documentation (PTO).",
      "Proven track record designing auditable operational workflows and maintaining zero-defect compliance records.",
      "Strong written communication skills capable of briefing executive leadership, auditors, and institutional counterparties.",
    ],
    preferredQualifications: [
      "Direct experience working with California energy regulatory environments (CEC, CPUC, CARB, or IOUs such as PG&E, SCE, SDG&E).",
      "Familiarity with Green-e Energy certification, book-and-claim PCC3 structures, or Qualified Reporting Entity (QRE) operations.",
      "Experience partnering with software engineering teams to digitize compliance workflows.",
    ],
    professionalProfile: [
      "Detail-oriented and disciplined with documentation integrity",
      "Structured in decision-making under evolving regulatory frameworks",
      "Comfortable owning cross-functional compliance standards end to end",
      "Energized by turning complex clean-energy rules into seamless customer experiences",
    ],
    compensationStructure: [
      "Competitive base salary commensurate with regulatory leadership experience",
      "Performance bonus and meaningful equity participation in DCarbon Solutions",
      "Comprehensive health, dental, and vision coverage plus flexible remote/CA-hybrid work",
    ],
  },
  {
    id: "senior-backend-engineer",
    title: "Senior Backend Infrastructure Engineer",
    summary:
      "Design and maintain the core systems powering automated REC validation, InstaPull utility telemetry ingestion, and high-reliability quarterly settlement pipelines.",
    location: "Remote / CA Preferred",
    type: "Full Time",
    aboutCompany: SHARED_ABOUT_DCARBON,
    roleOverview:
      "As Senior Backend Infrastructure Engineer, you will architect and scale DCarbon’s core telemetry ingestion, automated MWh-to-TREC calculation engine, and quarterly revenue-share settlement pipelines serving thousands of distributed solar generators.",
    responsibilities: [
      {
        heading: "Telemetry & Data Pipelines",
        items: [
          "Build fault-tolerant ingestion pipelines for 15-minute utility interval exports and inverter APIs.",
          "Implement automated data quality validation, gap detection, and immutable audit logging.",
        ],
      },
      {
        heading: "REC Calculation & Ledger Systems",
        items: [
          "Design deterministic MWh aggregation and vintage-stamping services powering WREGIS reporting.",
          "Architect auditable revenue-share waterfalls for solar owners, EPCs, lenders, and TPO portfolios.",
        ],
      },
      {
        heading: "Security & Reliability",
        items: [
          "Maintain strict encryption, RBAC isolation, and high availability across production APIs.",
          "Lead incident response readiness, observability dashboards, and automated testing standards.",
        ],
      },
    ],
    requiredQualifications: [
      "5+ years designing production backend services and data pipelines in TypeScript/Node.js, Python, or Go.",
      "Deep proficiency with PostgreSQL, transactional ledgers, queue-based architectures, and cloud infrastructure.",
      "Experience integrating third-party OAuth APIs and handling sensitive financial or utility telemetry data.",
    ],
    preferredQualifications: [
      "Prior experience in energy-tech, fintech, carbon/REC registries, or IoT time-series telemetry.",
      "Familiarity with Green Button Connect, utility interval data formats, or solar inverter monitoring APIs.",
    ],
    professionalProfile: [
      "Pragmatic systems thinker who prioritizes correctness and auditability",
      "Strong communicator who thrives alongside product, design, and compliance peers",
      "Committed to clean observability and durable engineering architecture",
    ],
    compensationStructure: [
      "Competitive engineering salary and equity package",
      "Comprehensive medical, dental, vision, and 401(k) benefits",
      "Remote-first culture with California team offsites",
    ],
  },
  {
    id: "rec-market-ops-analyst",
    title: "REC Market Operations Analyst",
    summary:
      "Support certificate onboarding, transaction processing, vintage reconciliation, and quarterly payout verification across residential and commercial solar portfolios.",
    location: "Remote / CA Preferred",
    type: "Full Time",
    aboutCompany: SHARED_ABOUT_DCARBON,
    roleOverview:
      "The REC Market Operations Analyst ensures seamless day-to-day execution from solar facility enrollment through WREGIS certificate issuance, buyer transfer, and quarterly owner settlement statements.",
    responsibilities: [
      {
        heading: "Facility Onboarding & Verification",
        items: [
          "Review incoming solar system enrollments, PTO documentation, and utility meter authorizations.",
          "Coordinate directly with homeowners and EPC partners to resolve missing verification items quickly.",
        ],
      },
      {
        heading: "Registry & Settlement Reconciliation",
        items: [
          "Reconcile monthly metered solar MWh against WREGIS certificate minting batches.",
          "Prepare quarterly revenue statements and verify payout accuracy across owner and partner tiers.",
        ],
      },
    ],
    requiredQualifications: [
      "2+ years in energy market operations, commodity settlements, or solar asset management.",
      "High fluency with spreadsheets, SQL or BI reporting tools, and reconciliation workflows.",
      "Meticulous attention to numeric accuracy and customer communication.",
    ],
    preferredQualifications: [
      "Experience with WREGIS, M-RETS, or PJM GATS certificate tracking platforms.",
      "Background supporting California residential or C&I solar portfolios.",
    ],
    professionalProfile: [
      "Highly organized and energized by spotless reconciliations",
      "Proactive problem-solver who spots edge cases before they impact payouts",
      "Clear, empathetic communicator with customers and counterparties",
    ],
    compensationStructure: [
      "Competitive salary plus annual performance bonus and equity",
      "Full health coverage and flexible PTO",
      "Remote-friendly with California preference",
    ],
  },
  {
    id: "market-dev-partnerships",
    title: "Market Development & Partnerships Manager",
    summary:
      "Expand DCarbon Solutions’ network of renewable energy producers, solar EPC channels, lenders, TPO portfolios, and institutional REC buyers across California.",
    location: "Remote / CA Preferred",
    type: "Full Time",
    aboutCompany: SHARED_ABOUT_DCARBON,
    roleOverview:
      "You will drive strategic growth across DCarbon’s two-sided ecosystem—partnering with solar contractors, finance providers, TPO portfolio owners, and institutional TREC buyers seeking California RPS and Green-e supply.",
    responsibilities: [
      {
        heading: "Partner Acquisition & Growth",
        items: [
          "Build and close commercial partnerships with California solar EPCs, lenders, and TPO asset owners.",
          "Structure multi-year revenue-share programs and portfolio onboarding plans.",
        ],
      },
      {
        heading: "Institutional REC Offtake",
        items: [
          "Cultivate relationships with REC brokers, utilities, CCAs, and RE100 corporate buyers.",
          "Collaborate with Compliance and Operations to package spot and forward TREC tranches.",
        ],
      },
    ],
    requiredQualifications: [
      "4+ years in solar B2B partnerships, clean-energy sales, or environmental commodity origination.",
      "Demonstrated ability to close consultative, multi-stakeholder commercial agreements.",
      "Strong fluency in California solar economics, NEM, and REC monetization models.",
    ],
    preferredQualifications: [
      "Existing relationships across California solar installers, TPO funds, or CCA procurement desks.",
      "Experience scaling channel referral programs in energy or fintech.",
    ],
    professionalProfile: [
      "Consultative relationship-builder backed by rigorous commercial fluency",
      "Self-directed hunter who communicates transparently with technical teams",
      "Passionate about expanding financial returns for distributed solar adoption",
    ],
    compensationStructure: [
      "Competitive base salary plus uncapped commission / origination incentives and equity",
      "Full health benefits and travel stipend for California industry events",
      "Remote / CA-preferred flexibility",
    ],
  },
  {
    id: "infosec-risk-specialist",
    title: "Information Security & Risk Specialist",
    summary:
      "Oversee data security frameworks, utility OAuth privacy safeguards, system integrity policies, and audit-ready compliance controls across DCarbon’s cloud stack.",
    location: "Remote / CA Preferred",
    type: "Full Time",
    aboutCompany: SHARED_ABOUT_DCARBON,
    roleOverview:
      "The Information Security & Risk Specialist protects DCarbon’s telemetry infrastructure, customer utility authorization pipelines, and institutional audit integrity across cloud environments and vendor integrations.",
    responsibilities: [
      {
        heading: "Security Architecture & Controls",
        items: [
          "Maintain TLS 1.3 / AES-256 encryption standards, RBAC policies, and least-privilege access controls.",
          "Conduct regular vulnerability assessments, vendor security reviews, and penetration test remediation.",
        ],
      },
      {
        heading: "Compliance & Risk Governance",
        items: [
          "Lead SOC 2 readiness, incident response tabletop drills, and immutable audit-log governance.",
          "Partner with engineering to embed secure-by-design reviews across every major release.",
        ],
      },
    ],
    requiredQualifications: [
      "4+ years in cloud security, InfoSec governance, or risk engineering in regulated SaaS or energy.",
      "Hands-on experience with SOC 2 / ISO 27001 controls, OAuth security, and AWS/GCP hardening.",
      "Clear ability to balance rigorous risk mitigation with high-velocity product delivery.",
    ],
    preferredQualifications: [
      "Security certifications (CISSP, CISM, AWS Security Specialty, or equivalent).",
      "Experience with utility data privacy standards or financial ledger integrity.",
    ],
    professionalProfile: [
      "Calm, analytical risk thinker who builds trust through clear documentation",
      "Collaborative partner to software engineers and enterprise buyers",
      "Relentless about protecting customer privacy and system resilience",
    ],
    compensationStructure: [
      "Competitive salary, equity, and comprehensive benefits package",
      "Annual security certification & continuing education stipend",
      "Remote-first with California preference",
    ],
  },
  {
    id: "solar-telemetry-engineer",
    title: "Solar Data & Telemetry Integration Engineer",
    summary:
      "Build resilient API connectors for California IOUs and commercial inverter platforms, ensuring accurate 15-minute interval metering and automated anomaly detection.",
    location: "Remote / CA Preferred",
    type: "Full Time",
    aboutCompany: SHARED_ABOUT_DCARBON,
    roleOverview:
      "You will build and maintain DCarbon’s zero-hardware utility and inverter integrations—ensuring reliable, automated solar production sync across PG&E, SCE, SDG&E, and commercial monitoring platforms.",
    responsibilities: [
      {
        heading: "Utility & Inverter Connectors",
        items: [
          "Develop resilient InstaPull and inverter API integrations handling token refreshes and rate limits.",
          "Normalize heterogeneous solar export intervals into DCarbon’s canonical telemetry schema.",
        ],
      },
      {
        heading: "Monitoring & Anomaly Detection",
        items: [
          "Build automated alerts detecting meter dropouts, zero-export periods, or inverter faults.",
          "Collaborate with Operations to keep portfolio data coverage above 99.5%.",
        ],
      },
    ],
    requiredQualifications: [
      "3+ years building API integrations, ETL pipelines, or IoT telemetry services.",
      "Strong command of TypeScript or Python, SQL, and REST/OAuth debugging.",
      "Experience working with messy real-world time-series datasets.",
    ],
    preferredQualifications: [
      "Prior work with Enphase, SolarEdge, Tesla, SMA, or Green Button utility APIs.",
      "Familiarity with solar PV performance modeling or revenue-grade metering.",
    ],
    professionalProfile: [
      "Curious debugger who loves taming messy third-party APIs",
      "Data-quality perfectionist who builds self-healing pipelines",
      "Team player who communicates clearly with non-technical ops leads",
    ],
    compensationStructure: [
      "Competitive salary, equity grant, and full health benefits",
      "Home office setup stipend and remote flexibility",
      "Direct impact on DCarbon’s core data engine",
    ],
  },
  {
    id: "partner-success-lead",
    title: "Partner Success & Channel Enablement Lead",
    summary:
      "Equip solar contractors, finance partners, and TPO asset managers with onboarding playbooks, portfolio reporting tools, and ongoing revenue-share support.",
    location: "Remote / CA Preferred",
    type: "Full Time",
    aboutCompany: SHARED_ABOUT_DCARBON,
    roleOverview:
      "You will own post-signing enablement and long-term retention for DCarbon’s EPCs, lenders, and TPO partners—turning signed channel agreements into thriving enrolled solar portfolios.",
    responsibilities: [
      {
        heading: "Partner Onboarding & Enablement",
        items: [
          "Deliver turnkey co-branded proposal toolkits, enrollment links, and sales-team training.",
          "Guide bulk CSV/API onboarding of historical solar installations up to 13–15 years old.",
        ],
      },
      {
        heading: "Account Health & Expansion",
        items: [
          "Conduct quarterly business reviews covering enrolled MWh, revenue share, and pipeline velocity.",
          "Relay partner product feedback directly to Engineering and Design.",
        ],
      },
    ],
    requiredQualifications: [
      "3+ years in B2B partner success, channel enablement, or solar account management.",
      "Proven ability to onboard commercial partners and grow recurring activation rates.",
      "Strong presentation and consultative problem-solving skills.",
    ],
    preferredQualifications: [
      "Experience supporting residential solar installers, EPCs, or clean-energy finance platforms.",
    ],
    professionalProfile: [
      "Empathetic, metric-driven partner advocate",
      "Organized operator who builds repeatable enablement playbooks",
      "Energized by helping partners unlock new recurring revenue",
    ],
    compensationStructure: [
      "Competitive base + partner activation bonus and equity",
      "Full benefits and flexible remote/California work environment",
    ],
  },
  {
    id: "esg-solutions-advisor",
    title: "Senior ESG & Sustainability Solutions Advisor",
    summary:
      "Partner with RE100 corporate buyers, utilities, and CCAs to structure California RPS PCC3, Green-e, and time-and-location Scope 2 procurement agreements.",
    location: "Remote / CA Preferred",
    type: "Full Time",
    aboutCompany: SHARED_ABOUT_DCARBON,
    roleOverview:
      "You will advise corporate sustainability teams, utilities, and ESG consultants on procuring verifiable, community-backed California distributed solar RECs aligned with RE100, SBTi, and Scope 2 goals.",
    responsibilities: [
      {
        heading: "Buyer Advisory & Structuring",
        items: [
          "Design tailored quarterly and multi-year TREC procurement schedules for enterprise buyers.",
          "Articulate DCarbon’s circular-economy impact and hourly time-and-location provenance.",
        ],
      },
      {
        heading: "Reporting & Market Thought Leadership",
        items: [
          "Partner with Compliance to deliver audit-ready Scope 2 and WREGIS retirement documentation.",
          "Publish California RPS and voluntary REC market insights for institutional stakeholders.",
        ],
      },
    ],
    requiredQualifications: [
      "4+ years in corporate sustainability advisory, Scope 2 procurement, or renewable energy markets.",
      "Deep familiarity with GHG Protocol Scope 2 guidance, RE100, SBTi, and Green-e standards.",
    ],
    preferredQualifications: [
      "Experience advising Fortune 500 energy managers or California CCAs on REC offtake.",
    ],
    professionalProfile: [
      "Credible climate-markets advisor with crisp executive presence",
      "Fluent in both compliance mandates and voluntary ESG storytelling",
      "Collaborative partner across commercial and regulatory teams",
    ],
    compensationStructure: [
      "Competitive compensation, performance incentives, and equity",
      "Comprehensive benefits and remote / CA-preferred schedule",
    ],
  },
];
