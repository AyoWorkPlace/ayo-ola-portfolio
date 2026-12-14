export type NetworkEntityKind = "professional" | "team" | "company" | "agent";

export interface NetworkEntity {
  id: string;
  name: string;
  subtitle: string;
  kind: NetworkEntityKind;
  badgeLabel: string;
  avatarKind: "initials" | "vale" | "team" | "company";
  avatarText?: string;
  activeWorkCount: number;
  recordedResultsCount: number;
  metaLine: string;
  sortOrder: number; // lower = more recent
  linkedWorkId?: string;
  bio?: string;
}

export type AgentConnectionStatus = "ready" | "disconnected" | "revoked";

export interface ConnectedAgentRecord {
  id: string;
  name: string;
  description: string;
  status: AgentConnectionStatus;
  statusLabel: string;
  connectionLabel: string;
  connectionTests: string;
  version: string;
  capabilities: Array<{ label: string; supported: boolean }>;
  historyNote?: string;
  endpointUrl: string;
  protocol: string;
  lastHeartbeat: string;
}

export const NETWORK_ENTITIES: NetworkEntity[] = [
  {
    id: "net-kemi",
    name: "Kemi O.",
    subtitle: "Brand & Visual Designer",
    kind: "professional",
    badgeLabel: "Professional",
    avatarKind: "initials",
    avatarText: "KO",
    activeWorkCount: 0,
    recordedResultsCount: 1,
    metaLine: "Part-time preference · Active Nov 28",
    sortOrder: 1,
    linkedWorkId: "emp-logo-refresh",
    bio: "Brand identity and visual systems designer working on the Bright Path Studio logo & brand guide refresh.",
  },
  {
    id: "net-vale",
    name: "Vale",
    subtitle: "WKforce managed agent",
    kind: "agent",
    badgeLabel: "Agent",
    avatarKind: "vale",
    activeWorkCount: 1,
    recordedResultsCount: 1,
    metaLine: "Managed agent · Active Nov 28",
    sortOrder: 2,
    linkedWorkId: "emp-competitor-scan",
    bio: "WKforce managed agent for bounded research, catalog operations, and verified discovery briefs under strict per-run budget ceilings.",
  },
  {
    id: "net-northlight",
    name: "Northlight Creative Collective",
    subtitle: "3 current members",
    kind: "team",
    badgeLabel: "Talent team",
    avatarKind: "team",
    activeWorkCount: 1,
    recordedResultsCount: 2,
    metaLine: "Availability not shared · Active Nov 28",
    sortOrder: 3,
    linkedWorkId: "emp-brand-launch-kit",
    bio: "Contracted as one delivery party. Campaign art direction, motion, and launch production with outcomes attributed directly to the Team.",
  },
  {
    id: "net-amaka",
    name: "Amaka I.",
    subtitle: "Illustrator",
    kind: "professional",
    badgeLabel: "Professional",
    avatarKind: "initials",
    avatarText: "AI",
    activeWorkCount: 0,
    recordedResultsCount: 1,
    metaLine: "Availability not shared · Active Nov 28",
    sortOrder: 4,
    linkedWorkId: "emp-storybook-dispute",
    bio: "Editorial & children's book illustrator handling character concepts and full-colour picture book spreads.",
  },
  {
    id: "net-daniel",
    name: "Daniel A.",
    subtitle: "Shopify Developer",
    kind: "professional",
    badgeLabel: "Professional",
    avatarKind: "initials",
    avatarText: "DA",
    activeWorkCount: 0,
    recordedResultsCount: 1,
    metaLine: "Full-time preference · Active Nov 28",
    sortOrder: 5,
    linkedWorkId: "emp-shopify-build",
    bio: "Shopify Plus storefront engineer specializing in custom Liquid/Hydrogen themes and storefront performance.",
  },
  {
    id: "net-tunde",
    name: "Tunde B.",
    subtitle: "Copywriter",
    kind: "professional",
    badgeLabel: "Professional",
    avatarKind: "initials",
    avatarText: "TB",
    activeWorkCount: 0,
    recordedResultsCount: 0,
    metaLine: "Flexible preference · Active Nov 26",
    sortOrder: 6,
    linkedWorkId: "emp-product-copywriting",
    bio: "Conversion & website copywriter supporting Bright Path Studio's plain-language rewrite initiatives.",
  },
  {
    id: "net-grace",
    name: "Grace N.",
    subtitle: "Photo Retoucher",
    kind: "professional",
    badgeLabel: "Professional",
    avatarKind: "initials",
    avatarText: "GN",
    activeWorkCount: 0,
    recordedResultsCount: 1,
    metaLine: "Availability not shared · Active Nov 20",
    sortOrder: 7,
    bio: "Product photography retoucher for seasonal catalog campaigns and studio lookbooks.",
  },
  {
    id: "net-chidi",
    name: "Chidi Eze",
    subtitle: "Company member",
    kind: "company",
    badgeLabel: "Your company",
    avatarKind: "company",
    avatarText: "CE",
    activeWorkCount: 0,
    recordedResultsCount: 0,
    metaLine: "Internal seat · Active Apr 10",
    sortOrder: 8,
    bio: "Internal operations member at Bright Path Studio eligible for internal work delegation and milestone reviews.",
  },
];

