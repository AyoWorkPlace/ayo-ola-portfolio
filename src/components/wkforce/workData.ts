import type { WkStatusTone } from "./wkTokens";

export type WkRole = "employer" | "talent";

export type WorkFilterKey =
  | "All"
  | "Active"
  | "Awaiting decision"
  | "Verifying"
  | "Settling"
  | "Done"
  | "Disputed"
  | "Assigned to me";

export type WorkExecutorFilter = "All" | "Human" | "Agent";

export type WorkArchetype =
  | "agent"
  | "contract"
  | "disputed"
  | "offer"
  | "vale-closed"
  | "project-contract"
  | "talent-contract"
  | "talent-offer";

export type DeliveryStage = "planned" | "in-progress" | "in-review" | "complete";

export interface WorkEvidenceFile {
  name: string;
  meta: string;
  previewable?: boolean;
}

export interface WorkPackage {
  id: string;
  indexLabel: string; // "01", "02", "03"
  packageLabel: string; // "Package 1", "Package 2"
  title: string;
  description: string;
  deliverable: string;
  criteria: string;
  statusLabel: string;
  statusTone: WkStatusTone;
  statusDot?: boolean;
  stage: DeliveryStage;
  amount: string;
  amountSub: string;
  dueLabel?: string;
  submittedAt?: string;
  submissionNote?: string;
  files?: WorkEvidenceFile[];
  stageMeta?: string;
  needsActionBadge?: string;
}

export interface TimelineEvent {
  id: string;
  dateLabel: string;
  title: string;
  subtitle: string;
  badgeLabel?: string;
  badgeTone?: WkStatusTone;
  badgeDot?: boolean;
  timeAgo: string;
  icon: "box" | "check-circle" | "vale";
  iconTone: "purple" | "ok" | "warn";
}

export interface WorkMessage {
  id: string;
  sender: string;
  initials: string;
  roleTag: string;
  isSelf?: boolean;
  timestamp: string;
  body: string;
  replyTo?: {
    sender: string;
    timestamp: string;
    excerpt: string;
  };
}

export interface WorkItemRecord {
  id: string;
  role: WkRole;
  section: "waiting" | "other";
  archetype: WorkArchetype;
  eyebrow: string; // "AGENT WORK" | "CONTRACT WORK" | "DISPUTED WORK" | "OFFER REVIEW" | "VALE WORK"
  title: string;
  executorType: "Human" | "Agent";
  avatarKind: "agent" | "initials" | "brief";
  avatarText?: string;
  subtitleLine: string;
  actionLine?: string;
  actionTone?: "purple" | "warn" | "ok";
  statusLabel: string;
  statusTone: WkStatusTone;
  statusDot?: boolean;
  filterBucket: WorkFilterKey[];
  leftStripeTone?: "purple" | "warn" | "danger";
  budgetRight?: string;
  timeAgo: string;
  // Detail header meta
  detailMeta: string;
  counterpartyLabel?: string; // "TALENT" | "CLIENT" | "ASSIGNED PACKAGE"
  counterpartyName?: string;
  privacyNotice?: string;
  hasPlanTab?: boolean;
  // KPI summary strip (4 cards)
  kpis?: Array<{
    label: string;
    value: string;
    sub: string;
    valueTone?: "default" | "ok" | "purple";
  }>;
  // Scope / Agreement
  scopeEyebrow?: string;
  scopeHeading?: string;
  scopeBody?: string;
  // Parties & Money sidebar
  parties?: Array<{ initials: string; name: string; role: string; isVale?: boolean }>;
  moneySummary?: {
    heading: string;
    rows: Array<{ label: string; value: string; valueTone?: "default" | "ok" }>;
  };
  hasAgreementRecord?: boolean;
  hasLegacyArchive?: boolean;
  hasContractSupport?: boolean;
  // Packages
  packages?: WorkPackage[];
  // Agent run data
  agentBudget?: {
    subtitle: string;
    usedLabel: string;
    usedTone: WkStatusTone;
    spent: string;
    ceilingLabel: string;
    percent: number;
    barTone: "purple" | "ok";
    remainingLabel: string;
    remainingAmount: string;
  };
  autonomyPolicy?: {
    workType: string;
    sideEffectClass: string;
    budgetCeiling: string;
    scope: string;
  };
  // Action banner
  actionBanner?: {
    kind:
      | "verification"
      | "delivery-review"
      | "dispute-hold"
      | "counteroffer"
      | "talent-submit"
      | "talent-counteroffer";
    eyebrow: string;
    badgeLabel?: string;
    badgeTone?: WkStatusTone;
    badgeDot?: boolean;
    secondaryBadge?: string;
    title: string;
    description: string;
    attachments?: string[];
    waitingMeta?: string;
    footnote?: string;
    ctaLabel?: string;
    secondaryCtaLabel?: string;
    // Counteroffer specifics
    counterofferDeltas?: Array<{
      label: string;
      oldVal: string;
      newVal: string;
      delta: string;
    }>;
    counterofferMessageFrom?: string;
    counterofferMessage?: string;
    counterofferBaseTotal?: number;
    counterofferPackages?: Array<{ label: string; price: number }>;
  };
  // Active dispute detail card (Disputed Work)
  disputeCase?: {
    caseId: string;
    title: string;
    statusLabel: string;
    workPosture: string;
    priority: string;
    openedAt: string;
    conversationSender: string;
    conversationTime: string;
    conversationBody: string;
    resolutionText: string;
  };
  // Messages
  channels: Array<{
    id: string;
    group: "GENERAL" | "ADVISORY";
    title: string;
    subtitle: string;
    kind: "human" | "vale";
  }>;
  messages: WorkMessage[];
  valeDiscovery?: Array<{
    sender: "Project owner" | "Vale";
    body: string;
    bullets?: string[];
    questions?: string[];
  }>;
  // Timeline
  timelineSummary: {
    deliveryCount: number;
    decisionCount: number;
    systemCount: number;
    latestLabel: string;
    technicalEventCount: number;
    technicalTraceNote?: string;
  };
  timelineEvents: TimelineEvent[];
  // Outcome
  outcomeMoneyRows?: Array<{ label: string; value: string; bold?: boolean }>;
  outcomeChecks?: Array<{
    title: string;
    subtitle: string;
    badgeLabel: string;
    badgeTone: WkStatusTone;
  }>;
}

