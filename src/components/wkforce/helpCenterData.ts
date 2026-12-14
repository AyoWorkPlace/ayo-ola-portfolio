import type { WkStatusTone } from "./wkTokens";

export interface HelpGuideArticle {
  id: string;
  sidebarLabel: string;
  pillLabel: string;
  readTime: string;
  title: string;
  lead: string;
  section1Title: string;
  section1Body: string;
  section2Title: string;
  steps: string[];
  calloutTitle: string;
  calloutBody: string;
  toc: string[];
}

export type TicketStatus = "In Progress" | "Open" | "Resolved" | "Closed";
export type TicketPriority = "Urgent" | "High" | "Medium" | "Low";

export interface TicketAttachment {
  name: string;
  meta: string;
  kind: "image" | "pdf";
}

export interface TicketMessage {
  id: string;
  sender: string;
  initials: string;
  isSupport: boolean;
  badgeLabel?: string;
  timestamp: string;
  body: string;
  attachment?: TicketAttachment;
}

export interface SupportTicketRecord {
  id: string; // "#TKT-2026-00272"
  subject: string;
  category: string;
  updated: string;
  created: string;
  resolvedAt?: string;
  closedAt?: string;
  status: TicketStatus;
  priority: TicketPriority;
  messages: TicketMessage[];
  attachments: TicketAttachment[];
  relatedArticles: Array<{
    guideId: string;
    title: string;
    tag: string;
    tagTone: WkStatusTone;
    readTime: string;
  }>;
}