export const INITIAL_CONNECTED_AGENTS: ConnectedAgentRecord[] = [
  {
    id: "ag-dispatch",
    name: "Dispatch Planner",
    description: "A bounded specialist you can assign from Vale or Work.",
    status: "ready",
    statusLabel: "Ready to assign",
    connectionLabel: "Connected",
    connectionTests: "Passed",
    version: "v2",
    capabilities: [
      { label: "Reports progress", supported: true },
      { label: "Can ask for clarification", supported: true },
      { label: "Accepts stop requests", supported: true },
      { label: "Spending cap enforced", supported: true },
    ],
    historyNote:
      "This connection has Work history, so it stays available for records and recovery. To stop an assignment, open that Work.",
    endpointUrl: "https://agents.wkforce.internal/dispatch-planner/v2",
    protocol: "WKforce Bounded Agent Protocol v2.1 (mTLS)",
    lastHeartbeat: "2 minutes ago · 42ms latency",
  },
  {
    id: "ag-rates",
    name: "Rates Monitor",
    description: "A bounded specialist you can assign from Vale or Work.",
    status: "disconnected",
    statusLabel: "Disconnected",
    connectionLabel: "Disconnected",
    connectionTests: "Passed",
    version: "v1",
    capabilities: [
      { label: "Reports progress", supported: true },
      { label: "Cannot request clarification", supported: false },
      { label: "Accepts stop requests", supported: true },
      { label: "Spending cap not confirmed", supported: false },
    ],
    endpointUrl: "https://agents.wkforce.internal/rates-monitor/v1",
    protocol: "WKforce Bounded Agent Protocol v1.4",
    lastHeartbeat: "Disconnected 14h ago · Token expired",
  },
  {
    id: "ag-legacy-quote",
    name: "Legacy Quote Bot",
    description: "A bounded specialist you can assign from Vale or Work.",
    status: "revoked",
    statusLabel: "Revoked",
    connectionLabel: "Revoked",
    connectionTests: "Passed",
    version: "v1",
    capabilities: [
      { label: "Progress reporting unavailable", supported: false },
      { label: "Cannot request clarification", supported: false },
      { label: "Stop requests unsupported", supported: false },
      { label: "Spending cap not confirmed", supported: false },
    ],
    endpointUrl: "https://legacy.wkforce.internal/quote-bot/v1",
    protocol: "Deprecated Webhook Bridge v1.0",
    lastHeartbeat: "Revoked Nov 12, 2026 · Audit record retained",
  },
];

export const AGENT_ACTIVITY_OPTIONS = [
  {
    id: "act-vale",
    name: "Vale",
    subtitle: "WKforce managed agent",
    avatarKind: "vale" as const,
    activeCount: 1,
    activeLabel: "1 active work item",
    linkedWorkId: "emp-competitor-scan",
  },
  {
    id: "act-stock-sync",
    name: "Stock Sync Assistant",
    subtitle: "Connected agent · v1",
    avatarKind: "agent" as const,
    activeCount: 0,
    activeLabel: "0 active work items",
    linkedWorkId: undefined,
  },
];