export const EMPLOYER_WORK_ITEMS: WorkItemRecord[] = [
  {
    id: "emp-instagram-report",
    role: "employer",
    section: "waiting",
    archetype: "agent",
    eyebrow: "AGENT WORK",
    title: "Weekly Instagram engagement report",
    executorType: "Agent",
    avatarKind: "agent",
    subtitleLine: "Agent",
    statusLabel: "ACTIVE",
    statusTone: "ok",
    filterBucket: ["All", "Active"],
    leftStripeTone: "purple",
    budgetRight: "$3.40 of $12.00",
    timeAgo: "1h",
    detailMeta: "Agent · Source: Scheduled weekly run · Run budget $3.40 of $12.00",
    agentBudget: {
      subtitle: "USD · Per-run budget ceiling",
      usedLabel: "28% USED",
      usedTone: "purple",
      spent: "$3.40",
      ceilingLabel: "of $12.00 ceiling",
      percent: 28,
      barTone: "purple",
      remainingLabel: "Remaining before pause",
      remainingAmount: "$8.60 USD",
    },
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client · Policy owner" },
      { initials: "V", name: "Vale", role: "WKforce managed agent", isVale: true },
    ],
    autonomyPolicy: {
      workType: "Social analytics",
      sideEffectClass: "Read-only external metrics",
      budgetCeiling: "$12.00 per run",
      scope: "Bright Path Studio",
    },
    channels: [
      {
        id: "general",
        group: "GENERAL",
        title: "Run log",
        subtitle: "Automated execution updates",
        kind: "human",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 0,
      decisionCount: 0,
      systemCount: 2,
      latestLabel: "Latest record 1h ago.",
      technicalEventCount: 3,
    },
    timelineEvents: [
      {
        id: "ev-ig-1",
        dateLabel: "Sun, Nov 29, 2026",
        title: "Scheduled run started",
        subtitle: "Collecting 7-day engagement metrics",
        badgeLabel: "ACTIVE",
        badgeTone: "ok",
        badgeDot: true,
        timeAgo: "1h ago",
        icon: "vale",
        iconTone: "purple",
      },
    ],
    outcomeMoneyRows: [
      { label: "Recorded spend", value: "$3.40 USD" },
      { label: "Budget ceiling", value: "$12.00 USD" },
      { label: "Run status", value: "In progress", bold: true },
    ],
    outcomeChecks: [
      {
        title: "Metric ingestion",
        subtitle: "Started 1h ago · Collecting post metrics",
        badgeLabel: "RUNNING",
        badgeTone: "info",
      },
    ],
  },
  {
    id: "emp-competitor-scan",
    role: "employer",
    section: "waiting",
    archetype: "agent",
    eyebrow: "AGENT WORK",
    title: "Competitor price scan",
    executorType: "Agent",
    avatarKind: "agent",
    subtitleLine: "Agent",
    actionLine: "Awaiting approval: verification",
    actionTone: "warn",
    statusLabel: "AWAITING DECISION",
    statusTone: "warn",
    statusDot: true,
    filterBucket: ["All", "Awaiting decision", "Assigned to me"],
    leftStripeTone: "warn",
    budgetRight: "$5.60 of $20.00",
    timeAgo: "2h",
    detailMeta: "Agent · Source: Awaiting approval · Run budget $5.60 of $20.00",
    actionBanner: {
      kind: "verification",
      eyebrow: "VERIFICATION APPROVAL",
      badgeLabel: "PENDING DECISION",
      badgeTone: "warn",
      title: "Approve verification check for Competitor price scan",
      description:
        "Review the run's recorded check activity and budget consumption before continuing or completing.",
      secondaryCtaLabel: "View timeline",
      ctaLabel: "Review verification",
    },
    agentBudget: {
      subtitle: "USD · Per-run budget ceiling",
      usedLabel: "28% USED",
      usedTone: "purple",
      spent: "$5.60",
      ceilingLabel: "of $20.00 ceiling",
      percent: 28,
      barTone: "purple",
      remainingLabel: "Remaining before pause",
      remainingAmount: "$14.40 USD",
    },
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client · Policy owner" },
      { initials: "V", name: "Vale", role: "WKforce managed agent", isVale: true },
    ],
    autonomyPolicy: {
      workType: "Market research",
      sideEffectClass: "No external side effects",
      budgetCeiling: "$20.00 per run",
      scope: "Bright Path Studio",
    },
    channels: [
      {
        id: "general",
        group: "GENERAL",
        title: "Verification log",
        subtitle: "Agent run checkpoints",
        kind: "human",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 0,
      decisionCount: 1,
      systemCount: 0,
      latestLabel: "Latest record 3h ago. Events are ordered by their recorded timestamps.",
      technicalEventCount: 1,
    },
    timelineEvents: [
      {
        id: "ev-comp-1",
        dateLabel: "Sun, Nov 29, 2026",
        title: "Verification requested",
        subtitle: "Decision check · Pending employer review",
        badgeLabel: "PENDING",
        badgeTone: "warn",
        badgeDot: true,
        timeAgo: "3h ago",
        icon: "check-circle",
        iconTone: "warn",
      },
    ],
    outcomeMoneyRows: [
      { label: "Recorded spend", value: "$5.60 USD" },
      { label: "Budget ceiling", value: "$20.00 USD" },
      { label: "Run status", value: "Awaiting approval", bold: true },
    ],
    outcomeChecks: [
      {
        title: "Verification",
        subtitle: "Requested 3h ago · Awaiting your sign-off",
        badgeLabel: "PENDING",
        badgeTone: "warn",
      },
    ],
  },
  {
    id: "emp-logo-refresh",
    role: "employer",
    section: "waiting",
    archetype: "contract",
    eyebrow: "CONTRACT WORK",
    title: "Logo and brand refresh",
    executorType: "Human",
    avatarKind: "initials",
    avatarText: "KE",
    subtitleLine: "Kemi O. · PACKAGE · Moodboard and three concepts +1 more",
    actionLine: "Awaiting your review",
    actionTone: "purple",
    statusLabel: "ACTIVE",
    statusTone: "ok",
    statusDot: true,
    filterBucket: ["All", "Active", "Awaiting decision", "Assigned to me"],
    leftStripeTone: "purple",
    timeAgo: "3h",
    detailMeta: "Contract · Day 19 of 25 · 2 contract packages",
    counterpartyLabel: "TALENT",
    counterpartyName: "Kemi O.",
    privacyNotice: "Viewing as Employer Owner · Employer-private notes stay inside your company",
    actionBanner: {
      kind: "delivery-review",
      eyebrow: "NEXT ACTION · 1 MILESTONE WAITING ON YOU",
      badgeLabel: "SUBMITTED FOR REVIEW",
      badgeTone: "warn",
      badgeDot: true,
      title: "Final logo and brand guide",
      description: "Final logo files (SVG, PNG) and the brand guide PDF are attached for review.",
      attachments: ["bright-path-logo-final.zip", "brand-guide-v1.pdf"],
      waitingMeta: "Waiting 6h · Nov 29, 9:06 AM",
      footnote: "Approving accepts the work. Nothing is paid until you release it.",
      ctaLabel: "Review delivery",
    },
    kpis: [
      { label: "HELD IN ESCROW", value: "$500.00", sub: "Milestone 2 funded" },
      { label: "RELEASED", value: "$350.00", sub: "Milestone 1 paid" },
      { label: "MILESTONES APPROVED", value: "1 of 2", sub: "50% complete" },
      { label: "WAITING ON YOU", value: "1", sub: "Oldest 6h ago", valueTone: "purple" },
    ],
    scopeEyebrow: "AGREEMENT",
    scopeHeading: "Agreed scope",
    scopeBody: "New primary logo, colour palette and a one-page brand guide for Bright Path Studio.",
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client" },
      { initials: "K", name: "Kemi O.", role: "Talent" },
    ],
    hasAgreementRecord: true,
    hasLegacyArchive: true,
    hasContractSupport: true,
    moneySummary: {
      heading: "MONEY",
      rows: [
        { label: "Contract amount", value: "$850.00" },
        { label: "Held in escrow", value: "$500.00" },
        { label: "Released", value: "$350.00" },
      ],
    },
    packages: [
      {
        id: "pkg-logo-1",
        indexLabel: "01",
        packageLabel: "Package 1",
        title: "Moodboard and three concepts",
        description: "Moodboard and three concepts delivered and accepted.",
        deliverable: "Moodboard and three concepts",
        criteria: "Moodboard and three concepts matches the approved brief.",
        statusLabel: "APPROVED",
        statusTone: "ok",
        statusDot: true,
        stage: "complete",
        amount: "$350.00",
        amountSub: "Released",
        stageMeta: "Released · $350.00",
      },
      {
        id: "pkg-logo-2",
        indexLabel: "02",
        packageLabel: "Package 2",
        title: "Final logo and brand guide",
        description: "Final logo and brand guide delivered and accepted.",
        deliverable: "Final logo and brand guide",
        criteria: "Final logo and brand guide matches the approved brief.",
        statusLabel: "NEEDS YOUR REVIEW",
        statusTone: "warn",
        statusDot: true,
        stage: "in-review",
        amount: "$500.00",
        amountSub: "Funded",
        submittedAt: "Nov 29, 2026 · 9:06 AM",
        submissionNote:
          "Final logo files (SVG, PNG) and the brand guide PDF are attached for review.",
        stageMeta: "2 evidence files · Nov 29, 9:06 AM",
        needsActionBadge: "OPENED FOR YOUR REVIEW",
        files: [
          { name: "bright-path-logo-final.zip", meta: "ZIP archive · Authenticated download" },
          {
            name: "brand-guide-v1.pdf",
            meta: "PDF document · Authenticated download",
            previewable: true,
          },
        ],
      },
    ],
    channels: [
      {
        id: "client-worker",
        group: "GENERAL",
        title: "Client and worker",
        subtitle: "Employer and offer participant",
        kind: "human",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 1,
      decisionCount: 1,
      systemCount: 0,
      latestLabel: "Latest record 6h ago. Events are ordered by their recorded timestamps.",
      technicalEventCount: 6,
    },
    timelineEvents: [
      {
        id: "ev-logo-1",
        dateLabel: "Sun, Nov 29, 2026",
        title: "Submitted for review",
        subtitle: "Final logo and brand guide",
        badgeLabel: "DELIVERY",
        badgeTone: "warn",
        badgeDot: true,
        timeAgo: "6h ago",
        icon: "box",
        iconTone: "purple",
      },
      {
        id: "ev-logo-2",
        dateLabel: "Thu, Nov 19, 2026",
        title: "Milestone approved",
        subtitle: "Moodboard and three concepts",
        badgeLabel: "DECISION",
        badgeTone: "ok",
        badgeDot: true,
        timeAgo: "10d ago",
        icon: "check-circle",
        iconTone: "ok",
      },
    ],
    outcomeMoneyRows: [
      { label: "Funded", value: "$850.00" },
      { label: "Released", value: "$350.00" },
      { label: "Held in escrow", value: "$500.00", bold: true },
    ],
    outcomeChecks: [
      {
        title: "Milestone 1",
        subtitle: "Moodboard and three concepts",
        badgeLabel: "APPROVED",
        badgeTone: "ok",
      },
      {
        title: "Milestone 2",
        subtitle: "Final logo and brand guide",
        badgeLabel: "REVIEW REQUESTED",
        badgeTone: "warn",
      },
    ],
  },
  {
    id: "emp-candle-alt-text",
    role: "employer",
    section: "waiting",
    archetype: "agent",
    eyebrow: "AGENT WORK",
    title: "Candle product alt text",
    executorType: "Agent",
    avatarKind: "agent",
    subtitleLine: "Agent",
    actionLine: "Checks running",
    actionTone: "purple",
    statusLabel: "VERIFYING",
    statusTone: "info",
    filterBucket: ["All", "Verifying"],
    leftStripeTone: "purple",
    budgetRight: "$2.60 of $8.00",
    timeAgo: "3h",
    detailMeta: "Agent · Source: Automated verification checks · Run budget $2.60 of $8.00",
    agentBudget: {
      subtitle: "USD · Per-run budget ceiling",
      usedLabel: "33% USED",
      usedTone: "purple",
      spent: "$2.60",
      ceilingLabel: "of $8.00 ceiling",
      percent: 33,
      barTone: "purple",
      remainingLabel: "Remaining before pause",
      remainingAmount: "$5.40 USD",
    },
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client · Policy owner" },
      { initials: "V", name: "Vale", role: "WKforce managed agent", isVale: true },
    ],
    autonomyPolicy: {
      workType: "Catalog accessibility",
      sideEffectClass: "No external side effects",
      budgetCeiling: "$8.00 per run",
      scope: "Bright Path Studio",
    },
    channels: [
      {
        id: "general",
        group: "GENERAL",
        title: "Verification log",
        subtitle: "Automated quality checks",
        kind: "human",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 0,
      decisionCount: 0,
      systemCount: 2,
      latestLabel: "Latest record 3h ago.",
      technicalEventCount: 4,
    },
    timelineEvents: [
      {
        id: "ev-candle-1",
        dateLabel: "Sun, Nov 29, 2026",
        title: "Accessibility check suite running",
        subtitle: "Validating 48 product image alt attributes",
        badgeLabel: "VERIFYING",
        badgeTone: "info",
        badgeDot: true,
        timeAgo: "3h ago",
        icon: "vale",
        iconTone: "purple",
      },
    ],
    outcomeMoneyRows: [
      { label: "Recorded spend", value: "$2.60 USD" },
      { label: "Budget ceiling", value: "$8.00 USD" },
      { label: "Run status", value: "Verifying", bold: true },
    ],
    outcomeChecks: [
      {
        title: "WCAG alt-text check",
        subtitle: "Started 3h ago · Automated review in progress",
        badgeLabel: "VERIFYING",
        badgeTone: "info",
      },
    ],
  },
  {
    id: "emp-storybook-dispute",
    role: "employer",
    section: "waiting",
    archetype: "disputed",
    eyebrow: "DISPUTED WORK",
    title: "Children's storybook illustrations",
    executorType: "Human",
    avatarKind: "initials",
    avatarText: "AM",
    subtitleLine: "Amaka I. · PACKAGE · Character sketches +2 more",
    statusLabel: "DISPUTED",
    statusTone: "danger",
    statusDot: true,
    filterBucket: ["All", "Disputed", "Assigned to me"],
    leftStripeTone: "danger",
    timeAgo: "8h",
    detailMeta: "Contract · Day 29 of 31 · 3 contract packages",
    counterpartyLabel: "TALENT",
    counterpartyName: "Amaka I.",
    privacyNotice: "Viewing as Employer Owner · Employer-private notes stay inside your company",
    actionBanner: {
      kind: "dispute-hold",
      eyebrow: "ACTION SAFEGUARDS · ACTIVE DISPUTE DT-MH3R9X-A7B",
      badgeLabel: "DECISIONS ON HOLD",
      badgeTone: "danger",
      badgeDot: true,
      title: "Contract decisions are on hold — Protected while the dispute is reviewed",
      description:
        "You can keep working and sharing delivery updates. Funding, release, approval, and completion controls will return when the case is resolved.",
      ctaLabel: "View dispute case",
    },
    kpis: [
      { label: "HELD IN ESCROW", value: "$800.00", sub: "Held during dispute" },
      { label: "RELEASED", value: "$300.00", sub: "Milestone 1 paid" },
      { label: "MILESTONES APPROVED", value: "1 of 3", sub: "33% complete" },
      { label: "WAITING ON YOU", value: "1", sub: "Oldest 3d ago · On hold", valueTone: "purple" },
    ],
    scopeEyebrow: "AGREEMENT",
    scopeHeading: "Agreed scope",
    scopeBody: "Twelve full-page illustrations and a cover for a 24-page picture book about the shop mascot.",
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client" },
      { initials: "A", name: "Amaka I.", role: "Talent" },
    ],
    hasAgreementRecord: true,
    moneySummary: {
      heading: "CONTRACT",
      rows: [
        { label: "Amount", value: "$1,400.00" },
        { label: "Milestones", value: "3" },
      ],
    },
    packages: [
      {
        id: "pkg-story-1",
        indexLabel: "01",
        packageLabel: "Package 1",
        title: "Character sketches",
        description: "Deliverable: Character sketches · Criteria: Character sketches matches the approved brief.",
        deliverable: "Character sketches",
        criteria: "Character sketches matches the approved brief.",
        statusLabel: "APPROVED",
        statusTone: "ok",
        statusDot: true,
        stage: "complete",
        amount: "$300.00",
        amountSub: "Released",
        stageMeta: "Nov 12, 2026, 02:06 PM",
      },
      {
        id: "pkg-story-2",
        indexLabel: "02",
        packageLabel: "Package 2",
        title: "Twelve coloured spreads",
        description: "Deliverable: Twelve coloured spreads · Criteria: Twelve coloured spreads matches the approved brief.",
        deliverable: "Twelve coloured spreads",
        criteria: "Twelve coloured spreads matches the approved brief.",
        statusLabel: "NEEDS YOUR REVIEW · ON HOLD",
        statusTone: "warn",
        statusDot: true,
        stage: "in-review",
        amount: "$800.00",
        amountSub: "Funded · Held during dispute",
        submittedAt: "Nov 26, 2026, 02:06 PM",
        submissionNote:
          "All twelve spreads plus two extra spot illustrations you asked for in chat.",
        stageMeta: "2 files · Nov 26, 2026, 02:06 PM",
        needsActionBadge: "APPROVAL HELD BY DISPUTE",
        files: [
          {
            name: "storybook-spreads-01-12.pdf",
            meta: "PDF document · Authenticated download",
            previewable: true,
          },
          { name: "spot-illustrations.zip", meta: "ZIP archive · Authenticated download" },
        ],
      },
      {
        id: "pkg-story-3",
        indexLabel: "03",
        packageLabel: "Package 3",
        title: "Cover and print files",
        description: "Deliverable: Cover and print files · Criteria: Cover and print files matches the approved brief.",
        deliverable: "Cover and print files",
        criteria: "Cover and print files matches the approved brief.",
        statusLabel: "PENDING",
        statusTone: "neutral",
        stage: "planned",
        amount: "$300.00",
        amountSub: "Due Dec 1",
        dueLabel: "Due Dec 1",
        stageMeta: "Due Dec 1",
      },
    ],
    disputeCase: {
      caseId: "DT-MH3R9X-A7B",
      title: "Two extra spot illustrations requested outside the agreed scope",
      statusLabel: "AWAITING RESPONSE",
      workPosture: "Delivery may continue",
      priority: "Medium",
      openedAt: "Nov 29, 7:06 AM",
      conversationSender: "Amaka I.",
      conversationTime: "Nov 29, 7:06 AM",
      conversationBody:
        "The spreads are finished and in review. I would like to agree a fee for the two extra spot illustrations before the cover.",
      resolutionText: "Add $160 to the cover milestone for the two spot illustrations.",
    },
    channels: [
      {
        id: "client-worker",
        group: "GENERAL",
        title: "Client and worker",
        subtitle: "Employer and offer participant",
        kind: "human",
      },
    ],
    messages: [
      {
        id: "msg-amaka-1",
        sender: "Amaka I.",
        initials: "AI",
        roleTag: "TALENT",
        timestamp: "Nov 29, 2026 · 07:06 AM",
        body: "I have opened a case about the two extra spot illustrations so we can agree on them properly. The spreads are ready for your review.",
      },
      {
        id: "msg-ebi-1",
        sender: "Ebi Okafor",
        initials: "EO",
        roleTag: "YOU · CLIENT",
        isSelf: true,
        timestamp: "Nov 29, 2026 · 07:14 AM",
        replyTo: {
          sender: "Amaka I.",
          timestamp: "Nov 29, 07:06 AM",
          excerpt: "I have opened a case about the two extra spot illustrations so we can agree on them properly...",
        },
        body: "Thanks Amaka — I am reviewing the twelve spreads now and will respond on the spot illustration fee shortly.",
      },
    ],
    timelineSummary: {
      deliveryCount: 1,
      decisionCount: 2,
      systemCount: 1,
      latestLabel: "Latest record 8h ago. Events are ordered by their recorded timestamps.",
      technicalEventCount: 5,
    },
    timelineEvents: [
      {
        id: "ev-story-1",
        dateLabel: "Sun, Nov 29, 2026",
        title: "Dispute opened · DT-MH3R9X-A7B",
        subtitle: "Two extra spot illustrations requested outside agreed scope",
        badgeLabel: "DISPUTE",
        badgeTone: "danger",
        badgeDot: true,
        timeAgo: "8h ago",
        icon: "check-circle",
        iconTone: "warn",
      },
      {
        id: "ev-story-2",
        dateLabel: "Thu, Nov 26, 2026",
        title: "Submitted for review",
        subtitle: "Twelve coloured spreads",
        badgeLabel: "DELIVERY",
        badgeTone: "warn",
        badgeDot: true,
        timeAgo: "3d ago",
        icon: "box",
        iconTone: "purple",
      },
      {
        id: "ev-story-3",
        dateLabel: "Thu, Nov 12, 2026",
        title: "Milestone approved",
        subtitle: "Character sketches",
        badgeLabel: "DECISION",
        badgeTone: "ok",
        badgeDot: true,
        timeAgo: "17d ago",
        icon: "check-circle",
        iconTone: "ok",
      },
    ],
    outcomeMoneyRows: [
      { label: "Contract total", value: "$1,400.00" },
      { label: "Released", value: "$300.00" },
      { label: "Held in escrow (dispute hold)", value: "$800.00", bold: true },
    ],
    outcomeChecks: [
      {
        title: "Milestone 1",
        subtitle: "Character sketches",
        badgeLabel: "APPROVED",
        badgeTone: "ok",
      },
      {
        title: "Dispute DT-MH3R9X-A7B",
        subtitle: "Pending resolution agreement",
        badgeLabel: "ON HOLD",
        badgeTone: "danger",
      },
    ],
  },
  {
    id: "emp-product-copywriting",
    role: "employer",
    section: "waiting",
    archetype: "offer",
    eyebrow: "OFFER REVIEW",
    title: "Product description copywriting",
    executorType: "Human",
    avatarKind: "initials",
    avatarText: "TA",
    subtitleLine: "Tara A. · PACKAGE · First 30 descriptions +1 more",
    statusLabel: "AWAITING DECISION",
    statusTone: "warn",
    filterBucket: ["All", "Awaiting decision", "Assigned to me"],
    leftStripeTone: "warn",
    timeAgo: "8h",
    detailMeta: "Contract · Source: Talent countered · 2 contract packages",
    counterpartyLabel: "TALENT",
    counterpartyName: "Tara A.",
    privacyNotice: "Viewing as Employer Owner · Employer-private notes stay inside your company",
    actionBanner: {
      kind: "counteroffer",
      eyebrow: "COUNTEROFFER · ACTION REQUIRED",
      badgeLabel: "TALENT CHANGED TERMS",
      badgeTone: "warn",
      badgeDot: true,
      title: "The talent changed the offer terms — review exact changes before forming the contract.",
      description: "",
      counterofferDeltas: [
        { label: "CONTRACT AMOUNT", oldVal: "$600.00", newVal: "$720.00", delta: "+$120.00" },
        { label: "FIRST 30 DESCRIPTIONS PRICE", oldVal: "$300.00", newVal: "$360.00", delta: "+$60.00" },
        { label: "REMAINING 30 DESCRIPTIONS PRICE", oldVal: "$300.00", newVal: "$360.00", delta: "+$60.00" },
      ],
      counterofferMessageFrom: "MESSAGE FROM TARA A.",
      counterofferMessage: "Each description needs light SEO research, so I have priced it at $12 each.",
      counterofferBaseTotal: 600,
      counterofferPackages: [
        { label: "First 30 descriptions price", price: 360 },
        { label: "Remaining 30 descriptions price", price: 360 },
      ],
    },
    kpis: [
      { label: "PROPOSED TOTAL", value: "$720.00", sub: "Up from $600.00 (+$120)" },
      { label: "PLANNED PACKAGES", value: "2", sub: "$360.00 per milestone" },
      { label: "MILESTONES APPROVED", value: "0 of 2", sub: "Pending contract acceptance" },
      { label: "OFFER STATUS", value: "Countered", sub: "Waiting on your response", valueTone: "purple" },
    ],
    scopeEyebrow: "OFFER",
    scopeHeading: "Offered scope",
    scopeBody: "Rewrite 60 product descriptions in a warm, plain-language brand voice.",
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client" },
      { initials: "T", name: "Tara A.", role: "Talent" },
    ],
    moneySummary: {
      heading: "CONTRACT",
      rows: [
        { label: "Amount", value: "$720.00" },
        { label: "Milestones", value: "2" },
      ],
    },
    packages: [
      {
        id: "pkg-copy-1",
        indexLabel: "01",
        packageLabel: "Package 1",
        title: "First 30 descriptions",
        description: "First 30 descriptions delivered and accepted · Matches the approved brief.",
        deliverable: "First 30 descriptions",
        criteria: "Matches the approved brief.",
        statusLabel: "PLANNED",
        statusTone: "neutral",
        stage: "planned",
        amount: "$360.00",
        amountSub: "Pending",
        stageMeta: "$360.00 proposed",
      },
      {
        id: "pkg-copy-2",
        indexLabel: "02",
        packageLabel: "Package 2",
        title: "Remaining 30 descriptions",
        description: "Remaining 30 descriptions delivered and accepted · Matches the approved brief.",
        deliverable: "Remaining 30 descriptions",
        criteria: "Matches the approved brief.",
        statusLabel: "PLANNED",
        statusTone: "neutral",
        stage: "planned",
        amount: "$360.00",
        amountSub: "Pending",
        stageMeta: "$360.00 proposed",
      },
    ],
    channels: [
      {
        id: "client-worker",
        group: "GENERAL",
        title: "Client and worker",
        subtitle: "Employer and offer participant",
        kind: "human",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 0,
      decisionCount: 0,
      systemCount: 0,
      latestLabel: "No recorded lifecycle events yet. Events appear once the offer forms a contract.",
      technicalEventCount: 0,
    },
    timelineEvents: [],
    outcomeMoneyRows: [
      { label: "Original offer", value: "$600.00" },
      { label: "Countered total", value: "$720.00", bold: true },
      { label: "Funding status", value: "Unfunded until accepted" },
    ],
    outcomeChecks: [
      {
        title: "Offer negotiation",
        subtitle: "Talent countered 8h ago · Awaiting decision",
        badgeLabel: "COUNTERED",
        badgeTone: "warn",
      },
    ],
  },
  {
    id: "emp-landing-page",
    role: "employer",
    section: "waiting",
    archetype: "contract",
    eyebrow: "CONTRACT WORK",
    title: "Landing page for Bright Path Studio",
    executorType: "Human",
    avatarKind: "initials",
    avatarText: "TA",
    subtitleLine: "Tara A. · PACKAGE · Landing page build",
    actionLine: "Awaiting your review",
    actionTone: "purple",
    statusLabel: "AWAITING DECISION",
    statusTone: "warn",
    filterBucket: ["All", "Awaiting decision"],
    leftStripeTone: "warn",
    timeAgo: "1d",
    detailMeta: "Contract · Day 11 of 14 · 1 contract package",
    counterpartyLabel: "TALENT",
    counterpartyName: "Tara A.",
    privacyNotice: "Viewing as Employer Owner · Employer-private notes stay inside your company",
    kpis: [
      { label: "HELD IN ESCROW", value: "$900.00", sub: "Milestone 1 funded" },
      { label: "RELEASED", value: "$0.00", sub: "Pending sign-off" },
      { label: "MILESTONES APPROVED", value: "0 of 1", sub: "In review" },
      { label: "WAITING ON YOU", value: "1", sub: "Oldest 1d ago", valueTone: "purple" },
    ],
    scopeEyebrow: "AGREEMENT",
    scopeHeading: "Agreed scope",
    scopeBody: "Responsive launch landing page with interactive pricing FAQ and waitlist capture.",
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client" },
      { initials: "T", name: "Tara A.", role: "Talent" },
    ],
    hasAgreementRecord: true,
    hasContractSupport: true,
    moneySummary: {
      heading: "MONEY",
      rows: [
        { label: "Contract amount", value: "$900.00" },
        { label: "Held in escrow", value: "$900.00" },
      ],
    },
    packages: [
      {
        id: "pkg-lp-1",
        indexLabel: "01",
        packageLabel: "Package 1",
        title: "Landing page build",
        description: "Production responsive build with QA checklist.",
        deliverable: "Landing page build",
        criteria: "Responsive across desktop and mobile viewports.",
        statusLabel: "NEEDS YOUR REVIEW",
        statusTone: "warn",
        statusDot: true,
        stage: "in-review",
        amount: "$900.00",
        amountSub: "Funded",
        submittedAt: "Nov 28, 2026 · 3:40 PM",
        submissionNote: "Staging build link and Lighthouse report attached.",
        stageMeta: "1 evidence file · 1d ago",
        files: [{ name: "bright-path-staging-report.pdf", meta: "PDF document", previewable: true }],
      },
    ],
    channels: [
      {
        id: "client-worker",
        group: "GENERAL",
        title: "Client and worker",
        subtitle: "Employer and offer participant",
        kind: "human",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 1,
      decisionCount: 0,
      systemCount: 0,
      latestLabel: "Latest record 1d ago.",
      technicalEventCount: 2,
    },
    timelineEvents: [
      {
        id: "ev-lp-1",
        dateLabel: "Sat, Nov 28, 2026",
        title: "Submitted for review",
        subtitle: "Landing page build",
        badgeLabel: "DELIVERY",
        badgeTone: "warn",
        badgeDot: true,
        timeAgo: "1d ago",
        icon: "box",
        iconTone: "purple",
      },
    ],
  },
  {
    id: "emp-monthly-sales",
    role: "employer",
    section: "waiting",
    archetype: "agent",
    eyebrow: "AGENT WORK",
    title: "Monthly sales summary",
    executorType: "Agent",
    avatarKind: "agent",
    subtitleLine: "Agent",
    statusLabel: "DRAFT",
    statusTone: "neutral",
    filterBucket: ["All"],
    leftStripeTone: "purple",
    budgetRight: "$0.00 of $15.00",
    timeAgo: "2d",
    detailMeta: "Agent · Draft policy · Run budget $0.00 of $15.00",
    agentBudget: {
      subtitle: "USD · Per-run budget ceiling",
      usedLabel: "0% USED",
      usedTone: "neutral",
      spent: "$0.00",
      ceilingLabel: "of $15.00 ceiling",
      percent: 0,
      barTone: "purple",
      remainingLabel: "Remaining before pause",
      remainingAmount: "$15.00 USD",
    },
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client · Policy owner" },
      { initials: "V", name: "Vale", role: "WKforce managed agent", isVale: true },
    ],
    autonomyPolicy: {
      workType: "Revenue reporting",
      sideEffectClass: "No external side effects",
      budgetCeiling: "$15.00 per run",
      scope: "Bright Path Studio",
    },
    channels: [],
    messages: [],
    timelineSummary: {
      deliveryCount: 0,
      decisionCount: 0,
      systemCount: 1,
      latestLabel: "Draft created 2d ago.",
      technicalEventCount: 1,
    },
    timelineEvents: [],
  },
  // ALL OTHER WORK
  {
    id: "emp-gaming-tournament",
    role: "employer",
    section: "other",
    archetype: "project-contract",
    eyebrow: "CONTRACT WORK",
    title: "Gaming tournament mobile platform",
    executorType: "Human",
    avatarKind: "initials",
    avatarText: "NO",
    subtitleLine: "Project-backed contract · PACKAGE · Player Registration and Avatar Rendering Engine",
    actionLine: "Plan & Vale advisory available",
    actionTone: "purple",
    statusLabel: "ACTIVE",
    statusTone: "ok",
    statusDot: true,
    filterBucket: ["All", "Active"],
    timeAgo: "4h",
    detailMeta: "Project-backed contract · 1 assigned package",
    counterpartyLabel: "ASSIGNED PACKAGE",
    counterpartyName: "Work Item 1",
    privacyNotice: "Viewing as Employer Owner · Employer-private notes stay inside your company",
    hasPlanTab: true,
    kpis: [
      { label: "HELD IN ESCROW", value: "$120.00", sub: "Work Item 1 funded" },
      { label: "RELEASED", value: "$0.00", sub: "Milestone in progress" },
      { label: "MILESTONES APPROVED", value: "0 of 1", sub: "Specification Rev 2 locked" },
      { label: "TIMELINE", value: "3 months", sub: "iOS & Android MVP" },
    ],
    scopeEyebrow: "AGREEMENT",
    scopeHeading: "Agreed scope",
    scopeBody:
      "Mobile users can register and generate realistic, low-data avatars from face and personality captures, establishing the foundational user profiles for tournament participation.",
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client" },
      { initials: "N", name: "Northlight Mobile Eng.", role: "Assigned Engineer" },
    ],
    hasAgreementRecord: true,
    hasContractSupport: true,
    moneySummary: {
      heading: "MONEY",
      rows: [
        { label: "Contract amount", value: "$120.00" },
        { label: "Held in escrow", value: "$120.00" },
        { label: "Timeline", value: "3 months" },
      ],
    },
    packages: [
      {
        id: "pkg-game-1",
        indexLabel: "01",
        packageLabel: "Work Item 1",
        title: "Player Registration and Avatar Rendering Engine",
        description:
          "Mobile users can register and generate realistic, low-data avatars from face and personality captures.",
        deliverable:
          "Mobile registration module with face/personality capture and low-data avatar rendering for iOS and Android",
        criteria:
          "New users complete registration with face and personality capture on mobile within acceptable data limits.",
        statusLabel: "APPROVED",
        statusTone: "ok",
        statusDot: true,
        stage: "in-progress",
        amount: "$120.00",
        amountSub: "Funded",
        stageMeta: "In progress · Work Item 1",
      },
    ],
    channels: [
      {
        id: "client-worker",
        group: "GENERAL",
        title: "Client and worker",
        subtitle: "Employer and offer participant",
        kind: "human",
      },
      {
        id: "vale-advisory",
        group: "ADVISORY",
        title: "Vale advisory",
        subtitle: "Authorized project owner",
        kind: "vale",
      },
    ],
    messages: [],
    valeDiscovery: [
      {
        sender: "Project owner",
        body: "I want to build a gaming tournament application strictly for gamers and international leagues in the way that it is meant to capture things.",
      },
      {
        sender: "Vale",
        body: "Great idea! I've started capturing your project description. Here's what I have so far:",
        bullets: [
          "Project: A gaming tournament application",
          "Target users: Gamers and international leagues",
          "Key capability: Designed to capture and record tournament-related data",
        ],
        questions: [
          "1. What specific data does the app need to capture? (e.g., player stats, match results, tournament brackets, team rosters, scores)",
          "2. What platforms are you targeting? (web, mobile, desktop, or all?)",
        ],
      },
    ],
    timelineSummary: {
      deliveryCount: 0,
      decisionCount: 1,
      systemCount: 1,
      latestLabel: "Latest record 4h ago.",
      technicalEventCount: 3,
    },
    timelineEvents: [
      {
        id: "ev-game-1",
        dateLabel: "Sun, Nov 29, 2026",
        title: "Specification Revision 2 approved",
        subtitle: "Player Registration and Avatar Rendering Engine locked",
        badgeLabel: "APPROVED",
        badgeTone: "ok",
        badgeDot: true,
        timeAgo: "4h ago",
        icon: "check-circle",
        iconTone: "ok",
      },
    ],
    outcomeMoneyRows: [
      { label: "Approved ceiling", value: "$120.00 USD" },
      { label: "Held in escrow", value: "$120.00 USD", bold: true },
    ],
    outcomeChecks: [
      {
        title: "Specification Rev 2",
        subtitle: "Immutable approved source document",
        badgeLabel: "APPROVED",
        badgeTone: "ok",
      },
    ],
  },
  {
    id: "emp-holiday-sourcing",
    role: "employer",
    section: "other",
    archetype: "project-contract",
    eyebrow: "BRIEF",
    title: "Holiday gift-box sourcing",
    executorType: "Human",
    avatarKind: "brief",
    subtitleLine: "Brief",
    actionLine: "Continue brief with Vale",
    actionTone: "purple",
    statusLabel: "ACTIVE",
    statusTone: "ok",
    filterBucket: ["All", "Active"],
    timeAgo: "5h",
    detailMeta: "Brief · Discovery in progress with Vale",
    hasPlanTab: true,
    channels: [
      {
        id: "vale-advisory",
        group: "ADVISORY",
        title: "Vale advisory",
        subtitle: "Authorized project owner",
        kind: "vale",
      },
    ],
    messages: [],
    valeDiscovery: [
      {
        sender: "Project owner",
        body: "We need sustainable seasonal gift boxes sourced and printed ahead of December shipping.",
      },
      {
        sender: "Vale",
        body: "Captured! Let's finalize unit quantities, packaging finishes, and target delivery windows.",
      },
    ],
    timelineSummary: {
      deliveryCount: 0,
      decisionCount: 0,
      systemCount: 1,
      latestLabel: "Brief updated 5h ago.",
      technicalEventCount: 1,
    },
    timelineEvents: [],
  },
  {
    id: "emp-brand-voice",
    role: "employer",
    section: "other",
    archetype: "offer",
    eyebrow: "OFFER REVIEW",
    title: "Brand voice guide",
    executorType: "Human",
    avatarKind: "initials",
    avatarText: "TA",
    subtitleLine: "Tara A. · PACKAGE · Voice principles and word lists +1 more",
    statusLabel: "AWAITING DECISION",
    statusTone: "warn",
    filterBucket: ["All", "Awaiting decision"],
    timeAgo: "6h",
    detailMeta: "Contract · Source: Countered · 2 contract packages",
    counterpartyLabel: "TALENT",
    counterpartyName: "Tara A.",
    privacyNotice: "Viewing as Employer Owner · Employer-private notes stay inside your company",
    kpis: [
      { label: "PROPOSED TOTAL", value: "$540.00", sub: "Down from $620.00 (-$80)" },
      { label: "PLANNED PACKAGES", value: "2", sub: "2 milestones" },
      { label: "MILESTONES APPROVED", value: "0 of 2", sub: "Pending acceptance" },
      { label: "OFFER STATUS", value: "Countered", sub: "Waiting on Tara A.", valueTone: "purple" },
    ],
    scopeEyebrow: "OFFER",
    scopeHeading: "Offered scope",
    scopeBody: "A short brand voice guide with tone rules, word lists and before-and-after examples.",
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client" },
      { initials: "T", name: "Tara A.", role: "Talent" },
    ],
    moneySummary: {
      heading: "CONTRACT",
      rows: [
        { label: "Proposed total", value: "$540.00" },
        { label: "Milestones", value: "2" },
      ],
    },
    packages: [
      {
        id: "pkg-bv-1",
        indexLabel: "01",
        packageLabel: "Package 1",
        title: "Voice principles and word lists",
        description: "Voice principles and word lists matches the approved brief.",
        deliverable: "Voice principles and word lists",
        criteria: "Matches the approved brief.",
        statusLabel: "PLANNED",
        statusTone: "neutral",
        stage: "planned",
        amount: "$260.00",
        amountSub: "Proposed",
        stageMeta: "$260.00 proposed",
      },
      {
        id: "pkg-bv-2",
        indexLabel: "02",
        packageLabel: "Package 2",
        title: "Examples and final guide",
        description: "Examples and final guide matches the approved brief.",
        deliverable: "Examples and final guide",
        criteria: "Matches the approved brief.",
        statusLabel: "PLANNED",
        statusTone: "neutral",
        stage: "planned",
        amount: "$280.00",
        amountSub: "Proposed",
        stageMeta: "$280.00 proposed",
      },
    ],
    channels: [
      {
        id: "client-worker",
        group: "GENERAL",
        title: "Client and worker",
        subtitle: "Employer and offer participant",
        kind: "human",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 0,
      decisionCount: 0,
      systemCount: 0,
      latestLabel: "No recorded events yet.",
      technicalEventCount: 0,
    },
    timelineEvents: [],
  },
  {
    id: "emp-brand-launch-kit",
    role: "employer",
    section: "other",
    archetype: "contract",
    eyebrow: "CONTRACT WORK",
    title: "Brand launch campaign kit",
    executorType: "Human",
    avatarKind: "initials",
    avatarText: "NO",
    subtitleLine: "Northlight Creative Collective · PACKAGE · Campaign key visuals +3 more",
    actionLine: "Milestone 4 of 4 in progress",
    actionTone: "purple",
    statusLabel: "ACTIVE",
    statusTone: "ok",
    filterBucket: ["All", "Active"],
    timeAgo: "11h",
    detailMeta: "Contract · Milestone 4 of 4 in progress",
    counterpartyLabel: "TALENT",
    counterpartyName: "Northlight Creative Collective",
    channels: [
      {
        id: "client-worker",
        group: "GENERAL",
        title: "Client and worker",
        subtitle: "Employer and collective",
        kind: "human",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 3,
      decisionCount: 3,
      systemCount: 0,
      latestLabel: "Latest record 11h ago.",
      technicalEventCount: 4,
    },
    timelineEvents: [],
  },
  {
    id: "emp-shopify-build",
    role: "employer",
    section: "other",
    archetype: "contract",
    eyebrow: "CONTRACT WORK",
    title: "Shopify storefront build",
    executorType: "Human",
    avatarKind: "initials",
    avatarText: "DA",
    subtitleLine: "Daniel A. · PACKAGE · Theme setup and homepage +2 more",
    actionLine: "Milestone 2 of 3 in progress",
    actionTone: "purple",
    statusLabel: "ACTIVE",
    statusTone: "ok",
    filterBucket: ["All", "Active"],
    timeAgo: "22h",
    detailMeta: "Contract · Milestone 2 of 3 in progress",
    counterpartyLabel: "TALENT",
    counterpartyName: "Daniel A.",
    channels: [
      {
        id: "client-worker",
        group: "GENERAL",
        title: "Client and worker",
        subtitle: "Employer and offer participant",
        kind: "human",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 1,
      decisionCount: 1,
      systemCount: 0,
      latestLabel: "Latest record 22h ago.",
      technicalEventCount: 2,
    },
    timelineEvents: [],
  },
  {
    id: "emp-vale-faq-closed",
    role: "employer",
    section: "other",
    archetype: "vale-closed",
    eyebrow: "VALE WORK",
    title: "Draft customer FAQ from support emails",
    executorType: "Agent",
    avatarKind: "agent",
    subtitleLine: "Agent",
    actionLine: "Receipt available",
    actionTone: "ok",
    statusLabel: "DONE",
    statusTone: "ok",
    filterBucket: ["All", "Done"],
    budgetRight: "$7.80 of $25.00",
    timeAgo: "2d",
    detailMeta: "Vale · Completed Nov 26, 2026",
    kpis: [
      { label: "COMPLETED", value: "Nov 26, 2026", sub: "3 days ago" },
      { label: "RUN SPEND", value: "$7.80", sub: "31% of $25.00 ceiling" },
      { label: "TRACE EVENTS", value: "2", sub: "Retained evidence" },
      { label: "VERIFICATION", value: "Approved", sub: "Receipt available", valueTone: "ok" },
    ],
    agentBudget: {
      subtitle: "USD · Final recorded spend",
      usedLabel: "31% USED",
      usedTone: "ok",
      spent: "$7.80",
      ceilingLabel: "of $25.00 budget used",
      percent: 31,
      barTone: "ok",
      remainingLabel: "Unused budget",
      remainingAmount: "$17.20 USD",
    },
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client · Policy owner" },
      { initials: "V", name: "Vale", role: "WKforce managed agent", isVale: true },
    ],
    autonomyPolicy: {
      workType: "Customer support content",
      sideEffectClass: "No external side effects",
      budgetCeiling: "$25.00 per run",
      scope: "Bright Path Studio",
    },
    channels: [
      {
        id: "general",
        group: "GENERAL",
        title: "Vale run log",
        subtitle: "Completed run record",
        kind: "vale",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 0,
      decisionCount: 2,
      systemCount: 1,
      latestLabel: "Latest record 3d ago. Events are ordered by their recorded timestamps.",
      technicalEventCount: 2,
    },
    timelineEvents: [
      {
        id: "ev-faq-1",
        dateLabel: "Thu, Nov 26, 2026",
        title: "Verification decided",
        subtitle: "",
        badgeLabel: "APPROVED",
        badgeTone: "ok",
        badgeDot: true,
        timeAgo: "3d ago",
        icon: "check-circle",
        iconTone: "ok",
      },
      {
        id: "ev-faq-2",
        dateLabel: "Thu, Nov 26, 2026",
        title: "Vale work finished",
        subtitle: "",
        badgeLabel: "COMPLETED",
        badgeTone: "ok",
        badgeDot: true,
        timeAgo: "3d ago",
        icon: "vale",
        iconTone: "purple",
      },
      {
        id: "ev-faq-3",
        dateLabel: "Thu, Nov 26, 2026",
        title: "Verification requested",
        subtitle: "",
        timeAgo: "3d ago",
        icon: "check-circle",
        iconTone: "ok",
      },
    ],
    outcomeMoneyRows: [
      { label: "Final recorded spend", value: "$7.80 USD" },
      { label: "Budget ceiling", value: "$25.00 USD" },
      { label: "Unused budget", value: "$17.20 USD", bold: true },
    ],
    outcomeChecks: [
      {
        title: "Verification",
        subtitle: "Approved Nov 26, 2026 · Receipt stored",
        badgeLabel: "APPROVED",
        badgeTone: "ok",
      },
    ],
  },
];

export const TALENT_WORK_ITEMS: WorkItemRecord[] = [
  {
    id: "tal-fleet-dashboard",
    role: "talent",
    section: "waiting",
    archetype: "talent-contract",
    eyebrow: "CONTRACT WORK",
    title: "Fleet logistics dashboard",
    executorType: "Human",
    avatarKind: "initials",
    avatarText: "NL",
    subtitleLine: "Northwind Logistics Ltd · PACKAGE · Dashboard UI and charts +2 more",
    actionLine: "2 milestones ready to submit · $3,200.00 funded",
    actionTone: "purple",
    statusLabel: "ACTIVE",
    statusTone: "ok",
    statusDot: true,
    filterBucket: ["All", "Active", "Assigned to me"],
    leftStripeTone: "purple",
    timeAgo: "2h",
    detailMeta: "Contract · Day 32 of 56 · 3 contract packages",
    counterpartyLabel: "CLIENT",
    counterpartyName: "Northwind Logistics Ltd",
    privacyNotice:
      "Viewing as Talent · Personal contract · Only you and the employer's authorized participants can access this contract",
    actionBanner: {
      kind: "talent-submit",
      eyebrow: "NEXT ACTION · 2 DELIVERIES READY TO SUBMIT",
      secondaryBadge: "NEXT DUE DEC 7",
      title: "2 milestones are ready to submit — Dashboard UI and charts ($3,200.00 funded)",
      description:
        "Open the delivery workspace to attach files, links, and notes. Your client reviews the submission before anything is paid.",
      ctaLabel: "Prepare delivery",
    },
    kpis: [
      { label: "HELD IN ESCROW", value: "$3,200.00", sub: "Milestone 2 funded" },
      { label: "EARNED", value: "$2,800.00", sub: "Milestone 1 released", valueTone: "ok" },
      { label: "MILESTONES APPROVED", value: "1 of 3", sub: "33% approved" },
      { label: "READY TO SUBMIT", value: "2", sub: "Next due Dec 7", valueTone: "purple" },
    ],
    scopeEyebrow: "AGREEMENT",
    scopeHeading: "Agreed scope",
    scopeBody: "Operations dashboard showing live fleet positions, delivery SLAs and depot throughput.",
    parties: [
      { initials: "N", name: "Northwind Logistics Ltd", role: "Client" },
      { initials: "T", name: "Tara A.", role: "Talent (You)" },
    ],
    hasAgreementRecord: true,
    hasLegacyArchive: true,
    moneySummary: {
      heading: "MONEY ON THIS WORK",
      rows: [
        { label: "Released to you", value: "$2,800.00", valueTone: "ok" },
        { label: "Held in escrow", value: "$3,200.00" },
        { label: "Total project value", value: "$9,600.00" },
        { label: "Milestones", value: "3" },
      ],
    },
    packages: [
      {
        id: "pkg-fleet-1",
        indexLabel: "01",
        packageLabel: "Package 1",
        title: "Data model and API integration",
        description: "Data model and API integration delivered and accepted.",
        deliverable: "Data model and API integration",
        criteria: "Data model and API integration matches the approved brief.",
        statusLabel: "APPROVED",
        statusTone: "ok",
        statusDot: true,
        stage: "complete",
        amount: "$2,800.00",
        amountSub: "Released",
        stageMeta: "Released · $2,800.00",
      },
      {
        id: "pkg-fleet-2",
        indexLabel: "02",
        packageLabel: "Package 2",
        title: "Dashboard UI and charts",
        description: "Dashboard UI and charts delivered and accepted.",
        deliverable: "Dashboard UI and charts",
        criteria: "Dashboard UI and charts matches the approved brief.",
        statusLabel: "IN PROGRESS",
        statusTone: "info",
        statusDot: true,
        stage: "in-progress",
        amount: "$3,200.00",
        amountSub: "Funded",
        dueLabel: "due Dec 7",
        stageMeta: "Ready to submit · Due Dec 7",
        needsActionBadge: "READY TO SUBMIT",
      },
      {
        id: "pkg-fleet-3",
        indexLabel: "03",
        packageLabel: "Package 3",
        title: "Alerts and rollout",
        description: "Alerts and rollout delivered and accepted.",
        deliverable: "Alerts and rollout",
        criteria: "Alerts and rollout matches the approved brief.",
        statusLabel: "PLANNED",
        statusTone: "neutral",
        stage: "planned",
        amount: "$3,600.00",
        amountSub: "Scheduled",
        dueLabel: "due Dec 25",
        stageMeta: "Ready to submit · Due Dec 25",
      },
    ],
    channels: [
      {
        id: "client-worker",
        group: "GENERAL",
        title: "Client and worker",
        subtitle: "Northwind Logistics Ltd & Tara A.",
        kind: "human",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 1,
      decisionCount: 1,
      systemCount: 0,
      latestLabel: "Latest record 5d ago.",
      technicalEventCount: 3,
    },
    timelineEvents: [
      {
        id: "ev-fleet-1",
        dateLabel: "Tue, Nov 24, 2026",
        title: "Milestone approved & released",
        subtitle: "Data model and API integration · $2,800.00",
        badgeLabel: "DECISION",
        badgeTone: "ok",
        badgeDot: true,
        timeAgo: "5d ago",
        icon: "check-circle",
        iconTone: "ok",
      },
    ],
    outcomeMoneyRows: [
      { label: "Released to you", value: "$2,800.00" },
      { label: "Held in escrow", value: "$3,200.00" },
      { label: "Total project value", value: "$9,600.00", bold: true },
    ],
    outcomeChecks: [
      {
        title: "Milestone 1",
        subtitle: "Data model and API integration",
        badgeLabel: "APPROVED",
        badgeTone: "ok",
      },
      {
        title: "Milestone 2",
        subtitle: "Dashboard UI and charts · Due Dec 7",
        badgeLabel: "IN PROGRESS",
        badgeTone: "info",
      },
    ],
  },
  {
    id: "tal-brand-voice",
    role: "talent",
    section: "waiting",
    archetype: "talent-offer",
    eyebrow: "OFFER REVIEW",
    title: "Brand voice guide",
    executorType: "Human",
    avatarKind: "initials",
    avatarText: "BP",
    subtitleLine: "Bright Path Studio · PACKAGE · Voice principles and word lists +1 more",
    actionLine: "Client counteroffer · Awaiting your response",
    actionTone: "warn",
    statusLabel: "OFFERED",
    statusTone: "info",
    statusDot: true,
    filterBucket: ["All", "Awaiting decision", "Assigned to me"],
    leftStripeTone: "warn",
    timeAgo: "6h",
    detailMeta: "Contract · Source: Countered · 2 contract packages",
    counterpartyLabel: "CLIENT",
    counterpartyName: "Bright Path Studio",
    privacyNotice:
      "Viewing as Talent · Personal contract · Only you and the employer's authorized participants can access this contract",
    actionBanner: {
      kind: "talent-counteroffer",
      eyebrow: "OFFER TERMS · CLIENT COUNTEROFFER",
      badgeLabel: "AWAITING YOUR RESPONSE",
      badgeTone: "warn",
      badgeDot: true,
      title: "Review the offer — accept, propose different commercial terms, or decline from this Work item.",
      description: "",
      counterofferDeltas: [
        { label: "CONTRACT AMOUNT", oldVal: "$620.00", newVal: "$540.00", delta: "-$80.00" },
        { label: "VOICE PRINCIPLES & WORD LISTS", oldVal: "$300.00", newVal: "$260.00", delta: "-$40.00" },
        { label: "EXAMPLES & FINAL GUIDE", oldVal: "$320.00", newVal: "$280.00", delta: "-$40.00" },
      ],
      counterofferMessageFrom: "MESSAGE FROM BRIGHT PATH STUDIO",
      counterofferMessage:
        "We can meet you in the middle if the examples cover 25 product lines instead of 40.",
      counterofferBaseTotal: 620,
      counterofferPackages: [
        { label: "Voice principles & word lists", price: 260 },
        { label: "Examples & final guide", price: 280 },
      ],
    },
    kpis: [
      { label: "PROPOSED TOTAL", value: "$540.00", sub: "Down from $620.00 (-$80.00)" },
      { label: "PLANNED PACKAGES", value: "2", sub: "2 milestones" },
      { label: "MILESTONES APPROVED", value: "0 of 2", sub: "Pending contract acceptance" },
      { label: "OFFER STATUS", value: "Countered", sub: "Waiting on your response", valueTone: "purple" },
    ],
    scopeEyebrow: "OFFER",
    scopeHeading: "Offered scope",
    scopeBody: "A short brand voice guide with tone rules, word lists and before-and-after examples.",
    parties: [
      { initials: "B", name: "Bright Path Studio", role: "Client" },
      { initials: "T", name: "Tara A.", role: "Talent (You)" },
    ],
    moneySummary: {
      heading: "CONTRACT",
      rows: [
        { label: "Proposed total", value: "$540.00" },
        { label: "Milestones", value: "2" },
      ],
    },
    packages: [
      {
        id: "pkg-tbv-1",
        indexLabel: "01",
        packageLabel: "Package 1",
        title: "Voice principles and word lists",
        description:
          "Deliverable: Voice principles and word lists · Criteria: Voice principles and word lists matches the approved brief.",
        deliverable: "Voice principles and word lists",
        criteria: "Matches the approved brief.",
        statusLabel: "PLANNED",
        statusTone: "neutral",
        stage: "planned",
        amount: "$260.00",
        amountSub: "Proposed",
        stageMeta: "$260.00 proposed",
      },
      {
        id: "pkg-tbv-2",
        indexLabel: "02",
        packageLabel: "Package 2",
        title: "Examples and final guide",
        description:
          "Deliverable: Examples and final guide · Criteria: Examples and final guide matches the approved brief.",
        deliverable: "Examples and final guide",
        criteria: "Matches the approved brief.",
        statusLabel: "PLANNED",
        statusTone: "neutral",
        stage: "planned",
        amount: "$280.00",
        amountSub: "Proposed",
        stageMeta: "$280.00 proposed",
      },
    ],
    channels: [
      {
        id: "client-worker",
        group: "GENERAL",
        title: "Client and worker",
        subtitle: "Bright Path Studio & Tara A.",
        kind: "human",
      },
    ],
    messages: [],
    timelineSummary: {
      deliveryCount: 0,
      decisionCount: 0,
      systemCount: 0,
      latestLabel: "No recorded events yet.",
      technicalEventCount: 0,
    },
    timelineEvents: [],
    outcomeMoneyRows: [
      { label: "Original offer", value: "$620.00" },
      { label: "Client counteroffer", value: "$540.00", bold: true },
    ],
    outcomeChecks: [
      {
        title: "Client counteroffer",
        subtitle: "Received 6h ago · Awaiting your response",
        badgeLabel: "AWAITING RESPONSE",
        badgeTone: "warn",
      },
    ],
  },
];