export const GETTING_STARTED_GUIDES: HelpGuideArticle[] = [
  {
    id: "guide-platform-overview",
    sidebarLabel: "Platform overview",
    pillLabel: "Getting started · Overview",
    readTime: "3 min read",
    title: "WKforce platform overview",
    lead: "WKforce connects plain-language project briefs, vetted human talent, and bounded AI agents inside one auditable workspace from idea to verified payout.",
    section1Title: "One calm workspace from brief to delivery",
    section1Body:
      "Every engagement moves through explicit phases — Brief, Talent Matching, Offer & Negotiation, Milestone Delivery, and Verified Payout. Nothing publishes, charges, or releases without your recorded approval.",
    section2Title: "How the core areas fit together",
    steps: [
      "Use Ask Vale (or manual setup) to structure scope, deliverables, and acceptance criteria.",
      "Review semantically ranked individuals, Talent Teams, and connected AI agents in Workforce.",
      "Track submissions, evidence files, messages, and dispute holds inside Work.",
      "Manage plans, invoices, verified reputation, and team payout readiness in Account.",
    ],
    calloutTitle: "Every role stays clearly scoped",
    calloutBody:
      "Switch between Employer and Talent perspectives at any time in the topbar. Personal contracts, employer-private notes, and team records remain strictly separated.",
    toc: ["One calm workspace", "How core areas fit together", "Role separation"],
  },
  {
    id: "guide-ask-vale",
    sidebarLabel: "1. Ask Vale & project briefs",
    pillLabel: "Getting started · Guide 1 of 7",
    readTime: "3 min read",
    title: "Ask Vale & preparing a project brief",
    lead: "Ask Vale helps you shape a grounded Working Brief before saving a private Work draft — capturing scope, budget, timeline, and capabilities without skipping approvals.",
    section1Title: "What happens in a Vale conversation",
    section1Body:
      "Start from Console by describing the outcome you need or attaching supporting documents. Vale asks targeted questions to structure your Brief and flags open details that still require your review.",
    section2Title: "How to prepare a Work draft",
    steps: [
      "Open Ask Vale from your Console or the right-hand Vale rail.",
      "Describe your project goals, constraints, and any files to review.",
      "Review the Working Brief panel as Vale structures scope, budget, and timeline.",
      "Save as a private Work draft when ready — nothing publishes until you approve.",
    ],
    calloutTitle: "Prefer to draft manually?",
    calloutBody:
      "You can also create a private Work draft directly without Vale and complete your Specification, capabilities, and budget inside Work.",
    toc: ["What happens in Vale", "Prepare a Work draft", "Drafting manually"],
  },
  {
    id: "guide-talent-matches",
    sidebarLabel: "2. Talent matches",
    pillLabel: "Getting started · Guide 2 of 7",
    readTime: "4 min read",
    title: "Evaluating semantic talent & agent matches",
    lead: "Once your brief is approved, WKforce ranks verified professionals, Talent Teams, and bounded AI agents against your deliverables and explains every match.",
    section1Title: "How match explanations work",
    section1Body:
      "Instead of keyword guessing, WKforce compares your package acceptance criteria against recorded delivery outcomes, discipline fit, and verified team readiness.",
    section2Title: "Comparing candidates cleanly",
    steps: [
      "Open your approved Work Plan to view ranked recommendations per package.",
      "Inspect verified contract reviews and past delivery signals for each candidate.",
      "Check whether a package is better suited to an individual, a Talent Team, or a bounded agent.",
      "Shortlist your preferred execution party and move directly into Offer Workspace.",
    ],
    calloutTitle: "Direct & team reputation stay distinct",
    calloutBody:
      "Every review is attached to one exact completed contract — so you can always see whether past results came from direct solo work or a multi-member Team.",
    toc: ["How match explanations work", "Comparing candidates", "Reputation integrity"],
  },
  {
    id: "guide-offer-workspace",
    sidebarLabel: "3. Offer workspace",
    pillLabel: "Getting started · Guide 3 of 7",
    readTime: "3 min read",
    title: "Building structured offers & milestones",
    lead: "Turn your approved work packages into clear milestone-based offers with locked deliverables, dates, and acceptance criteria before any money moves.",
    section1Title: "Package prices drive contract totals",
    section1Body:
      "Each milestone maps 1-to-1 to a defined package. Both parties review exact deliverables, timelines, and amounts before forming the binding contract record.",
    section2Title: "Preparing an offer to send",
    steps: [
      "Select the execution party (individual talent or published Talent Team).",
      "Confirm start dates, end dates, and per-package milestone pricing.",
      "Verify that acceptance criteria reflect what will be checked at delivery review.",
      "Send the offer — funds remain uncommitted until both sides accept.",
    ],
    calloutTitle: "Immutable agreement records",
    calloutBody:
      "At acceptance, WKforce captures an immutable PDF record of exact agreed terms so there is never ambiguity during delivery or dispute review.",
    toc: ["Package pricing", "Preparing an offer", "Immutable agreement records"],
  },
  {
    id: "guide-negotiation",
    sidebarLabel: "4. Negotiation",
    pillLabel: "Getting started · Guide 4 of 7",
    readTime: "3 min read",
    title: "Reviewing counteroffers & term changes",
    lead: "When either side proposes different commercial terms or schedules, WKforce highlights exact line-by-line price deltas before a contract is formed.",
    section1Title: "Zero hidden term edits",
    section1Body:
      "Counteroffers display previous vs. proposed amounts side by side with clear delta badges (e.g. +$120.00) alongside the sender's explanation note.",
    section2Title: "Responding to a counteroffer",
    steps: [
      "Open the highlighted Counteroffer banner inside Work Detail.",
      "Compare the original offer total against each updated package price.",
      "Accept and form the contract, propose different terms, or decline cleanly.",
      "If proposing new terms, only changed fields are sent for review.",
    ],
    calloutTitle: "No charges during negotiation",
    calloutBody:
      "Counteroffer exchanges never lock escrow funds. Funding only becomes available once both parties sign off on identical terms.",
    toc: ["Zero hidden edits", "Responding to a counteroffer", "Funding timing"],
  },
  {
    id: "guide-work-delivery",
    sidebarLabel: "5. Work & delivery",
    pillLabel: "Getting started · Guide 5 of 7",
    readTime: "4 min read",
    title: "Managing milestones, deliveries & reviews",
    lead: "Track every package across Planned, In progress, In review, and Complete stages with verified evidence downloads and explicit approval drawers.",
    section1Title: "Approving work vs. releasing payment",
    section1Body:
      "Delivery submission, work acceptance, and payout release are intentionally distinct checkpoints so employers can verify evidence against agreed criteria calmly.",
    section2Title: "How a delivery review round works",
    steps: [
      "Talent opens Prepare delivery to attach files, links, and submission notes.",
      "The milestone moves to In review and surfaces in the employer's Waiting on you list.",
      "Employer opens Review delivery to inspect verified files against acceptance criteria.",
      "Approve the package or request revisions — every decision is logged in Timeline.",
    ],
    calloutTitle: "Dispute safeguards protect both parties",
    calloutBody:
      "If an issue cannot be resolved in Messages, opening a dispute holds release and completion actions while preserving all evidence and conversation history.",
    toc: ["Approval vs. release", "Delivery review round", "Dispute safeguards"],
  },
  {
    id: "guide-escrow-payments",
    sidebarLabel: "6. Escrow & payments",
    pillLabel: "Getting started · Guide 6 of 7",
    readTime: "5 min read",
    title: "How escrow deposits, releases, and protection work",
    lead: "Understand milestone escrow funding, release checkpoints, dispute holds, and how refunds return directly to your available WKforce wallet balance.",
    section1Title: "How milestone escrow protects engagements",
    section1Body:
      "Funding a milestone places the exact package amount into protected escrow before work begins. Funds are never released automatically without an authorized approval action.",
    section2Title: "Lifecycle of an escrow milestone",
    steps: [
      "Fund the active milestone once contract terms are accepted by both parties.",
      "Funds remain Held in escrow while talent delivers against agreed criteria.",
      "If a dispute is raised, release controls lock automatically until resolution.",
      "Once approved and released, receipts and invoices appear immediately in Account.",
    ],
    calloutTitle: "Escrow refunds credit immediately",
    calloutBody:
      "Approved escrow refunds return directly to your available WKforce wallet balance and can be applied straight toward your next milestone.",
    toc: ["Escrow protection", "Milestone lifecycle", "Escrow refunds"],
  },
  {
    id: "guide-team-management",
    sidebarLabel: "7. Team management",
    pillLabel: "Getting started · Guide 7 of 7",
    readTime: "4 min read",
    title: "Creating Teams, permissions & finance readiness",
    lead: "Organize multi-disciplinary talent into published Teams with explicit leader delegation, readiness checklists, and transparent allocation records.",
    section1Title: "Explicit, Team-scoped permissions",
    section1Body:
      "Membership alone never grants hidden contract or payout authority. Team leaders control profile edits, invitations, and delegated administration explicitly.",
    section2Title: "Preparing a Team to apply for Work",
    steps: [
      "Create a private draft Team with your discipline and employer-facing summary.",
      "Send one-use, audience-bound email invitations that expire after seven days.",
      "Check the 4-part Readiness checklist and publish the Team when ready.",
      "Review verification status and historical accounting allocations inside Team Finance.",
    ],
    calloutTitle: "Allocations are accounting facts, not a shared balance",
    calloutBody:
      "Team Finance shows payout verification status and individual allocation history while keeping raw payout destination details restricted.",
    toc: ["Explicit permissions", "Preparing a Team", "Team Finance rules"],
  },
];

