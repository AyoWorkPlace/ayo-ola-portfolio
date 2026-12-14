"use client";

import React, { useMemo, useState } from "react";
import { WkIcon } from "./WkIcon";
import { WkPageLayout } from "./WkPageLayout";
import { getStatusPillStyle, type WkThemeTokens } from "./wkTokens";
import {
  type WkRole,
  type WorkExecutorFilter,
  type WorkFilterKey,
  type WorkItemRecord,
} from "./workData";

interface WorkListViewProps {
  t: WkThemeTokens;
  role: WkRole;
  items: WorkItemRecord[];
  onSelectItem: (item: WorkItemRecord) => void;
  onActionNotice: (msg: string) => void;
  forceMobile?: boolean;
  interactive?: boolean;
}

const EMPLOYER_FILTERS: WorkFilterKey[] = [
  "All",
  "Active",
  "Awaiting decision",
  "Verifying",
  "Settling",
  "Done",
  "Disputed",
  "Assigned to me",
];

const TALENT_FILTERS: WorkFilterKey[] = [
  "All",
  "Active",
  "Awaiting decision",
  "Done",
  "Assigned to me",
];

export function WorkListView({
  t,
  role,
  items,
  onSelectItem,
  onActionNotice,
  forceMobile = false,
  interactive = true,
}: WorkListViewProps) {
  const [statusFilter, setStatusFilter] = useState<WorkFilterKey>("All");
  const [executorFilter, setExecutorFilter] = useState<WorkExecutorFilter>("All");
  const [query, setQuery] = useState("");

  const filters = role === "employer" ? EMPLOYER_FILTERS : TALENT_FILTERS;

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== "All" && !item.filterBucket.includes(statusFilter)) {
        return false;
      }
      if (executorFilter !== "All" && item.executorType !== executorFilter) {
        return false;
      }
      if (q) {
        const hay = `${item.title} ${item.subtitleLine} ${item.actionLine ?? ""} ${item.statusLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, statusFilter, executorFilter, query]);

  const waitingItems = filteredItems.filter((i) => i.section === "waiting");
  const otherItems = filteredItems.filter((i) => i.section === "other");

  const getLeftStripeColor = (tone?: "purple" | "warn" | "danger") => {
    if (tone === "warn") return t.warnStripe;
    if (tone === "danger") return t.dangerStripe;
    if (tone === "purple") return t.primary;
    return "transparent";
  };

  const renderAvatar = (item: WorkItemRecord) => {
    if (item.avatarKind === "agent") {
      return (
        <div
          className="w-[34px] h-[34px] rounded-[4px] border flex items-center justify-center shrink-0"
          style={{
            backgroundColor: t.wash,
            borderColor: t.washBorder,
            color: t.primary,
          }}
        >
          <WkIcon name="agent" size={16} />
        </div>
      );
    }
    if (item.avatarKind === "brief") {
      return (
        <div
          className="w-[34px] h-[34px] rounded-[4px] border flex items-center justify-center shrink-0"
          style={{
            backgroundColor: t.neutralBg,
            borderColor: t.border,
            color: t.ink2,
          }}
        >
          <WkIcon name="file-text" size={15} />
        </div>
      );
    }
    return (
      <div
        className="w-[34px] h-[34px] rounded-[4px] border flex items-center justify-center shrink-0 text-[12px] font-semibold"
        style={{
          backgroundColor: t.neutralBg,
          borderColor: t.border,
          color: t.ink2,
        }}
      >
        {item.avatarText}
      </div>
    );
  };

  const renderRowList = (rows: WorkItemRecord[], showStripe: boolean) => (
    <div
      className="rounded-[8px] border overflow-hidden"
      style={{
        backgroundColor: t.surface,
        borderColor: t.border,
      }}
    >
      {rows.map((item, idx) => {
        const pill = getStatusPillStyle(item.statusTone, t);
        const actionColor =
          item.actionTone === "warn"
            ? t.warnInk
            : item.actionTone === "ok"
            ? t.okInk
            : t.primary;

        return (
          <button
            key={item.id}
            type="button"
            disabled={!interactive}
            onClick={() => onSelectItem(item)}
            className="w-full text-left flex items-stretch transition-colors cursor-pointer group"
            style={{
              borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
              backgroundColor: t.surface,
            }}
          >
            {/* Left Semantic Accent Stripe (Waiting on you) */}
            {showStripe && (
              <span
                className="w-[3px] shrink-0"
                style={{ backgroundColor: getLeftStripeColor(item.leftStripeTone) }}
              />
            )}

            <div
              className={`flex-1 min-w-0 flex ${
                forceMobile
                  ? "flex-col gap-2.5 p-3.5"
                  : "flex-col gap-2.5 p-3.5 @[640px]:flex-row @[640px]:items-center @[640px]:justify-between @[640px]:gap-4 @[640px]:px-5 @[640px]:py-4"
              } wk-row-hover transition-colors`}
            >
              {/* Left Content */}
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="pt-0.5">{renderAvatar(item)}</div>
                <div className="min-w-0">
                  <div
                    className="text-[15px] font-semibold leading-[21px] truncate group-hover:underline"
                    style={{ color: t.ink1 }}
                  >
                    {item.title}
                  </div>
                  <div
                    className="text-[12.5px] leading-[18px] mt-0.5 truncate"
                    style={{ color: t.ink3 }}
                  >
                    {item.subtitleLine}
                  </div>
                  {item.actionLine && (
                    <div
                      className="text-[12px] font-medium leading-[17px] mt-0.5"
                      style={{ color: actionColor }}
                    >
                      {item.actionLine}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Meta & Status Pill */}
              <div
                className={`flex shrink-0 ${
                  forceMobile
                    ? "items-center justify-between pl-[48px]"
                    : "items-center justify-between pl-[48px] @[640px]:pl-0 @[640px]:flex-col @[640px]:items-end @[640px]:gap-1.5"
                }`}
              >
                <span
                  className="inline-flex items-center px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase tracking-[0.04em] whitespace-nowrap"
                  style={pill}
                >
                  {item.statusLabel}
                </span>
                <div
                  className="flex items-center gap-1.5 text-[12px] tabular-nums whitespace-nowrap"
                  style={{ color: t.ink3 }}
                >
                  {item.budgetRight && (
                    <>
                      <span className="font-semibold" style={{ color: t.ink1 }}>
                        {item.budgetRight.split(" of ")[0]}
                      </span>
                      <span>
                        of {item.budgetRight.split(" of ")[1]}
                      </span>
                      <span>·</span>
                    </>
                  )}
                  <span>{item.timeAgo}</span>
                  <WkIcon name="chevron-right" size={11} style={{ color: t.ink3 }} />
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <WkPageLayout
      t={t}
      interactive={interactive}
      scrollResetKey={`${role}-${statusFilter}-${executorFilter}`}
      header={
        <div
          className={`w-full mx-auto ${
            forceMobile
              ? "px-3.5 pt-3.5 pb-3 space-y-3"
              : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 pt-4 @[640px]:pt-6 pb-3.5 @[640px]:pb-4 space-y-3.5 @[640px]:space-y-4"
          }`}
        >
          {/* WorkListHeader */}
          <div
            className={`flex ${
              forceMobile
                ? "flex-col gap-2.5"
                : "flex-col gap-3 @[640px]:flex-row @[640px]:items-start @[640px]:justify-between @[640px]:gap-4"
            }`}
          >
            <div>
              <h1
                className="font-bold tracking-[-0.02em]"
                style={{
                  fontSize: forceMobile ? "22px" : "28px",
                  lineHeight: forceMobile ? "28px" : "34px",
                  color: t.ink1,
                }}
              >
                {role === "employer" ? "Work" : "My Work"}
              </h1>
              <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
                {role === "employer"
                  ? "Contracts, agent runs, and briefs across Bright Path Studio."
                  : "Your active contracts, ready-to-submit milestones, and client offers."}
              </p>
            </div>

            {role === "employer" && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() =>
                    onActionNotice("Manual work wizard opens in full workspace")
                  }
                  className="h-[34px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                >
                  <WkIcon name="file-text" size={13} style={{ color: t.ink2 }} />
                  <span>Start manually</span>
                  <WkIcon name="arrow-right" size={11} style={{ color: t.ink3 }} />
                </button>
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() =>
                    onActionNotice("New brief with Vale starts in AI Canvas")
                  }
                  className="h-[34px] px-3.5 rounded-[4px] text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: t.primary,
                    color: t.primaryText,
                  }}
                >
                  <WkIcon name="plus" size={14} />
                  <span>Start new work</span>
                </button>
              </div>
            )}
          </div>

          {/* StatusFilterTabs (horizontally scrollable, hidden scrollbar) */}
          <div
            className="flex items-center gap-5 border-b overflow-x-auto no-scrollbar"
            style={{
              borderColor: t.border,
              WebkitOverflowScrolling: "touch",
            }}
          >
            {filters.map((f) => {
              const active = f === statusFilter;
              return (
                <button
                  key={f}
                  type="button"
                  disabled={!interactive}
                  onClick={() => setStatusFilter(f)}
                  className="pb-2 text-[13px] whitespace-nowrap transition-colors relative cursor-pointer shrink-0"
                  style={{
                    color: active ? t.primary : t.ink2,
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  {f}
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

          {/* SearchAndTypeBar */}
          <div
            className={`flex ${
              forceMobile
                ? "flex-col gap-2"
                : "flex-col gap-2.5 @[640px]:flex-row @[640px]:items-center @[640px]:justify-between @[640px]:gap-4"
            }`}
          >
            {role === "employer" ? (
              <div
                className="inline-flex items-center p-1 rounded-[4px] border self-start"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.border,
                }}
              >
                {(["All", "Human", "Agent"] as WorkExecutorFilter[]).map((ex) => {
                  const active = executorFilter === ex;
                  return (
                    <button
                      key={ex}
                      type="button"
                      disabled={!interactive}
                      onClick={() => setExecutorFilter(ex)}
                      className="px-3 py-1 rounded-[3px] text-[12.5px] transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? t.wash : "transparent",
                        color: active ? t.primary : t.ink2,
                        fontWeight: active ? 600 : 500,
                      }}
                    >
                      {ex}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="text-[12.5px] font-medium" style={{ color: t.ink3 }}>
                Showing {filteredItems.length} personal work items for Tara Adeyemi
              </div>
            )}

            <div
              className={`flex items-center gap-2 h-[34px] px-3 rounded-[4px] border ${
                forceMobile ? "w-full" : "w-full @[640px]:w-[320px]"
              }`}
              style={{
                backgroundColor: t.surface,
                borderColor: t.border,
              }}
            >
              <WkIcon name="search" size={13} style={{ color: t.ink3 }} />
              <input
                type="text"
                disabled={!interactive}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search work items, packages, or people..."
                className="w-full bg-transparent outline-none text-[13px]"
                style={{ color: t.ink1 }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="cursor-pointer"
                  style={{ color: t.ink3 }}
                  aria-label="Clear search"
                >
                  <WkIcon name="x" size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      }
    >
      {/* SCROLLABLE WORK LIST BODY */}
      <div
        className={`w-full mx-auto space-y-6 ${
          forceMobile
            ? "px-3.5 py-4"
            : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 py-4 @[640px]:py-6"
        }`}
      >

      {/* Empty Search Result */}
      {filteredItems.length === 0 && (
        <div
          className="rounded-[8px] border p-10 text-center"
          style={{
            backgroundColor: t.surface,
            borderColor: t.border,
          }}
        >
          <div className="text-[15px] font-semibold" style={{ color: t.ink1 }}>
            No matching work items
          </div>
          <p className="text-[13px] mt-1" style={{ color: t.ink3 }}>
            Try clearing your search or switching status filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter("All");
              setExecutorFilter("All");
              setQuery("");
            }}
            className="mt-4 h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-medium cursor-pointer"
            style={{
              backgroundColor: t.wash,
              borderColor: t.washBorder,
              color: t.primary,
            }}
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Section 1: Waiting on you */}
      {waitingItems.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <h2 className="text-[15px] font-semibold" style={{ color: t.ink1 }}>
                Waiting on you
              </h2>
              <span
                className="px-2 py-0.5 rounded-[4px] border text-[10.5px] font-semibold uppercase tracking-[0.04em]"
                style={{
                  backgroundColor: t.wash,
                  borderColor: t.washBorder,
                  color: t.primary,
                }}
              >
                {waitingItems.length} SHOWN
              </span>
            </div>
            {!forceMobile && (
              <span className="text-[12px]" style={{ color: t.ink3 }}>
                Sorted by most recent activity
              </span>
            )}
          </div>
          {renderRowList(waitingItems, true)}
        </section>
      )}

      {/* Section 2: All other work */}
      {otherItems.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <h2 className="text-[15px] font-semibold" style={{ color: t.ink1 }}>
                All other work
              </h2>
              <span
                className="px-2 py-0.5 rounded-[4px] border text-[10.5px] font-semibold uppercase tracking-[0.04em]"
                style={{
                  backgroundColor: t.neutralBg,
                  borderColor: t.border,
                  color: t.ink2,
                }}
              >
                {otherItems.length} SHOWN
              </span>
            </div>
            {!forceMobile && (
              <span className="text-[12px]" style={{ color: t.ink3 }}>
                Active briefs, contracts in progress, and completed runs
              </span>
            )}
          </div>
          {renderRowList(otherItems, false)}
        </section>
      )}
      </div>
    </WkPageLayout>
  );
}
