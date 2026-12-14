import type { WkStatusTone } from "./wkTokens";

export type TeamStatus = "active" | "draft" | "archived";
export type TeamRole = "leader" | "member";

export interface TeamMemberRecord {
  id: string;
  initials: string;
  name: string;
  roleLabel: "Team leader" | "Team member";
  isSelf?: boolean;
  canEditProfile?: boolean;
  canManagePeople?: boolean;
}

export interface TeamAllocationRecord {
  id: string;
  amount: string;
  event: string;
  date: string;
  statusLabel: string;
  statusTone: WkStatusTone;
  statusDot?: boolean;
}

export interface TeamRecord {
  id: string;
  initials: string;
  name: string;
  discipline: string;
  summary: string;
  status: TeamStatus;
  myRole: TeamRole;
  pendingCount: number;
  members: TeamMemberRecord[];
  pendingEmails: string[];
  financeVerified: boolean;
  financeCompliance?: string;
  financeRevision?: number;
  financeSummaryLine?: string;
  allocations: TeamAllocationRecord[];
  hasSubmitter?: boolean;
}

export const INITIAL_TEAMS: TeamRecord[] = [
  {
    id: "team-lagos-frontend",
    initials: "LF",
    name: "Lagos Frontend Guild",
    discipline: "Frontend engineering",
    summary:
      "React and TypeScript builds for fintech and logistics products, with design-system work and automated accessibility checks on every release.",
    status: "active",
    myRole: "leader",
    pendingCount: 0,
    members: [
      { id: "m-tara", initials: "T", name: "Tara (you)", roleLabel: "Team leader", isSelf: true },
      {
        id: "m-lerato",
        initials: "L",
        name: "Lerato",
        roleLabel: "Team member",
        canEditProfile: true,
        canManagePeople: false,
      },
    ],
    pendingEmails: [],
    financeVerified: true,
    financeCompliance: "Clear",
    financeRevision: 1,
    financeSummaryLine: "2 settled · 1 earned",
    allocations: [
      {
        id: "al-lf-1",
        amount: "$1,450.00",
        event: "Settled to the Team payout account",
        date: "11/18/2026",
        statusLabel: "Settled to team principal",
        statusTone: "ok",
        statusDot: true,
      },
      {
        id: "al-lf-2",
        amount: "$820.00",
        event: "Recorded in the Team allocation",
        date: "11/25/2026",
        statusLabel: "Earned",
        statusTone: "info",
      },
    ],
    hasSubmitter: true,
  },
  {
    id: "team-northlight",
    initials: "NP",
    name: "Northlight Product Studio",
    discipline: "Product design and frontend engineering",
    summary:
      "End-to-end product design systems and production frontend engineering for fast-moving SaaS and consumer teams.",
    status: "active",
    myRole: "leader",
    pendingCount: 4,
    members: [
      { id: "m-np-tara", initials: "T", name: "Tara (you)", roleLabel: "Team leader", isSelf: true },
      {
        id: "m-np-kemi",
        initials: "K",
        name: "Kemi O.",
        roleLabel: "Team member",
        canEditProfile: true,
        canManagePeople: true,
      },
    ],
    pendingEmails: [
      "david.okonkwo@example.com",
      "samuel.owusu@example.com",
      "zainab.lawal@example.com",
      "efua.quaye@example.com",
    ],
    financeVerified: true,
    financeCompliance: "Clear",
    financeRevision: 2,
    financeSummaryLine: "3 settled · 1 earned · 1 acknowledged · 1 held · 2 adjustments",
    allocations: [
      {
        id: "al-np-1",
        amount: "$720.00",
        event: "Recorded in the Team allocation",
        date: "11/27/2026",
        statusLabel: "Acknowledged",
        statusTone: "info",
      },
      {
        id: "al-np-2",
        amount: "$540.00",
        event: "Recorded in the Team allocation",
        date: "11/25/2026",
        statusLabel: "Held",
        statusTone: "warn",
        statusDot: true,
      },
      {
        id: "al-np-3",
        amount: "$960.00",
        event: "Recorded in the Team allocation",
        date: "11/22/2026",
        statusLabel: "Earned",
        statusTone: "info",
      },
      {
        id: "al-np-4",
        amount: "$1,800.00",
        event: "Settled to the Team payout account",
        date: "11/7/2026",
        statusLabel: "Settled to team principal",
        statusTone: "ok",
        statusDot: true,
      },
      {
        id: "al-np-5",
        amount: "$120.00",
        event: "Recorded in the Team allocation",
        date: "10/26/2026",
        statusLabel: "Liability",
        statusTone: "danger",
      },
      {
        id: "al-np-6",
        amount: "$240.00",
        event: "Recorded in the Team allocation",
        date: "10/24/2026",
        statusLabel: "Reversed",
        statusTone: "danger",
      },
      {
        id: "al-np-7",
        amount: "$2,100.00",
        event: "Settled to the Team payout account",
        date: "10/11/2026",
        statusLabel: "Settled to team principal",
        statusTone: "ok",
        statusDot: true,
      },
      {
        id: "al-np-8",
        amount: "$1,500.00",
        event: "Settled to the Team payout account",
        date: "9/13/2026",
        statusLabel: "Settled to team principal",
        statusTone: "ok",
        statusDot: true,
      },
    ],
    hasSubmitter: true,
  },
  {
    id: "team-preview-test",
    initials: "PT",
    name: "Preview Test Team",
    discipline: "QA",
    summary:
      "Automated end-to-end QA, regression testing, and release verification workflows for web and mobile teams.",
    status: "draft",
    myRole: "leader",
    pendingCount: 0,
    members: [
      { id: "m-pt-tara", initials: "T", name: "Tara (you)", roleLabel: "Team leader", isSelf: true },
    ],
    pendingEmails: [],
    financeVerified: false,
    allocations: [],
    hasSubmitter: false,
  },
  {
    id: "team-a11y-lab",
    initials: "AL",
    name: "Accessibility Lab",
    discipline: "Accessibility audits",
    summary:
      "WCAG 2.2 AA audits, keyboard navigation remediation, and screen-reader usability testing for SaaS products.",
    status: "draft",
    myRole: "leader",
    pendingCount: 1,
    members: [
      { id: "m-al-tara", initials: "T", name: "Tara (you)", roleLabel: "Team leader", isSelf: true },
    ],
    pendingEmails: ["a11y.reviewer@example.com"],
    financeVerified: false,
    allocations: [],
    hasSubmitter: false,
  },
  {
    id: "team-harbour",
    initials: "HA",
    name: "Harbour Analytics",
    discipline: "Business intelligence",
    summary:
      "Archived reporting and BI analytics collective preserved for historical delivery and reputation records.",
    status: "archived",
    myRole: "leader",
    pendingCount: 0,
    members: [
      { id: "m-ha-tara", initials: "T", name: "Tara (you)", roleLabel: "Team leader", isSelf: true },
      { id: "m-ha-chidi", initials: "C", name: "Chidi E.", roleLabel: "Team member" },
    ],
    pendingEmails: [],
    financeVerified: false,
    allocations: [],
    hasSubmitter: false,
  },
  // Teams you contribute to (Member role)
  {
    id: "team-lagos-pixel",
    initials: "LP",
    name: "Lagos Pixel Collective",
    discipline: "Brand and web design",
    summary: "Brand identities and marketing sites for Lagos start-ups.",
    status: "active",
    myRole: "member",
    pendingCount: 0,
    members: [
      { id: "m-lp-amaka", initials: "A", name: "Amaka", roleLabel: "Team leader" },
      {
        id: "m-lp-tara",
        initials: "T",
        name: "Tara (you)",
        roleLabel: "Team member",
        isSelf: true,
        canEditProfile: false,
        canManagePeople: false,
      },
    ],
    pendingEmails: [],
    financeVerified: false,
    allocations: [],
    hasSubmitter: false,
  },
  {
    id: "team-accra-data",
    initials: "AD",
    name: "Accra Data Collective",
    discipline: "Data engineering and analytics",
    summary:
      "Data pipelines, fraud signals dashboards, and analytics engineering for fintech and logistics operators.",
    status: "active",
    myRole: "member",
    pendingCount: 1,
    members: [
      { id: "m-ad-kwame", initials: "K", name: "Kwame B.", roleLabel: "Team leader" },
      {
        id: "m-ad-tara",
        initials: "T",
        name: "Tara (you)",
        roleLabel: "Team member",
        isSelf: true,
        canEditProfile: false,
        canManagePeople: false,
      },
      { id: "m-ad-zainab", initials: "Z", name: "Zainab L.", roleLabel: "Team member" },
      { id: "m-ad-sam", initials: "S", name: "Samuel O.", roleLabel: "Team member" },
    ],
    pendingEmails: ["data.analyst@example.com"],
    financeVerified: false,
    financeSummaryLine: "1 settled · 1 acknowledged · 1 held · 1 reversed",
    allocations: [
      {
        id: "al-ad-1",
        amount: "$300.00",
        event: "Recorded in the Team allocation",
        date: "11/27/2026",
        statusLabel: "Acknowledged",
        statusTone: "info",
      },
      {
        id: "al-ad-2",
        amount: "$450.00",
        event: "Recorded in the Team allocation",
        date: "11/24/2026",
        statusLabel: "Held",
        statusTone: "warn",
        statusDot: true,
      },
      {
        id: "al-ad-3",
        amount: "$1,200.00",
        event: "Settled to the Team payout account",
        date: "11/16/2026",
        statusLabel: "Settled to team principal",
        statusTone: "ok",
        statusDot: true,
      },
      {
        id: "al-ad-4",
        amount: "$150.00",
        event: "Recorded in the Team allocation",
        date: "10/29/2026",
        statusLabel: "Reversed",
        statusTone: "danger",
      },
    ],
    hasSubmitter: true,
  },
];