export const POPULAR_ARTICLES = [
  {
    guideId: "guide-escrow-payments",
    title: "How escrow deposits, releases, and protection work",
    desc: "Understand milestone funding, review windows, and dispute holds.",
    tag: "Billing & Escrow",
    tagTone: "ok" as WkStatusTone,
    readTime: "5 min read",
  },
  {
    guideId: "guide-platform-overview",
    title: "KYC verification requirements & approval checks",
    desc: "Documents accepted and what each account verification state means.",
    tag: "Verification",
    tagTone: "warn" as WkStatusTone,
    readTime: "4 min read",
  },
  {
    guideId: "guide-team-management",
    title: "How to reset your password & secure sign-in",
    desc: "Recover account access safely and review active sessions.",
    tag: "Account",
    tagTone: "info" as WkStatusTone,
    readTime: "3 min read",
  },
];

export const BROWSE_TOPICS = [
  {
    title: "Getting started",
    desc: "Platform overview, Ask Vale & briefs",
    icon: "compass" as const,
    bgTone: "purple" as WkStatusTone,
    guideId: "guide-platform-overview",
  },
  {
    title: "Billing & payments",
    desc: "Invoices, escrow, top-ups & plans",
    icon: "credit-card" as const,
    bgTone: "ok" as WkStatusTone,
    guideId: "guide-escrow-payments",
  },
  {
    title: "Projects & offers",
    desc: "Proposals, milestones & delivery",
    icon: "briefcase" as const,
    bgTone: "info" as WkStatusTone,
    guideId: "guide-offer-workspace",
  },
  {
    title: "Verification & KYC",
    desc: "Identity checks & company seats",
    icon: "shield-check" as const,
    bgTone: "warn" as WkStatusTone,
    guideId: "guide-platform-overview",
  },
  {
    title: "Disputes & safety",
    desc: "Evidence, holds & resolution",
    icon: "balance" as const,
    bgTone: "danger" as WkStatusTone,
    guideId: "guide-work-delivery",
  },
  {
    title: "Account & technical",
    desc: "Login, teams, bugs & settings",
    icon: "gear" as const,
    bgTone: "neutral" as WkStatusTone,
    guideId: "guide-team-management",
  },
];

