"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ValeGlyph, WkIcon } from "./WkIcon";
import { WkPageLayout } from "./WkPageLayout";
import { getStatusPillStyle, type WkThemeTokens } from "./wkTokens";
import { useEscapeKey } from "./useEscapeKey";
import {
  AGENT_ACTIVITY_OPTIONS,
  INITIAL_CONNECTED_AGENTS,
  NETWORK_ENTITIES,
  type ConnectedAgentRecord,
  type NetworkEntity,
} from "./workforceData";

type WorkforceTab = "overview" | "people-teams" | "company" | "agents";
type AgentsSubTab = "your-agents" | "activity" | "build";

interface WorkforceViewProps {
  t: WkThemeTokens;
  onOpenWorkItem: (workId: string) => void;
  onOpenAllWork: () => void;
  onActionNotice: (msg: string) => void;
  forceMobile?: boolean;
  interactive?: boolean;
}

export function WorkforceView({
  t,
  onOpenWorkItem,
  onOpenAllWork,
  onActionNotice,
  forceMobile = false,
  interactive = true,
}: WorkforceViewProps) {
  const [activeTab, setActiveTab] = useState<WorkforceTab>("overview");
  const [agentsSubTab, setAgentsSubTab] = useState<AgentsSubTab>("your-agents");
  const [query, setQuery] = useState("");
  const [showFilter, setShowFilter] = useState<"Everyone" | "Professionals" | "Teams" | "Agents">("Everyone");
  const [sortMode, setSortMode] = useState<"Recent activity" | "Name A–Z" | "Most results">("Recent activity");

  // Interactive connected agent states (Screen 36)
  const [agents, setAgents] = useState<ConnectedAgentRecord[]>(INITIAL_CONNECTED_AGENTS);
  const [expandedTechIds, setExpandedTechIds] = useState<Record<string, boolean>>({});
  const [readinessConnected, setReadinessConnected] = useState(false);

  // Interactive Company delegation state (Screen 35)
  const [chidiAssignments, setChidiAssignments] = useState(0);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [assignTaskTitle, setAssignTaskTitle] = useState("Review Q4 packaging vendor quotes");

  // Member Quick Profile Drawer (clicking "View >")
  const [selectedEntity, setSelectedEntity] = useState<NetworkEntity | null>(null);

  // Connect Agent Modal
  const [connectModalOpen, setConnectModalOpen] = useState(false);

  useEscapeKey(
    Boolean(selectedEntity || connectModalOpen || assignModalOpen),
    () => {
      setSelectedEntity(null);
      setConnectModalOpen(false);
      setAssignModalOpen(false);
    }
  );

  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [activeTab, agentsSubTab]);

  const professionals = useMemo(
    () => NETWORK_ENTITIES.filter((e) => e.kind === "professional"),
    []
  );
  const teams = useMemo(
    () => NETWORK_ENTITIES.filter((e) => e.kind === "team"),
    []
  );
  const companyMembers = useMemo(
    () => NETWORK_ENTITIES.filter((e) => e.kind === "company"),
    []
  );

  const filterAndSort = (list: NetworkEntity[]) => {
    const q = query.trim().toLowerCase();
    const filtered = list.filter((item) => {
      if (showFilter === "Professionals" && item.kind !== "professional") return false;
      if (showFilter === "Teams" && item.kind !== "team") return false;
      if (showFilter === "Agents" && item.kind !== "agent") return false;
      if (q) {
        const hay = `${item.name} ${item.subtitle} ${item.badgeLabel} ${item.metaLine}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return [...filtered].sort((a, b) => {
      if (sortMode === "Name A–Z") return a.name.localeCompare(b.name);
      if (sortMode === "Most results")
        return b.recordedResultsCount - a.recordedResultsCount;
      return a.sortOrder - b.sortOrder;
    });
  };

  const recentNetwork = useMemo(
    () =>
      filterAndSort(
        NETWORK_ENTITIES.filter((e) => e.kind !== "company")
      ).slice(0, 6),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, showFilter, sortMode]
  );

  const filteredProfessionals = useMemo(
    () => filterAndSort(professionals),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [professionals, query, sortMode]
  );

  const filteredTeams = useMemo(
    () => filterAndSort(teams),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [teams, query, sortMode]
  );

  const toggleTechDetails = (id: string) => {
    setExpandedTechIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReconnectAgent = (id: string) => {
    setAgents((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: "ready",
              statusLabel: "Ready to assign",
              connectionLabel: "Connected",
              lastHeartbeat: "Just reconnected · 38ms latency",
            }
          : a
      )
    );
    onActionNotice("Agent connection restored and verified");
  };

  const handleRevokeAgent = (id: string) => {
    setAgents((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: "revoked",
              statusLabel: "Revoked",
              connectionLabel: "Revoked",
              lastHeartbeat: "Revoked just now · Audit record retained",
            }
          : a
      )
    );
    onActionNotice("Agent access permanently revoked — history retained");
  };

  const handleConnectReadinessSpecialist = () => {
    if (readinessConnected) return;
    setReadinessConnected(true);
    setAgents((prev) => [
      {
        id: "ag-readiness",
        name: "WKforce readiness specialist",
        description:
          "A private, bounded specialist for checking one work package against its acceptance criteria.",
        status: "ready",
        statusLabel: "Ready to assign",
        connectionLabel: "Connected",
        connectionTests: "Passed",
        version: "v1",
        capabilities: [
          { label: "Reports progress", supported: true },
          { label: "Can ask for clarification", supported: true },
          { label: "Accepts stop requests", supported: true },
          { label: "Spending cap enforced", supported: true },
        ],
        endpointUrl: "https://agents.wkforce.internal/readiness-specialist/v1",
        protocol: "WKforce Bounded Agent Protocol v2.1 (mTLS)",
        lastHeartbeat: "Connected just now · 24ms latency",
      },
      ...prev,
    ]);
    setConnectModalOpen(false);
    onActionNotice("WKforce readiness specialist connected and ready to assign");
  };

  const renderEntityAvatar = (entity: NetworkEntity) => {
    if (entity.avatarKind === "vale") {
      return (
        <span
          className="w-9 h-9 rounded-[4px] border flex items-center justify-center shrink-0"
          style={{
            backgroundColor: t.wash,
            borderColor: t.washBorder,
            color: t.primary,
          }}
        >
          <ValeGlyph size={15} color={t.primary} />
        </span>
      );
    }
    if (entity.avatarKind === "team") {
      return (
        <span
          className="w-9 h-9 rounded-[4px] border flex items-center justify-center shrink-0"
          style={{
            backgroundColor: t.wash,
            borderColor: t.washBorder,
            color: t.primary,
          }}
        >
          <WkIcon name="people" size={16} />
        </span>
      );
    }
    if (entity.avatarKind === "company") {
      return (
        <span
          className="w-9 h-9 rounded-[4px] border flex items-center justify-center shrink-0"
          style={{
            backgroundColor: t.infoBg,
            borderColor: t.border,
            color: t.infoInk,
          }}
        >
          <WkIcon name="building" size={15} />
        </span>
      );
    }
    return (
      <span
        className="w-9 h-9 rounded-[4px] border flex items-center justify-center text-[12px] font-semibold shrink-0"
        style={{
          backgroundColor: t.ground,
          borderColor: t.border,
          color: t.ink2,
        }}
      >
        {entity.avatarText}
      </span>
    );
  };

  const renderNetworkCard = (entity: NetworkEntity) => {
    const isAgent = entity.kind === "agent";
    const isCompany = entity.kind === "company";
    const activeCount =
      entity.id === "net-chidi" ? chidiAssignments : entity.activeWorkCount;

    return (
      <div
        key={entity.id}
        className="rounded-[8px] border p-4 flex flex-col justify-between gap-3.5 transition-colors"
        style={{ backgroundColor: t.surface, borderColor: t.border }}
      >
        {/* Top Row: Avatar + Name + Role Pill */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {renderEntityAvatar(entity)}
            <div className="min-w-0">
              <div
                className="text-[14.5px] font-semibold truncate"
                style={{ color: t.ink1 }}
              >
                {entity.name}
              </div>
              <div className="text-[12.5px] truncate" style={{ color: t.ink3 }}>
                {entity.subtitle}
              </div>
            </div>
          </div>
          <span
            className="px-2 py-0.5 rounded-[4px] border text-[11px] font-medium shrink-0"
            style={
              isAgent
                ? {
                    backgroundColor: t.wash,
                    borderColor: t.washBorder,
                    color: t.primary,
                  }
                : isCompany
                ? {
                    backgroundColor: t.infoBg,
                    borderColor: "transparent",
                    color: t.infoInk,
                  }
                : {
                    backgroundColor: t.ground,
                    borderColor: t.border,
                    color: t.ink2,
                  }
            }
          >
            {entity.badgeLabel}
          </span>
        </div>

        {/* Bottom Row: Status Badges + Meta + View > */}
        <div
          className="pt-3 border-t flex items-end justify-between gap-3"
          style={{ borderColor: t.border }}
        >
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              {(activeCount > 0 || isCompany) && (
                <span
                  className="px-2 py-0.5 rounded-[4px] text-[11px] font-medium"
                  style={
                    activeCount > 0
                      ? getStatusPillStyle("info", t)
                      : getStatusPillStyle("neutral", t)
                  }
                >
                  {activeCount} active work
                </span>
              )}
              <span
                className="px-2 py-0.5 rounded-[4px] text-[11px] font-medium"
                style={
                  entity.recordedResultsCount > 0
                    ? getStatusPillStyle("ok", t)
                    : getStatusPillStyle("neutral", t)
                }
              >
                {entity.recordedResultsCount}{" "}
                {entity.recordedResultsCount === 1
                  ? "recorded result"
                  : "recorded results"}
              </span>
            </div>
            <div className="text-[11.5px] truncate" style={{ color: t.ink3 }}>
              {entity.metaLine}
            </div>
          </div>

          <button
            type="button"
            disabled={!interactive}
            onClick={() => setSelectedEntity(entity)}
            className="text-[12.5px] font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer hover:underline"
            style={{ color: t.ink2 }}
          >
            <span>View</span>
            <WkIcon name="chevron-right" size={11} />
          </button>
        </div>
      </div>
    );
  };

  const renderSearchControls = () => (
    <div
      className={`flex items-center gap-2.5 flex-wrap ${
        forceMobile ? "w-full" : ""
      }`}
    >
      <div
        className={`flex items-center gap-2 h-[34px] px-3 rounded-[4px] border ${
          forceMobile ? "w-full" : "w-[220px]"
        }`}
        style={{ backgroundColor: t.surface, borderColor: t.border }}
      >
        <WkIcon name="search" size={13} style={{ color: t.ink3 }} />
        <input
          type="text"
          disabled={!interactive}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search people, teams, agents"
          className="w-full bg-transparent outline-none text-[12.5px]"
          style={{ color: t.ink1 }}
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div
          className="h-[34px] px-2.5 rounded-[4px] border inline-flex items-center gap-1.5 text-[12.5px]"
          style={{ backgroundColor: t.surface, borderColor: t.border }}
        >
          <span style={{ color: t.ink3 }}>Show:</span>
          <select
            disabled={!interactive}
            value={showFilter}
            onChange={(e) =>
              setShowFilter(
                e.target.value as "Everyone" | "Professionals" | "Teams" | "Agents"
              )
            }
            className="bg-transparent outline-none font-medium cursor-pointer"
            style={{ color: t.ink1 }}
          >
            <option value="Everyone" style={{ backgroundColor: t.surface, color: t.ink1 }}>Everyone</option>
            <option value="Professionals" style={{ backgroundColor: t.surface, color: t.ink1 }}>Professionals</option>
            <option value="Teams" style={{ backgroundColor: t.surface, color: t.ink1 }}>Teams</option>
            <option value="Agents" style={{ backgroundColor: t.surface, color: t.ink1 }}>Agents</option>
          </select>
        </div>

        <div
          className="h-[34px] px-2.5 rounded-[4px] border inline-flex items-center gap-1.5 text-[12.5px]"
          style={{ backgroundColor: t.surface, borderColor: t.border }}
        >
          <span style={{ color: t.ink3 }}>Sort:</span>
          <select
            disabled={!interactive}
            value={sortMode}
            onChange={(e) =>
              setSortMode(
                e.target.value as "Recent activity" | "Name A–Z" | "Most results"
              )
            }
            className="bg-transparent outline-none font-medium cursor-pointer"
            style={{ color: t.ink1 }}
          >
            <option value="Recent activity" style={{ backgroundColor: t.surface, color: t.ink1 }}>Recent activity</option>
            <option value="Name A–Z" style={{ backgroundColor: t.surface, color: t.ink1 }}>Name A–Z</option>
            <option value="Most results" style={{ backgroundColor: t.surface, color: t.ink1 }}>Most results</option>
          </select>
        </div>
      </div>
    </div>
  );

  const tabs: Array<{ id: WorkforceTab; label: string; count?: number }> = [
    { id: "overview", label: "Overview" },
    { id: "people-teams", label: "People & teams", count: professionals.length + teams.length },
    { id: "company", label: "Your company", count: companyMembers.length },
    { id: "agents", label: "Agents", count: agents.length },
  ];

  return (
    <>
    <WkPageLayout
      t={t}
      interactive={interactive}
      scrollResetKey={`${activeTab}-${agentsSubTab}`}
      header={
        <div
          className={`w-full mx-auto ${
            forceMobile
              ? "px-3.5 pt-3.5 space-y-3"
              : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 pt-4 @[640px]:pt-6 space-y-3.5 @[640px]:space-y-4"
          }`}
        >
          {/* Header Row */}
          <div
            className={`flex ${
              forceMobile
                ? "flex-col gap-3"
                : "items-start justify-between gap-4 flex-wrap"
            }`}
          >
            <div>
              <div
                className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ink3 }}
              >
                EXECUTION NETWORK
              </div>
              <h1
                className="font-bold tracking-[-0.02em] mt-0.5"
                style={{
                  fontSize: forceMobile ? "22px" : "28px",
                  lineHeight: forceMobile ? "28px" : "34px",
                  color: t.ink1,
                }}
              >
                Bright Path Studio
              </h1>
              <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
                People, teams, and agents trusted with your work.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap shrink-0">
              {!forceMobile && (
                <span
                  className="h-[34px] px-3 rounded-[4px] border text-[12px] font-medium inline-flex items-center gap-1.5"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.border,
                    color: t.ink2,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: t.okStripe }}
                  />
                  <span>Auto-refreshing · Nov 29</span>
                </span>
              )}
              <button
                type="button"
                disabled={!interactive}
                onClick={() => onActionNotice("Workforce directory synced with latest activity")}
                className="h-[34px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                <WkIcon name="refresh" size={13} />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                disabled={!interactive}
                onClick={() => onActionNotice("New brief with Vale opens in AI Canvas")}
                className="h-[34px] px-3.5 rounded-[4px] text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                style={{ backgroundColor: t.primary, color: t.primaryText }}
              >
                <WkIcon name="plus" size={14} />
                <span>Start new work</span>
              </button>
            </div>
          </div>

          {/* Workforce Underline Tabs (hidden scrollbar on mobile) */}
          <div
            className="flex items-center gap-6 overflow-x-auto no-scrollbar"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  disabled={!interactive}
                  onClick={() => setActiveTab(tab.id)}
                  className="pb-2.5 text-[13.5px] inline-flex items-center gap-2 whitespace-nowrap relative cursor-pointer shrink-0 transition-colors"
                  style={{
                    color: active ? t.primary : t.ink2,
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  <span>{tab.label}</span>
                  {typeof tab.count === "number" && (
                    <span
                      className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold leading-none tabular-nums"
                      style={
                        active
                          ? {
                              backgroundColor: t.wash,
                              borderColor: t.washBorder,
                              color: t.primary,
                            }
                          : {
                              backgroundColor: t.surface,
                              borderColor: t.border,
                              color: t.ink3,
                            }
                      }
                    >
                      {tab.count}
                    </span>
                  )}
                  {active && (
                    <span
                      className="absolute left-0 right-0 bottom-0 h-[2px]"
                      style={{ backgroundColor: t.primary }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      }
    >
      {/* SCROLLABLE WORKFORCE CONTENT BODY */}
      <div
        ref={scrollBodyRef}
        className={`w-full mx-auto space-y-6 ${
          forceMobile
            ? "px-3.5 py-4"
            : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 py-4 @[640px]:py-6"
        }`}
      >
          {/* ── TAB 1: OVERVIEW (Screen 33) ── */}
          {activeTab === "overview" && (
            <>
              {/* 4 KPI Summary Cards */}
              <div
                className={`grid gap-3.5 ${
                  forceMobile ? "grid-cols-2" : "grid-cols-2 @[880px]:grid-cols-4"
                }`}
              >
                {[
                  {
                    label: "PROFESSIONALS",
                    count: professionals.length,
                    sub: "Direct external talent",
                    icon: "person-gear" as const,
                    iconBg: t.wash,
                    iconColor: t.primary,
                    targetTab: "people-teams" as WorkforceTab,
                  },
                  {
                    label: "TALENT TEAMS",
                    count: teams.length,
                    sub: "Contracted as one delivery party",
                    icon: "people" as const,
                    iconBg: t.wash,
                    iconColor: t.primary,
                    targetTab: "people-teams" as WorkforceTab,
                  },
                  {
                    label: "COMPANY MEMBERS",
                    count: companyMembers.length,
                    sub: "Bright Path Studio",
                    icon: "building" as const,
                    iconBg: t.infoBg,
                    iconColor: t.infoInk,
                    targetTab: "company" as WorkforceTab,
                  },
                  {
                    label: "AGENTS",
                    count: agents.length,
                    sub: "Managed and connected agents",
                    icon: "vale" as const,
                    iconBg: t.wash,
                    iconColor: t.primary,
                    targetTab: "agents" as WorkforceTab,
                  },
                ].map((kpi) => (
                  <button
                    key={kpi.label}
                    type="button"
                    disabled={!interactive}
                    onClick={() => setActiveTab(kpi.targetTab)}
                    className="p-4 rounded-[8px] border text-left space-y-2.5 cursor-pointer transition-colors hover:border-[#9E74D6]"
                    style={{ backgroundColor: t.surface, borderColor: t.border }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                        style={{ color: t.ink3 }}
                      >
                        {kpi.label}
                      </span>
                      <span
                        className="w-7 h-7 rounded-[4px] flex items-center justify-center shrink-0"
                        style={{ backgroundColor: kpi.iconBg, color: kpi.iconColor }}
                      >
                        {kpi.icon === "vale" ? (
                          <ValeGlyph size={13} color={kpi.iconColor} />
                        ) : (
                          <WkIcon name={kpi.icon} size={14} />
                        )}
                      </span>
                    </div>
                    <div
                      className="text-[26px] font-bold leading-none tabular-nums"
                      style={{ color: t.ink1 }}
                    >
                      {kpi.count}
                    </div>
                    <div className="text-[12px]" style={{ color: t.ink3 }}>
                      {kpi.sub}
                    </div>
                  </button>
                ))}
              </div>

              {/* Decisions Waiting For You Strip */}
              <div
                className="rounded-[8px] border flex overflow-hidden"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <span
                  className="w-[3px] shrink-0"
                  style={{ backgroundColor: t.warnStripe }}
                />
                <div className="flex-1">
                  <div
                    className="px-4 py-3 border-b flex items-center gap-2"
                    style={{ borderColor: t.border }}
                  >
                    <WkIcon
                      name="info-circle"
                      size={14}
                      style={{ color: t.warnStripe }}
                    />
                    <span
                      className="text-[13.5px] font-semibold"
                      style={{ color: t.ink1 }}
                    >
                      Decisions waiting for you
                    </span>
                    <span
                      className="px-1.5 py-0.5 rounded-[4px] text-[11px] font-bold leading-none"
                      style={getStatusPillStyle("warn", t)}
                    >
                      1
                    </span>
                  </div>
                  <div
                    className={`px-4 py-3.5 flex ${
                      forceMobile
                        ? "flex-col gap-3"
                        : "items-center justify-between gap-4"
                    }`}
                  >
                    <div>
                      <div
                        className="text-[14px] font-semibold"
                        style={{ color: t.ink1 }}
                      >
                        Review Vale&apos;s work
                      </div>
                      <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                        Competitor price scan
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!interactive}
                      onClick={() => onOpenWorkItem("emp-competitor-scan")}
                      className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer self-start sm:self-auto"
                      style={{
                        backgroundColor: t.wash,
                        borderColor: t.washBorder,
                        color: t.primary,
                      }}
                    >
                      <span>Review work</span>
                      <WkIcon name="arrow-right" size={12} />
                    </button>
                  </div>
                </div>
              </div>

              {/* YOUR NETWORK — Recently active */}
              <div className="space-y-3.5">
                <div
                  className={`flex ${
                    forceMobile
                      ? "flex-col gap-3"
                      : "items-end justify-between gap-4 flex-wrap"
                  }`}
                >
                  <div>
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      YOUR NETWORK
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <h2
                        className="text-[17px] font-bold"
                        style={{ color: t.ink1 }}
                      >
                        Recently active
                      </h2>
                      <span
                        className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold tabular-nums"
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.border,
                          color: t.ink2,
                        }}
                      >
                        {recentNetwork.length}
                      </span>
                    </div>
                  </div>
                  {renderSearchControls()}
                </div>

                {recentNetwork.length === 0 ? (
                  <div
                    className="p-8 rounded-[8px] border text-center text-[13px]"
                    style={{
                      backgroundColor: t.surface,
                      borderColor: t.border,
                      color: t.ink3,
                    }}
                  >
                    No matching people, teams, or agents found.
                  </div>
                ) : (
                  <div
                    className={`grid gap-3.5 ${
                      forceMobile ? "grid-cols-1" : "grid-cols-2"
                    }`}
                  >
                    {recentNetwork.map(renderNetworkCard)}
                  </div>
                )}

                <div
                  className="text-center text-[12px] pt-1"
                  style={{ color: t.ink3 }}
                >
                  Showing the {recentNetwork.length} most recent of 9. The other tabs list everyone.
                </div>
              </div>
            </>
          )}

          {/* ── TAB 2: PEOPLE & TEAMS (Screen 34) ── */}
          {activeTab === "people-teams" && (
            <>
              <section className="space-y-3.5">
                <div
                  className={`flex ${
                    forceMobile
                      ? "flex-col gap-3"
                      : "items-start justify-between gap-4 flex-wrap"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h2
                        className="text-[17px] font-bold"
                        style={{ color: t.ink1 }}
                      >
                        Independent professionals
                      </h2>
                      <span
                        className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold tabular-nums"
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.border,
                          color: t.ink2,
                        }}
                      >
                        {filteredProfessionals.length}
                      </span>
                    </div>
                    <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                      People you have an accepted or completed contract with.
                    </p>
                  </div>
                  {renderSearchControls()}
                </div>

                <div
                  className={`grid gap-3.5 ${
                    forceMobile ? "grid-cols-1" : "grid-cols-2"
                  }`}
                >
                  {filteredProfessionals.map(renderNetworkCard)}
                </div>
              </section>

              <section className="space-y-3.5 pt-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h2
                      className="text-[17px] font-bold"
                      style={{ color: t.ink1 }}
                    >
                      Talent teams
                    </h2>
                    <span
                      className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold tabular-nums"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.border,
                        color: t.ink2,
                      }}
                    >
                      {filteredTeams.length}
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                    Teams contracted as one delivery party. Outcomes stay attributed to the Team.
                  </p>
                </div>

                <div
                  className={`grid gap-3.5 ${
                    forceMobile ? "grid-cols-1" : "grid-cols-2"
                  }`}
                >
                  {filteredTeams.map(renderNetworkCard)}
                </div>
              </section>
            </>
          )}

          {/* ── TAB 3: YOUR COMPANY (Screen 35) ── */}
          {activeTab === "company" && (
            <>
              <section className="space-y-3.5">
                <div>
                  <div className="flex items-center gap-2">
                    <h2
                      className="text-[17px] font-bold"
                      style={{ color: t.ink1 }}
                    >
                      Company members
                    </h2>
                    <span
                      className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold tabular-nums"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.border,
                        color: t.ink2,
                      }}
                    >
                      {companyMembers.length}
                    </span>
                  </div>
                  <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                    Colleagues in your organisation and the work assigned to them.
                  </p>
                </div>

                <div
                  className={`grid gap-3.5 ${
                    forceMobile ? "grid-cols-1" : "grid-cols-2"
                  }`}
                >
                  {companyMembers.map(renderNetworkCard)}
                </div>
              </section>

              {/* Internal Delegation Card */}
              <div
                className="rounded-[8px] border overflow-hidden"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div
                  className="px-5 py-3 border-b flex items-center justify-between gap-2"
                  style={{ borderColor: t.border }}
                >
                  <span
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    ASSIGN WORK TO YOUR ORGANIZATION
                  </span>
                  <span className="text-[12px]" style={{ color: t.ink3 }}>
                    Internal delegation
                  </span>
                </div>
                <div
                  className={`px-5 py-4 flex ${
                    forceMobile
                      ? "flex-col gap-3"
                      : "items-center justify-between gap-4"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-9 h-9 rounded-[4px] border flex items-center justify-center text-[12px] font-semibold shrink-0"
                      style={{
                        backgroundColor: t.infoBg,
                        borderColor: t.border,
                        color: t.infoInk,
                      }}
                    >
                      CE
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[14px] font-semibold"
                          style={{ color: t.ink1 }}
                        >
                          Chidi Eze
                        </span>
                        <span
                          className="px-1.5 py-0.5 rounded-[4px] border text-[10.5px] font-medium"
                          style={{
                            backgroundColor: t.ground,
                            borderColor: t.border,
                            color: t.ink2,
                          }}
                        >
                          Member
                        </span>
                      </div>
                      <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                        Bright Path Studio · {chidiAssignments} active internal{" "}
                        {chidiAssignments === 1 ? "assignment" : "assignments"}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => setAssignModalOpen(true)}
                    className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0 self-start sm:self-auto"
                    style={{
                      backgroundColor: t.wash,
                      borderColor: t.washBorder,
                      color: t.primary,
                    }}
                  >
                    <span>Assign work</span>
                    <WkIcon name="arrow-right" size={12} />
                  </button>
                </div>
              </div>
            </>
          )}

          {/* ── TAB 4: AGENTS (Screens 36, 37, 38) ── */}
          {activeTab === "agents" && (
            <>
              {/* AGENT CONTROL Hero Strip */}
              <div
                className="rounded-[8px] border flex overflow-hidden"
                style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
              >
                <span
                  className="w-[4px] shrink-0"
                  style={{ backgroundColor: t.primary }}
                />
                <div
                  className={`flex-1 px-5 py-4 flex ${
                    forceMobile
                      ? "flex-col gap-3"
                      : "items-center justify-between gap-4"
                  }`}
                >
                  <div>
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.primary }}
                    >
                      AGENT CONTROL
                    </div>
                    <div
                      className="text-[16px] font-bold mt-0.5"
                      style={{ color: t.ink1 }}
                    >
                      Delegate with clarity. Stay in control.
                    </div>
                    <p
                      className="text-[12.5px] mt-0.5"
                      style={{ color: t.ink2 }}
                    >
                      Connect agents with tested capabilities, see what they can do, and keep every assignment inside WKforce.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => setConnectModalOpen(true)}
                    className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer self-start sm:self-auto"
                    style={{ backgroundColor: t.primary, color: t.primaryText }}
                  >
                    <WkIcon name="plus" size={14} />
                    <span>Connect an Agent</span>
                  </button>
                </div>
              </div>

              {/* Agents Segmented Sub-tabs */}
              <div
                className="inline-flex items-center p-1 rounded-[6px] border overflow-x-auto no-scrollbar max-w-full"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                {(
                  [
                    { id: "your-agents", label: "Your agents" },
                    { id: "activity", label: "Activity & controls" },
                    { id: "build", label: "Build & versions" },
                  ] as const
                ).map((st) => {
                  const active = agentsSubTab === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      disabled={!interactive}
                      onClick={() => setAgentsSubTab(st.id)}
                      className={`${
                        forceMobile ? "px-2.5 text-[12px]" : "px-3 text-[12.5px]"
                      } py-1.5 rounded-[4px] whitespace-nowrap cursor-pointer transition-colors`}
                      style={{
                        backgroundColor: active ? t.wash : "transparent",
                        border: active
                          ? `1px solid ${t.washBorder}`
                          : "1px solid transparent",
                        color: active ? t.primary : t.ink2,
                        fontWeight: active ? 600 : 500,
                      }}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>

              {/* ── AGENTS SUBTAB 1: YOUR AGENTS (Screen 36) ── */}
              {agentsSubTab === "your-agents" && (
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2
                        className="text-[17px] font-bold"
                        style={{ color: t.ink1 }}
                      >
                        Your agents
                      </h2>
                      <span
                        className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold tabular-nums"
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.border,
                          color: t.ink2,
                        }}
                      >
                        {agents.length}
                      </span>
                    </div>
                    <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                      Connections your organisation can assign and supervise.
                    </p>
                  </div>

                  <div
                    className={`grid gap-4 items-start ${
                      forceMobile ? "grid-cols-1" : "grid-cols-2"
                    }`}
                  >
                    {agents.map((ag) => {
                      const statusTone =
                        ag.status === "ready"
                          ? "ok"
                          : ag.status === "disconnected"
                          ? "warn"
                          : "danger";
                      const isTechOpen = !!expandedTechIds[ag.id];

                      return (
                        <div
                          key={ag.id}
                          className="p-5 rounded-[8px] border space-y-4"
                          style={{
                            backgroundColor: t.surface,
                            borderColor: t.border,
                          }}
                        >
                          {/* Agent Header */}
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className="w-9 h-9 rounded-[4px] border flex items-center justify-center shrink-0"
                                style={{
                                  backgroundColor: t.wash,
                                  borderColor: t.washBorder,
                                  color: t.primary,
                                }}
                              >
                                <WkIcon name="agent" size={16} />
                              </span>
                              <div className="min-w-0">
                                <div
                                  className="text-[10px] font-semibold uppercase tracking-[0.06em]"
                                  style={{ color: t.ink3 }}
                                >
                                  CONNECTED AGENT
                                </div>
                                <div
                                  className="text-[15.5px] font-bold truncate"
                                  style={{ color: t.ink1 }}
                                >
                                  {ag.name}
                                </div>
                              </div>
                            </div>
                            <span
                              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-semibold shrink-0"
                              style={getStatusPillStyle(statusTone, t)}
                            >
                              {ag.status !== "revoked" && (
                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                              )}
                              {ag.statusLabel}
                            </span>
                          </div>

                          <p className="text-[13px]" style={{ color: t.ink2 }}>
                            {ag.description}
                          </p>

                          {/* 3-Cell Connection Metadata Bar */}
                          <div
                            className="p-3 rounded-[6px] border grid grid-cols-3 gap-2"
                            style={{
                              backgroundColor: t.ground,
                              borderColor: t.border,
                            }}
                          >
                            <div>
                              <div className="text-[11px]" style={{ color: t.ink3 }}>
                                Connection
                              </div>
                              <div
                                className="text-[13px] font-semibold mt-0.5"
                                style={{ color: t.ink1 }}
                              >
                                {ag.connectionLabel}
                              </div>
                            </div>
                            <div>
                              <div className="text-[11px]" style={{ color: t.ink3 }}>
                                Connection tests
                              </div>
                              <div
                                className="text-[13px] font-semibold mt-0.5"
                                style={{ color: t.ink1 }}
                              >
                                {ag.connectionTests}
                              </div>
                            </div>
                            <div>
                              <div className="text-[11px]" style={{ color: t.ink3 }}>
                                Version
                              </div>
                              <div
                                className="text-[13px] font-semibold mt-0.5"
                                style={{ color: t.ink1 }}
                              >
                                {ag.version}
                              </div>
                            </div>
                          </div>

                          {/* 4 Capability Checks */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12.5px]">
                            {ag.capabilities.map((cap) => (
                              <div
                                key={cap.label}
                                className="flex items-center gap-1.5"
                                style={{
                                  color: cap.supported ? t.ink1 : t.ink3,
                                }}
                              >
                                {cap.supported ? (
                                  <WkIcon
                                    name="check-circle"
                                    size={13}
                                    style={{ color: t.okStripe }}
                                  />
                                ) : (
                                  <span
                                    className="w-2 h-2 rounded-full border shrink-0 ml-0.5 mr-0.5"
                                    style={{ borderColor: t.ink3 }}
                                  />
                                )}
                                <span>{cap.label}</span>
                              </div>
                            ))}
                          </div>

                          {ag.historyNote && (
                            <p
                              className="text-[12px] leading-[18px]"
                              style={{ color: t.ink3 }}
                            >
                              {ag.historyNote}
                            </p>
                          )}

                          {/* Agent Action Buttons */}
                          {ag.status === "ready" && (
                            <div>
                              <button
                                type="button"
                                disabled={!interactive}
                                onClick={() =>
                                  onActionNotice(
                                    `${ag.name}: Connection test passed (42ms · mTLS valid)`
                                  )
                                }
                                className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold cursor-pointer"
                                style={{
                                  backgroundColor: t.surface,
                                  borderColor: t.borderStrong,
                                  color: t.ink1,
                                }}
                              >
                                Test connection
                              </button>
                            </div>
                          )}

                          {ag.status === "disconnected" && (
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <button
                                type="button"
                                disabled={!interactive}
                                onClick={() => handleReconnectAgent(ag.id)}
                                className="h-[34px] px-3.5 rounded-[4px] text-[12.5px] font-semibold cursor-pointer"
                                style={{
                                  backgroundColor: t.primary,
                                  color: t.primaryText,
                                }}
                              >
                                Reconnect
                              </button>
                              <button
                                type="button"
                                disabled={!interactive}
                                onClick={() => handleRevokeAgent(ag.id)}
                                className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-medium cursor-pointer"
                                style={{
                                  backgroundColor: t.surface,
                                  borderColor: t.dangerBorder,
                                  color: t.dangerInk,
                                }}
                              >
                                Revoke permanently
                              </button>
                            </div>
                          )}

                          {/* Expandable Technical Details */}
                          <div
                            className="pt-3 border-t"
                            style={{ borderColor: t.border }}
                          >
                            <button
                              type="button"
                              onClick={() => toggleTechDetails(ag.id)}
                              className="text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                              style={{ color: t.ink3 }}
                            >
                              <WkIcon
                                name={isTechOpen ? "chevron-down" : "chevron-right"}
                                size={11}
                              />
                              <span>Technical details</span>
                            </button>
                            {isTechOpen && (
                              <div
                                className="mt-2.5 p-3 rounded-[6px] border text-[11.5px] font-mono space-y-1"
                                style={{
                                  backgroundColor: t.ground,
                                  borderColor: t.border,
                                  color: t.ink2,
                                }}
                              >
                                <div>Endpoint: {ag.endpointUrl}</div>
                                <div>Protocol: {ag.protocol}</div>
                                <div>Heartbeat: {ag.lastHeartbeat}</div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Available Now Bottom Banner */}
                  {!readinessConnected && (
                    <div
                      className={`p-5 rounded-[8px] border flex ${
                        forceMobile
                          ? "flex-col gap-3"
                          : "items-center justify-between gap-4 flex-wrap"
                      }`}
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.border,
                      }}
                    >
                      <div>
                        <div
                          className="text-[10px] font-semibold uppercase tracking-[0.06em]"
                          style={{ color: t.ink3 }}
                        >
                          AVAILABLE NOW
                        </div>
                        <div
                          className="text-[15px] font-bold mt-0.5"
                          style={{ color: t.ink1 }}
                        >
                          WKforce readiness specialist
                        </div>
                        <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                          A private, bounded specialist for checking one work package against its acceptance criteria.
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 flex-wrap shrink-0">
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[11px] font-semibold"
                          style={getStatusPillStyle("ok", t)}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          Connection tests passed
                        </span>
                        <button
                          type="button"
                          disabled={!interactive}
                          onClick={() => setConnectModalOpen(true)}
                          className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold cursor-pointer"
                          style={{
                            backgroundColor: t.surface,
                            borderColor: t.borderStrong,
                            color: t.ink1,
                          }}
                        >
                          Review &amp; connect
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ── AGENTS SUBTAB 2: ACTIVITY & CONTROLS (Screen 37) ── */}
              {agentsSubTab === "activity" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div>
                      <h2
                        className="text-[17px] font-bold"
                        style={{ color: t.ink1 }}
                      >
                        Activity &amp; controls
                      </h2>
                      <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                        Review current work from the same source of truth as Work.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={!interactive}
                      onClick={onOpenAllWork}
                      className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    >
                      <span>Open all Work</span>
                      <WkIcon name="arrow-right" size={12} />
                    </button>
                  </div>

                  <div
                    className={`grid gap-4 ${
                      forceMobile ? "grid-cols-1" : "grid-cols-2"
                    }`}
                  >
                    {AGENT_ACTIVITY_OPTIONS.map((opt) => (
                      <div
                        key={opt.id}
                        className="p-5 rounded-[8px] border space-y-4"
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.border,
                        }}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className="w-9 h-9 rounded-[4px] border flex items-center justify-center shrink-0"
                              style={{
                                backgroundColor: t.wash,
                                borderColor: t.washBorder,
                                color: t.primary,
                              }}
                            >
                              {opt.avatarKind === "vale" ? (
                                <ValeGlyph size={15} color={t.primary} />
                              ) : (
                                <WkIcon name="agent" size={16} />
                              )}
                            </span>
                            <div>
                              <div
                                className="text-[15px] font-bold"
                                style={{ color: t.ink1 }}
                              >
                                {opt.name}
                              </div>
                              <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                                {opt.subtitle}
                              </div>
                            </div>
                          </div>
                          <span
                            className="px-2 py-0.5 rounded-[4px] border text-[11px] font-medium shrink-0"
                            style={{
                              backgroundColor: t.ground,
                              borderColor: t.border,
                              color: t.ink2,
                            }}
                          >
                            Execution option
                          </span>
                        </div>

                        <div
                          className="pt-3.5 border-t flex items-center justify-between gap-3 flex-wrap"
                          style={{ borderColor: t.border }}
                        >
                          <span
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[11.5px] font-semibold"
                            style={
                              opt.activeCount > 0
                                ? getStatusPillStyle("info", t)
                                : getStatusPillStyle("neutral", t)
                            }
                          >
                            {opt.activeCount > 0 && (
                              <span className="w-1.5 h-1.5 rounded-full bg-current" />
                            )}
                            {opt.activeLabel}
                          </span>

                          <button
                            type="button"
                            disabled={!interactive}
                            onClick={() => {
                              if (opt.linkedWorkId) {
                                onOpenWorkItem(opt.linkedWorkId);
                              } else {
                                onActionNotice(
                                  `${opt.name} currently has 0 active work items`
                                );
                              }
                            }}
                            className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                            style={{
                              backgroundColor: t.wash,
                              borderColor: t.washBorder,
                              color: t.primary,
                            }}
                          >
                            <span>View activity</span>
                            <WkIcon name="arrow-right" size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── AGENTS SUBTAB 3: BUILD & VERSIONS (Screen 38) ── */}
              {agentsSubTab === "build" && (
                <div
                  className="p-5 rounded-[8px] border space-y-5"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div>
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      GOVERNED CHANGES
                    </div>
                    <h2
                      className="text-[17px] font-bold mt-0.5"
                      style={{ color: t.ink1 }}
                    >
                      Build &amp; versions
                    </h2>
                    <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                      Reusable Agent changes are versioned and reviewed before they can replace an active connection.
                    </p>
                  </div>

                  <div
                    className={`grid gap-4 ${
                      forceMobile ? "grid-cols-1" : "grid-cols-2"
                    }`}
                  >
                    <div
                      className="p-5 rounded-[8px] border space-y-2.5"
                      style={{ backgroundColor: t.ground, borderColor: t.border }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                          style={{ color: t.primary }}
                        >
                          CURRENT
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                          style={getStatusPillStyle("ok", t)}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          Connection tested
                        </span>
                      </div>
                      <div
                        className="text-[15px] font-bold"
                        style={{ color: t.ink1 }}
                      >
                        WKforce readiness specialist
                      </div>
                      <p className="text-[13px]" style={{ color: t.ink2 }}>
                        Curated specialist available for review and connection.
                      </p>
                    </div>

                    <div
                      className="p-5 rounded-[8px] border space-y-2.5"
                      style={{ backgroundColor: t.ground, borderColor: t.border }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                          style={{ color: t.ink3 }}
                        >
                          COMING LATER
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-[4px] border text-[11px] font-medium"
                          style={{
                            backgroundColor: t.surface,
                            borderColor: t.border,
                            color: t.ink2,
                          }}
                        >
                          Planned
                        </span>
                      </div>
                      <div
                        className="text-[15px] font-bold"
                        style={{ color: t.ink1 }}
                      >
                        Private connectors &amp; specialists
                      </div>
                      <p className="text-[13px]" style={{ color: t.ink2 }}>
                        Private-agent connectors and task-specific specialists, activated only after compatibility checks.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
      </div>
    </WkPageLayout>

      {/* ── SLIDE-OVER MEMBER / AGENT PROFILE DRAWER (Clicking "View >") ── */}
      {selectedEntity && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/35"
            onClick={() => setSelectedEntity(null)}
          />
          <div
            className="relative z-10 w-[440px] max-w-full h-full border-l shadow-2xl flex flex-col"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div
              className="px-6 py-5 border-b flex items-start justify-between gap-3"
              style={{ borderColor: t.border }}
            >
              <div className="flex items-center gap-3 min-w-0">
                {renderEntityAvatar(selectedEntity)}
                <div className="min-w-0">
                  <div
                    className="text-[17px] font-bold truncate"
                    style={{ color: t.ink1 }}
                  >
                    {selectedEntity.name}
                  </div>
                  <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                    {selectedEntity.subtitle}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEntity(null)}
                className="w-8 h-8 rounded-[4px] border flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: t.ground,
                  borderColor: t.border,
                  color: t.ink2,
                }}
              >
                <WkIcon name="x" size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div
                className="p-4 rounded-[8px] border space-y-2"
                style={{ backgroundColor: t.ground, borderColor: t.border }}
              >
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  NETWORK PROFILE
                </div>
                <p className="text-[13px] leading-[20px]" style={{ color: t.ink2 }}>
                  {selectedEntity.bio}
                </p>
                <div className="text-[12px] pt-1" style={{ color: t.ink3 }}>
                  {selectedEntity.metaLine}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div
                  className="p-4 rounded-[8px] border"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    ACTIVE WORK
                  </div>
                  <div
                    className="text-[22px] font-bold mt-1 tabular-nums"
                    style={{ color: t.ink1 }}
                  >
                    {selectedEntity.id === "net-chidi"
                      ? chidiAssignments
                      : selectedEntity.activeWorkCount}
                  </div>
                </div>
                <div
                  className="p-4 rounded-[8px] border"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    RECORDED RESULTS
                  </div>
                  <div
                    className="text-[22px] font-bold mt-1 tabular-nums"
                    style={{ color: t.okStripe }}
                  >
                    {selectedEntity.recordedResultsCount}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="px-6 py-4 border-t flex items-center justify-end gap-2.5"
              style={{ borderColor: t.border }}
            >
              <button
                type="button"
                onClick={() => setSelectedEntity(null)}
                className="h-[36px] px-3.5 rounded-[4px] border text-[13px] font-medium cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                Close
              </button>
              {selectedEntity.linkedWorkId && (
                <button
                  type="button"
                  onClick={() => {
                    const id = selectedEntity.linkedWorkId!;
                    setSelectedEntity(null);
                    onOpenWorkItem(id);
                  }}
                  className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  style={{ backgroundColor: t.primary, color: t.primaryText }}
                >
                  <span>Open related Work</span>
                  <WkIcon name="arrow-right" size={12} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── CONNECT AN AGENT MODAL ── */}
      {connectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setConnectModalOpen(false)}
          />
          <div
            className="relative z-10 w-[500px] max-w-full rounded-[8px] border shadow-2xl p-6 space-y-4"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.primary }}
                >
                  BOUNDED AGENT CONNECTION
                </div>
                <h2 className="text-[19px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                  Review &amp; connect specialist
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setConnectModalOpen(false)}
                className="w-8 h-8 rounded-[4px] border flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: t.ground,
                  borderColor: t.border,
                  color: t.ink2,
                }}
              >
                <WkIcon name="x" size={15} />
              </button>
            </div>

            <div
              className="p-4 rounded-[8px] border space-y-2.5"
              style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                  WKforce readiness specialist
                </span>
                <span
                  className="px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold"
                  style={getStatusPillStyle("ok", t)}
                >
                  Tests passed
                </span>
              </div>
              <p className="text-[12.5px]" style={{ color: t.ink2 }}>
                Checks one work package against its approved acceptance criteria. Spending caps and stop requests are enforced automatically.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConnectModalOpen(false)}
                className="h-[36px] px-4 rounded-[4px] border text-[13px] font-medium cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={readinessConnected}
                onClick={handleConnectReadinessSpecialist}
                className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: t.primary, color: t.primaryText }}
              >
                {readinessConnected ? "Already connected" : "Connect specialist"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── INTERNAL DELEGATION MODAL (Chidi Eze) ── */}
      {assignModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setAssignModalOpen(false)}
          />
          <div
            className="relative z-10 w-[460px] max-w-full rounded-[8px] border shadow-2xl p-6 space-y-4"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  INTERNAL DELEGATION
                </div>
                <h2 className="text-[18px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                  Assign work to Chidi Eze
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAssignModalOpen(false)}
                className="w-8 h-8 rounded-[4px] border flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: t.ground,
                  borderColor: t.border,
                  color: t.ink2,
                }}
              >
                <WkIcon name="x" size={15} />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[12.5px] font-semibold" style={{ color: t.ink1 }}>
                Internal work assignment
              </label>
              <input
                type="text"
                value={assignTaskTitle}
                onChange={(e) => setAssignTaskTitle(e.target.value)}
                className="w-full h-[38px] px-3 rounded-[4px] border text-[13px] outline-none"
                style={{
                  backgroundColor: t.ground,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setAssignModalOpen(false)}
                className="h-[36px] px-4 rounded-[4px] border text-[13px] font-medium cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setChidiAssignments((c) => c + 1);
                  setAssignModalOpen(false);
                  onActionNotice(`Assigned "${assignTaskTitle}" to Chidi Eze`);
                }}
                className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold cursor-pointer"
                style={{ backgroundColor: t.primary, color: t.primaryText }}
              >
                Assign internally
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