export const INITIAL_TICKETS: SupportTicketRecord[] = [
  {
    id: "#TKT-2026-00272",
    subject: "Team invitation to funmi.bello@example.com never arrived",
    category: "Account & Login",
    updated: "Nov 28, 1:48 AM",
    created: "Nov 25, 2026",
    status: "In Progress",
    priority: "Medium",
    attachments: [
      {
        name: "team-invite-still-pending.png",
        meta: "PNG · Attached Nov 25",
        kind: "image",
      },
    ],
    messages: [
      {
        id: "tm-1",
        sender: "Ebi Okafor (You)",
        initials: "EO",
        isSupport: false,
        badgeLabel: "Original report",
        timestamp: "Nov 25, 2026 · 6:12 PM",
        body: "I invited Funmi Bello (funmi.bello@example.com) to Bright Path Studio as a viewer on 12 October. She never received the email, and on our Team page the invitation still shows as Pending even though it should have expired on 19 October. Screenshot of the Team page attached.",
        attachment: {
          name: "team-invite-still-pending.png",
          meta: "PNG image · 184 KB",
          kind: "image",
        },
      },
      {
        id: "tm-2",
        sender: "Support Team",
        initials: "ST",
        isSupport: true,
        badgeLabel: "WKforce Support",
        timestamp: "Nov 27, 2026 · 7:48 PM",
        body: "Thanks Ebi. I can see the invitation to funmi.bello@example.com created on 12 October with a 19 October expiry, so the link in that email would no longer work even if it arrived now. Could you confirm the address is spelled correctly, and ask Funmi to check her spam and promotions folders for a message from WKforce?",
      },
      {
        id: "tm-3",
        sender: "Ebi Okafor (You)",
        initials: "EO",
        isSupport: false,
        timestamp: "Nov 27, 2026 · 9:15 PM",
        body: "The address is correct. She checked spam and promotions and there is nothing from WKforce at all. Chidi got his invitation back in April without any trouble.",
      },
      {
        id: "tm-4",
        sender: "Support Team",
        initials: "ST",
        isSupport: true,
        badgeLabel: "WKforce Support",
        timestamp: "Nov 28, 2026 · 1:48 AM",
        body: "Thanks for checking. I have passed this to our engineering team to look at delivery for that address. In the meantime, sending a new invitation from your Team page will give Funmi a fresh 7-day link. I will update this ticket as soon as I hear back.",
      },
    ],
    relatedArticles: [
      {
        guideId: "guide-team-management",
        title: "Managing team invitations & expiry links",
        tag: "Account",
        tagTone: "info",
        readTime: "5 min read",
      },
      {
        guideId: "guide-team-management",
        title: "Resending or revoking pending invites",
        tag: "Teams",
        tagTone: "purple",
        readTime: "5 min read",
      },
    ],
  },
  {
    id: "#TKT-2026-00327",
    subject: "Dispute DT-MG8A1C-R2P: is the Overcharge report escrow held?",
    category: "Dispute",
    updated: "Nov 28, 7:48 PM",
    created: "Nov 27, 2026",
    status: "In Progress",
    priority: "High",
    attachments: [],
    messages: [
      {
        id: "tm-327-1",
        sender: "Ebi Okafor (You)",
        initials: "EO",
        isSupport: false,
        badgeLabel: "Original report",
        timestamp: "Nov 27, 2026 · 4:10 PM",
        body: "Can you confirm that milestone funds on dispute DT-MG8A1C-R2P are protected while the overcharge report is under review?",
      },
      {
        id: "tm-327-2",
        sender: "Support Team",
        initials: "ST",
        isSupport: true,
        badgeLabel: "WKforce Support",
        timestamp: "Nov 28, 2026 · 7:48 PM",
        body: "Yes — action safeguards are active on DT-MG8A1C-R2P and escrow release controls remain locked until a recorded resolution is reached.",
      },
    ],
    relatedArticles: [
      {
        guideId: "guide-escrow-payments",
        title: "How escrow holds work during disputes",
        tag: "Billing",
        tagTone: "ok",
        readTime: "5 min read",
      },
    ],
  },
  {
    id: "#TKT-2026-00306",
    subject: 'Fund button keeps spinning on "Alerts and rollout"',
    category: "Technical Issues",
    updated: "Nov 28, 6:48 PM",
    created: "Nov 28, 2026",
    status: "Open",
    priority: "High",
    attachments: [],
    messages: [
      {
        id: "tm-306-1",
        sender: "Ebi Okafor (You)",
        initials: "EO",
        isSupport: false,
        badgeLabel: "Original report",
        timestamp: "Nov 28, 2026 · 6:48 PM",
        body: 'When attempting to fund Milestone 3 ("Alerts and rollout"), the button remains in a loading state without redirecting.',
      },
    ],
    relatedArticles: [
      {
        guideId: "guide-escrow-payments",
        title: "How escrow deposits, releases, and protection work",
        tag: "Billing",
        tagTone: "ok",
        readTime: "5 min read",
      },
    ],
  },
  {
    id: "#TKT-2026-00298",
    subject: "Card debited for a failed $2,500 Flutterwave top-up",
    category: "Billing & Payments",
    updated: "Nov 28, 6:48 PM",
    created: "Nov 28, 2026",
    status: "In Progress",
    priority: "Urgent",
    attachments: [],
    messages: [
      {
        id: "tm-298-1",
        sender: "Ebi Okafor (You)",
        initials: "EO",
        isSupport: false,
        badgeLabel: "Original report",
        timestamp: "Nov 28, 2026 · 5:22 PM",
        body: "Our corporate card was debited $2,500 on a Flutterwave wallet top-up that returned a gateway timeout. Please confirm reconciliation.",
      },
      {
        id: "tm-298-2",
        sender: "Support Team",
        initials: "ST",
        isSupport: true,
        badgeLabel: "WKforce Support",
        timestamp: "Nov 28, 2026 · 6:48 PM",
        body: "Our payments team has flagged this urgent transaction with Flutterwave settlement ops and will confirm credit or automatic reversal within 4 hours.",
      },
    ],
    relatedArticles: [
      {
        guideId: "guide-escrow-payments",
        title: "Understanding payment processing timelines",
        tag: "Billing",
        tagTone: "ok",
        readTime: "5 min read",
      },
    ],
  },
  {
    id: "#TKT-2026-00251",
    subject: "Where did the $150 escrow refund go?",
    category: "Enquiry",
    updated: "Nov 13, 3:48 PM",
    created: "Nov 11, 2026",
    resolvedAt: "Nov 13, 3:48 PM",
    status: "Resolved",
    priority: "Low",
    attachments: [],
    messages: [
      {
        id: "tm-251-1",
        sender: "Ebi Okafor (You)",
        initials: "EO",
        isSupport: false,
        badgeLabel: "Original report",
        timestamp: "Nov 11, 2026 · 2:10 PM",
        body: 'My wallet shows an "Escrow refund" of $150.00. Is that money back in my wallet already, or do I need to claim it somewhere?',
      },
      {
        id: "tm-251-2",
        sender: "Support Team",
        initials: "ST",
        isSupport: true,
        badgeLabel: "WKforce Support",
        timestamp: "Nov 11, 2026 · 5:48 PM",
        body: 'That $150.00 has already been credited back to your WKforce wallet as an escrow refund. It is part of your available balance, so you can use it to fund your next milestone straight away. You will find it in your wallet transactions as "Escrow refund".',
      },
      {
        id: "tm-251-3",
        sender: "Ebi Okafor (You)",
        initials: "EO",
        isSupport: false,
        timestamp: "Nov 13, 2026 · 3:40 PM",
        body: "Got it, I can see it in the balance now. Thanks!",
      },
    ],
    relatedArticles: [
      {
        guideId: "guide-escrow-payments",
        title: "How escrow payments & refunds work",
        tag: "Billing",
        tagTone: "ok",
        readTime: "5 min read",
      },
      {
        guideId: "guide-escrow-payments",
        title: "Using wallet balance to fund milestones",
        tag: "Billing",
        tagTone: "ok",
        readTime: "5 min read",
      },
    ],
  },
  {
    id: "#TKT-2026-00243",
    subject: "Dispute DT-MF2Q7K-H4T on Holiday promo video edit: is the escrow held?",
    category: "Dispute",
    updated: "Nov 14, 6:48 PM",
    created: "Nov 5, 2026",
    resolvedAt: "Nov 13, 9:48 PM",
    closedAt: "Nov 14, 6:48 PM",
    status: "Closed",
    priority: "High",
    attachments: [
      { name: "final-cut-music-notes.pdf", meta: "PDF · Attached Nov 5", kind: "pdf" },
      { name: "original-track-list.pdf", meta: "PDF · Attached Nov 6", kind: "pdf" },
    ],
    messages: [
      {
        id: "tm-243-1",
        sender: "Ebi Okafor (You)",
        initials: "EO",
        isSupport: false,
        badgeLabel: "Original report",
        timestamp: "Nov 5, 2026 · 4:20 PM",
        body: 'I opened dispute DT-MF2Q7K-H4T on Holiday promo video edit because the final cut uses a music track we had not cleared. The $400 for "Final cut with captions" is still in escrow. Is that money held while the dispute is open, and do I need to send anything else? Our music notes are attached.',
        attachment: {
          name: "final-cut-music-notes.pdf",
          meta: "PDF document · 412 KB",
          kind: "pdf",
        },
      },
      {
        id: "tm-243-2",
        sender: "Support Team",
        initials: "ST",
        isSupport: true,
        badgeLabel: "WKforce Support",
        timestamp: "Nov 5, 2026 · 9:48 PM",
        body: 'Yes. While the dispute is open, the $400.00 for "Final cut with captions" stays in escrow and is not released to either side. The resolution team reviews the evidence on the dispute itself, so please add your music notes to DT-MF2Q7K-H4T as well, not only to this ticket.',
      },
      {
        id: "tm-243-3",
        sender: "Ebi Okafor (You)",
        initials: "EO",
        isSupport: false,
        timestamp: "Nov 6, 2026 · 10:15 AM",
        body: "Done, the notes and the original track list are now on the dispute.",
        attachment: {
          name: "original-track-list.pdf",
          meta: "PDF document · 238 KB",
          kind: "pdf",
        },
      },
      {
        id: "tm-243-4",
        sender: "Support Team",
        initials: "ST",
        isSupport: true,
        badgeLabel: "WKforce Support",
        timestamp: "Nov 13, 2026 · 9:48 PM",
        body: "The dispute has been resolved and the contract is now marked complete. You can see the outcome on the dispute page for DT-MF2Q7K-H4T. I am marking this ticket resolved; reply here if anything about the escrow looks wrong.",
      },
    ],
    relatedArticles: [
      {
        guideId: "guide-work-delivery",
        title: "Submitting evidence to an open dispute",
        tag: "Disputes",
        tagTone: "danger",
        readTime: "5 min read",
      },
      {
        guideId: "guide-escrow-payments",
        title: "How escrow holds work during disputes",
        tag: "Billing",
        tagTone: "ok",
        readTime: "5 min read",
      },
    ],
  },
];
