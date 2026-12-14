"use client";

import React, { useEffect, useRef, useState } from "react";
import { ValeGlyph, WkIcon } from "./WkIcon";
import { WkPageLayout } from "./WkPageLayout";
import { getStatusPillStyle, type WkThemeTokens } from "./wkTokens";
import {
  type DeliveryStage,
  type WorkItemRecord,
  type WorkMessage,
} from "./workData";
import {
  AgentVerificationDrawer,
  PrepareDeliveryDrawer,
  ProposeTermsModal,
  ReviewDeliveryDrawer,
} from "./WorkModals";

type DetailTab = "overview" | "plan" | "collaboration" | "outcome";
type CollabSubTab = "messages" | "deliveries" | "timeline";

interface WorkDetailViewProps {
  t: WkThemeTokens;
  item: WorkItemRecord;
  onBack: () => void;
  onActionNotice: (msg: string) => void;
  forceMobile?: boolean;
  interactive?: boolean;
}

export function WorkDetailView({
  t,
  item,
  onBack,
  onActionNotice,
  forceMobile = false,
  interactive = true,
}: WorkDetailViewProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>(
    item.archetype === "project-contract" ? "plan" : "overview"
  );
  const [collabTab, setCollabTab] = useState<CollabSubTab>(
    item.archetype === "agent" || item.archetype === "vale-closed"
      ? "timeline"
      : item.archetype === "disputed" && item.messages.length > 0
      ? "messages"
      : "deliveries"
  );

  // Interactive states
  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    item.packages?.find((p) => p.stage === "in-review")?.id ??
      item.packages?.find((p) => p.stage === "in-progress")?.id ??
      item.packages?.[0]?.id ??
      ""
  );
  const [selectedChannelId, setSelectedChannelId] = useState<string>(
    item.channels.find((c) => c.kind === "vale")?.id ??
      item.channels[0]?.id ??
      "client-worker"
  );
  const [showValeHistory, setShowValeHistory] = useState(true);
  const [specExpanded, setSpecExpanded] = useState(false);
  const [additionalSpecOpen, setAdditionalSpecOpen] = useState(false);
  const [privatePlanOpen, setPrivatePlanOpen] = useState(false);
  const [techActivityOpen, setTechActivityOpen] = useState(false);

  // Live message thread state (Screen 57)
  const [messages, setMessages] = useState<WorkMessage[]>(item.messages);
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState<WorkMessage | null>(
    item.messages[0] ?? null
  );

  // Local decision state overrides so visitor actions feel genuinely alive
  const [actionResolvedLabel, setActionResolvedLabel] = useState<string | null>(
    null
  );

  // Overlays / Drawers
  const [drawer, setDrawer] = useState<
    null | "review-delivery" | "prepare-delivery" | "review-verification" | "propose-terms"
  >(null);

  const detailScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (detailScrollRef.current) {
      detailScrollRef.current.scrollTop = 0;
    }
  }, [activeTab, collabTab, item.id]);

  useEffect(() => {
    setActiveTab(item.archetype === "project-contract" ? "plan" : "overview");
    setCollabTab(
      item.archetype === "agent" || item.archetype === "vale-closed"
        ? "timeline"
        : item.archetype === "disputed" && item.messages.length > 0
        ? "messages"
        : "deliveries"
    );
    setSelectedPkgId(
      item.packages?.find((p) => p.stage === "in-review")?.id ??
        item.packages?.find((p) => p.stage === "in-progress")?.id ??
        item.packages?.[0]?.id ??
        ""
    );
    setSelectedChannelId(
      item.channels.find((c) => c.kind === "vale")?.id ??
        item.channels[0]?.id ??
        "client-worker"
    );
    setMessages(item.messages);
    setReplyingTo(item.messages[0] ?? null);
    setActionResolvedLabel(null);
    setSpecExpanded(false);
    setAdditionalSpecOpen(false);
    setPrivatePlanOpen(false);
    setTechActivityOpen(false);
    setDrawer(null);
  }, [item]);

  const statusPill = getStatusPillStyle(
    item.archetype === "vale-closed"
      ? "ok"
      : item.archetype === "offer" || item.archetype === "talent-offer"
      ? "info"
      : item.statusTone,
    t
  );

  const headerStatusText =
    item.archetype === "vale-closed"
      ? "CLOSED"
      : item.archetype === "offer" || item.archetype === "talent-offer"
      ? "OFFERED"
      : item.statusLabel;

  const selectedPackage =
    item.packages?.find((p) => p.id === selectedPkgId) ?? item.packages?.[0];

  const handleSendReply = () => {
    const trimmed = replyText.trim();
    if (!trimmed) return;
    const isEmployer = item.role === "employer";
    const newMsg: WorkMessage = {
      id: `msg-${Date.now()}`,
      sender: isEmployer ? "Ebi Okafor" : "Tara Adeyemi",
      initials: isEmployer ? "EO" : "TA",
      roleTag: isEmployer ? "YOU · CLIENT" : "YOU · TALENT",
      isSelf: true,
      timestamp: "Just now",
      body: trimmed,
      replyTo: replyingTo
        ? {
            sender: replyingTo.sender,
            timestamp: replyingTo.timestamp,
            excerpt: replyingTo.body.slice(0, 92) + (replyingTo.body.length > 92 ? "..." : ""),
          }
        : undefined,
    };
    setMessages((prev) => [...prev, newMsg]);
    setReplyText("");
    onActionNotice("Reply recorded in verified conversation history");
  };

  /* ─── ACTION BANNER (Top of Overview/Collab/Outcome) ─────────────── */
  const renderActionBanner = () => {
    const banner = item.actionBanner;
    if (!banner) return null;

    if (actionResolvedLabel) {
      return (
        <div
          className="rounded-[8px] border flex overflow-hidden"
          style={{
            backgroundColor: t.okBg,
            borderColor: t.okBorder,
          }}
        >
          <span className="w-[4px] shrink-0" style={{ backgroundColor: t.okStripe }} />
          <div className="flex-1 px-5 py-4 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5">
              <WkIcon name="check-circle" size={16} style={{ color: t.okInk }} />
              <span className="text-[14px] font-semibold" style={{ color: t.okInk }}>
                {actionResolvedLabel}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActionResolvedLabel(null)}
              className="text-[12px] font-medium underline cursor-pointer"
              style={{ color: t.okInk }}
            >
              Reset demo state
            </button>
          </div>
        </div>
      );
    }

    // 1. Disputed Action Safeguards Banner (Yellow fill, Red left stripe — Screens 49, 50)
    if (banner.kind === "dispute-hold") {
      return (
        <div
          className="rounded-[8px] border flex overflow-hidden"
          style={{
            backgroundColor: t.warnBannerBg,
            borderColor: t.warnBannerBorder,
          }}
        >
          <span
            className="w-[4px] shrink-0"
            style={{ backgroundColor: t.dangerStripe }}
          />
          <div
            className={`flex-1 ${
              forceMobile ? "p-4 space-y-3" : "px-5 py-4 space-y-2"
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div
                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.warnInk }}
              >
                <WkIcon name="pause-circle" size={13} />
                <span>{banner.eyebrow}</span>
              </div>
              {banner.badgeLabel && (
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase"
                  style={getStatusPillStyle(banner.badgeTone ?? "danger", t)}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {banner.badgeLabel}
                </span>
              )}
            </div>
            <div
              className={`flex ${
                forceMobile
                  ? "flex-col gap-3"
                  : "items-center justify-between gap-5"
              }`}
            >
              <div>
                <div
                  className="text-[15px] font-bold leading-[21px]"
                  style={{ color: t.ink1 }}
                >
                  {banner.title}
                </div>
                <p
                  className="text-[13px] leading-[19px] mt-1"
                  style={{ color: t.ink2 }}
                >
                  {banner.description}
                </p>
              </div>
              <button
                type="button"
                disabled={!interactive}
                onClick={() => {
                  setActiveTab("overview");
                  onActionNotice("Scrolled to Active Dispute DT-MH3R9X-A7B case record");
                }}
                className="h-[36px] px-3.5 rounded-[4px] border text-[13px] font-medium inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                <WkIcon name="shield-exclamation" size={13} />
                <span>{banner.ctaLabel}</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 2. Counteroffer Action Banner (Screens 52, 53, 68)
    if (banner.kind === "counteroffer" || banner.kind === "talent-counteroffer") {
      const isEmployer = banner.kind === "counteroffer";
      const warnPill = getStatusPillStyle("warn", t);
      return (
        <div
          className="rounded-[8px] border flex overflow-hidden"
          style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
        >
          <span
            className="w-[4px] shrink-0"
            style={{ backgroundColor: t.primary }}
          />
          <div className="flex-1 p-5 space-y-4">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="text-[11px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.primary }}
                  >
                    {banner.eyebrow}
                  </span>
                  {banner.badgeLabel && (
                    <span
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase"
                      style={warnPill}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {banner.badgeLabel}
                    </span>
                  )}
                </div>
                <div
                  className="text-[14.5px] font-semibold leading-[20px]"
                  style={{ color: t.ink1 }}
                >
                  {banner.title}
                </div>
              </div>
              <button
                type="button"
                disabled={!interactive}
                onClick={() => {
                  setActiveTab("collaboration");
                  setCollabTab("deliveries");
                }}
                className="h-[34px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                <WkIcon name="chat" size={13} />
                <span>Open Collaboration</span>
              </button>
            </div>

            {/* 3 Delta Cards */}
            {banner.counterofferDeltas && (
              <div
                className={`grid gap-3 ${
                  forceMobile ? "grid-cols-1" : "grid-cols-3"
                }`}
              >
                {banner.counterofferDeltas.map((d) => (
                  <div
                    key={d.label}
                    className="p-3.5 rounded-[6px] border space-y-1"
                    style={{ backgroundColor: t.surface, borderColor: t.border }}
                  >
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.05em]"
                      style={{ color: t.ink3 }}
                    >
                      {d.label}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap tabular-nums">
                      <span
                        className="text-[13px] line-through"
                        style={{ color: t.ink3 }}
                      >
                        {d.oldVal}
                      </span>
                      <span style={{ color: t.ink3 }}>→</span>
                      <span
                        className="text-[15px] font-bold"
                        style={{ color: t.ink1 }}
                      >
                        {d.newVal}
                      </span>
                      <span
                        className="px-1.5 py-0.5 rounded-[4px] text-[10.5px] font-semibold"
                        style={warnPill}
                      >
                        {d.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Message quote */}
            {banner.counterofferMessage && (
              <div
                className="p-3.5 rounded-[6px] border space-y-1"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.05em]"
                  style={{ color: t.ink3 }}
                >
                  {banner.counterofferMessageFrom}
                </div>
                <div className="text-[13.5px]" style={{ color: t.ink1 }}>
                  {banner.counterofferMessage}
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex items-center justify-between gap-2.5 flex-wrap pt-0.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => {
                    setActionResolvedLabel(
                      isEmployer
                        ? "Counteroffer accepted — contract formed and ready for escrow funding"
                        : "Offer accepted — contract formed with Bright Path Studio"
                    );
                    onActionNotice("Offer accepted and contract created");
                  }}
                  className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  style={{ backgroundColor: t.primary, color: t.primaryText }}
                >
                  <WkIcon name="check" size={14} />
                  <span>{isEmployer ? "Accept and send contract" : "Accept offer"}</span>
                </button>
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => setDrawer("propose-terms")}
                  className="h-[36px] px-3.5 rounded-[4px] border text-[13px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                >
                  Propose different terms
                </button>
              </div>
              <button
                type="button"
                disabled={!interactive}
                onClick={() => {
                  setActionResolvedLabel(
                    isEmployer ? "Counteroffer declined" : "Offer declined"
                  );
                  onActionNotice("Offer declined");
                }}
                className="h-[36px] px-3.5 rounded-[4px] border text-[13px] font-medium cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.dangerBorder,
                  color: t.dangerInk,
                }}
              >
                {isEmployer ? "Decline counteroffer" : "Decline offer"}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 3. Purple Wash Action Banner (Verification, Delivery Review, Talent Submit — Screens 40, 43, 65)
    const stripeColor =
      banner.kind === "talent-submit" ? t.primary : t.warnStripe;
    return (
      <div
        className="rounded-[8px] border flex overflow-hidden"
        style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
      >
        <span className="w-[4px] shrink-0" style={{ backgroundColor: stripeColor }} />
        <div className="flex-1 px-5 py-4 space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.primary }}
              >
                {banner.eyebrow}
              </span>
              {banner.secondaryBadge && (
                <span
                  className="px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase"
                  style={getStatusPillStyle("info", t)}
                >
                  {banner.secondaryBadge}
                </span>
              )}
            </div>
            {banner.badgeLabel && (
              <span
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase"
                style={getStatusPillStyle(banner.badgeTone ?? "warn", t)}
              >
                {banner.badgeDot && (
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                )}
                {banner.badgeLabel}
              </span>
            )}
          </div>

          <div
            className={`flex ${
              forceMobile
                ? "flex-col gap-3"
                : "items-center justify-between gap-5"
            }`}
          >
            <div>
              <div
                className="text-[15.5px] font-bold leading-[21px]"
                style={{ color: t.ink1 }}
              >
                {banner.title}
              </div>
              {banner.description && (
                <p
                  className="text-[13px] leading-[19px] mt-1"
                  style={{ color: t.ink2 }}
                >
                  {banner.description}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
              {banner.secondaryCtaLabel && (
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => {
                    setActiveTab("collaboration");
                    setCollabTab("timeline");
                  }}
                  className="h-[36px] px-3.5 rounded-[4px] border text-[13px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                >
                  {banner.secondaryCtaLabel}
                </button>
              )}
              {banner.ctaLabel && (
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => {
                    if (banner.kind === "verification")
                      setDrawer("review-verification");
                    else if (banner.kind === "delivery-review")
                      setDrawer("review-delivery");
                    else if (banner.kind === "talent-submit")
                      setDrawer("prepare-delivery");
                  }}
                  className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  style={{ backgroundColor: t.primary, color: t.primaryText }}
                >
                  {banner.kind === "talent-submit" && (
                    <WkIcon name="upload" size={13} />
                  )}
                  <span>{banner.ctaLabel}</span>
                </button>
              )}
            </div>
          </div>

          {(banner.attachments || banner.footnote) && (
            <div
              className="pt-3 border-t flex items-center justify-between gap-3 flex-wrap text-[12px]"
              style={{ borderColor: t.washBorder }}
            >
              <div className="flex items-center gap-2 flex-wrap">
                {banner.attachments?.map((file) => (
                  <span
                    key={file}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border text-[12px] font-medium"
                    style={{
                      backgroundColor: t.surface,
                      borderColor: t.border,
                      color: t.ink1,
                    }}
                  >
                    <WkIcon name="paperclip" size={11} style={{ color: t.ink3 }} />
                    <span>{file}</span>
                  </span>
                ))}
                {banner.waitingMeta && (
                  <span style={{ color: t.ink3 }}>{banner.waitingMeta}</span>
                )}
              </div>
              {banner.footnote && (
                <span style={{ color: t.ink3 }}>{banner.footnote}</span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  /* ─── OVERVIEW TAB ───────────────────────────────────────────────── */
  const renderOverviewTab = () => (
    <div className="space-y-5">
      {renderActionBanner()}

      {/* 4-card KPI strip */}
      {item.kpis && (
        <div
          className={`grid gap-3.5 ${
            forceMobile ? "grid-cols-2" : "grid-cols-2 @[860px]:grid-cols-4"
          }`}
        >
          {item.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="p-4 rounded-[8px] border space-y-1.5"
              style={{ backgroundColor: t.surface, borderColor: t.border }}
            >
              <div
                className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ink3 }}
              >
                {kpi.label}
              </div>
              <div
                className="text-[22px] font-bold tracking-[-0.02em] tabular-nums"
                style={{
                  color:
                    kpi.valueTone === "ok"
                      ? t.okStripe
                      : kpi.valueTone === "purple"
                      ? t.primary
                      : t.ink1,
                }}
              >
                {kpi.value}
              </div>
              <div className="text-[12px]" style={{ color: t.ink3 }}>
                {kpi.sub}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Agent Work: Run Budget + People & Agents + Autonomy Policy (Screens 40, 55) */}
      {item.agentBudget && (
        <>
          <div
            className={`grid gap-4 ${
              forceMobile ? "grid-cols-1" : "grid-cols-1 @[700px]:grid-cols-2"
            }`}
          >
            {/* Run Budget Card */}
            <div
              className="p-5 rounded-[8px] border flex flex-col justify-between gap-4"
              style={{ backgroundColor: t.surface, borderColor: t.border }}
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
                    <ValeGlyph size={15} color={t.primary} />
                  </span>
                  <div>
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      RUN BUDGET
                    </div>
                    <div className="text-[14px] font-semibold" style={{ color: t.ink1 }}>
                      {item.agentBudget.subtitle}
                    </div>
                  </div>
                </div>
                <span
                  className="px-2 py-0.5 rounded-[4px] border text-[10.5px] font-semibold uppercase"
                  style={{
                    ...getStatusPillStyle(item.agentBudget.usedTone, t),
                    borderColor:
                      item.agentBudget.usedTone === "ok"
                        ? t.okBorder
                        : t.washBorder,
                  }}
                >
                  {item.agentBudget.usedLabel}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-baseline gap-2">
                  <span
                    className="text-[30px] font-bold tracking-[-0.02em] tabular-nums"
                    style={{ color: t.ink1 }}
                  >
                    {item.agentBudget.spent}
                  </span>
                  <span className="text-[14px]" style={{ color: t.ink3 }}>
                    {item.agentBudget.ceilingLabel}
                  </span>
                </div>
                <div
                  className="h-[5px] rounded-full overflow-hidden"
                  style={{ backgroundColor: t.border }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.agentBudget.percent}%`,
                      backgroundColor:
                        item.agentBudget.barTone === "ok"
                          ? t.okStripe
                          : t.primary,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span style={{ color: t.ink3 }}>
                    {item.agentBudget.remainingLabel}
                  </span>
                  <span
                    className="font-semibold tabular-nums"
                    style={{ color: t.ink1 }}
                  >
                    {item.agentBudget.remainingAmount}
                  </span>
                </div>
              </div>
            </div>

            {/* People & Agents Card */}
            <div
              className="p-5 rounded-[8px] border space-y-4"
              style={{ backgroundColor: t.surface, borderColor: t.border }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    PEOPLE &amp; AGENTS
                  </div>
                  <div
                    className="text-[15px] font-bold mt-0.5"
                    style={{ color: t.ink1 }}
                  >
                    Working on this
                  </div>
                </div>
                <WkIcon name="people" size={16} style={{ color: t.ink3 }} />
              </div>

              <div>
                {(item.parties ?? []).map((p, idx) => (
                  <div
                    key={p.name}
                    className="py-3 first:pt-0 last:pb-0 flex items-center gap-3"
                    style={{
                      borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                    }}
                  >
                    <span
                      className="w-8 h-8 rounded-[4px] border flex items-center justify-center text-[12px] font-semibold shrink-0"
                      style={
                        p.isVale
                          ? {
                              backgroundColor: t.wash,
                              borderColor: t.washBorder,
                              color: t.primary,
                            }
                          : {
                              backgroundColor: t.ground,
                              borderColor: t.border,
                              color: t.ink2,
                            }
                      }
                    >
                      {p.isVale ? <ValeGlyph size={14} color={t.primary} /> : p.initials}
                    </span>
                    <div>
                      <div className="text-[14px] font-semibold" style={{ color: t.ink1 }}>
                        {p.name}
                      </div>
                      <div className="text-[12px]" style={{ color: t.ink3 }}>
                        {p.role}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Autonomy Policy */}
          {item.autonomyPolicy && (
            <div
              className="p-5 rounded-[8px] border space-y-4"
              style={{ backgroundColor: t.surface, borderColor: t.border }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  AUTONOMY POLICY
                </span>
                <span
                  className="px-2 py-0.5 rounded-[4px] border text-[10.5px] font-semibold uppercase"
                  style={{
                    backgroundColor: t.ground,
                    borderColor: t.border,
                    color: t.ink3,
                  }}
                >
                  READ ONLY
                </span>
              </div>
              <div
                className={`grid gap-4 ${
                  forceMobile ? "grid-cols-2" : "grid-cols-2 @[820px]:grid-cols-4"
                }`}
              >
                {[
                  { k: "Work type", v: item.autonomyPolicy.workType },
                  { k: "Side-effect class", v: item.autonomyPolicy.sideEffectClass },
                  { k: "Budget ceiling", v: item.autonomyPolicy.budgetCeiling },
                  { k: "Scope", v: item.autonomyPolicy.scope },
                ].map((f) => (
                  <div key={f.k} className="space-y-1">
                    <div className="text-[12px]" style={{ color: t.ink3 }}>
                      {f.k}
                    </div>
                    <div className="text-[13.5px] font-semibold" style={{ color: t.ink1 }}>
                      {f.v}
                    </div>
                  </div>
                ))}
              </div>
              <div
                className="pt-3 border-t text-[12.5px]"
                style={{ borderColor: t.border, color: t.ink3 }}
              >
                Read-only — this policy is set where the work is configured.
              </div>
            </div>
          )}
        </>
      )}

      {/* Human Contract / Offer / Disputed 2-column grid (Screens 43, 49, 52, 65, 68) */}
      {!item.agentBudget && (
        <div
          className={`grid gap-5 items-start ${
            forceMobile ? "grid-cols-1" : "grid-cols-1 @[820px]:grid-cols-[1fr_300px]"
          }`}
        >
          {/* Left Primary Column */}
          <div className="space-y-5 min-w-0">
            {/* Agreed Scope Card */}
            {item.scopeBody && (
              <div
                className="p-5 rounded-[8px] border space-y-2.5"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  {item.scopeEyebrow ?? "AGREEMENT"}
                </div>
                <div className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                  {item.scopeHeading ?? "Agreed scope"}
                </div>
                <div
                  className="pl-3.5 border-l-2 text-[13.5px] leading-[21px]"
                  style={{ borderColor: t.primary, color: t.ink2 }}
                >
                  {item.scopeBody}
                </div>
              </div>
            )}

            {/* Assigned Packages */}
            {item.packages && item.packages.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    ASSIGNED PACKAGES
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-[4px] border text-[10.5px] font-semibold uppercase"
                    style={{
                      backgroundColor: t.wash,
                      borderColor: t.washBorder,
                      color: t.primary,
                    }}
                  >
                    {item.packages.length} PACKAGES
                  </span>
                </div>

                {item.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="p-5 rounded-[8px] border space-y-3.5"
                    style={{ backgroundColor: t.surface, borderColor: t.border }}
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-6 h-6 rounded-[4px] text-[11px] font-bold flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: t.primary,
                            color: t.primaryText,
                          }}
                        >
                          {pkg.indexLabel}
                        </span>
                        <span
                          className="text-[15px] font-bold"
                          style={{ color: t.ink1 }}
                        >
                          {pkg.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.archetype === "talent-offer" && (
                          <span
                            className="text-[14px] font-bold tabular-nums"
                            style={{ color: t.ink1 }}
                          >
                            {pkg.amount}
                          </span>
                        )}
                        <span
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase"
                          style={getStatusPillStyle(pkg.statusTone, t)}
                        >
                          {pkg.statusDot && (
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          )}
                          {pkg.statusLabel}
                        </span>
                      </div>
                    </div>

                    <p className="text-[13px] leading-[19px]" style={{ color: t.ink2 }}>
                      {pkg.description}
                    </p>

                    {(item.archetype === "contract" ||
                      item.archetype === "talent-contract") && (
                      <div
                        className={`pt-3 border-t grid gap-4 text-[12.5px] ${
                          forceMobile ? "grid-cols-1" : "grid-cols-2"
                        }`}
                        style={{ borderColor: t.border }}
                      >
                        <div>
                          <div className="font-semibold mb-1" style={{ color: t.ink1 }}>
                            Expected deliverables
                          </div>
                          <div style={{ color: t.ink2 }}>• {pkg.deliverable}</div>
                        </div>
                        <div>
                          <div className="font-semibold mb-1" style={{ color: t.ink1 }}>
                            Acceptance criteria
                          </div>
                          <div style={{ color: t.ink2 }}>• {pkg.criteria}</div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Milestones / Delivery Plan */}
            {item.packages && item.packages.length > 0 && item.archetype !== "talent-offer" && (
              <div
                className="p-5 rounded-[8px] border space-y-4"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div>
                  <div
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    MILESTONES
                  </div>
                  <div className="text-[15.5px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                    Delivery plan
                  </div>
                </div>
                <div>
                  {item.packages.map((pkg, idx) => (
                    <div
                      key={pkg.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                      style={{
                        borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                      }}
                    >
                      <div className="space-y-1.5">
                        <div className="text-[14px] font-semibold" style={{ color: t.ink1 }}>
                          {pkg.title}
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase"
                            style={getStatusPillStyle(pkg.statusTone, t)}
                          >
                            {pkg.statusDot && (
                              <span className="w-1.5 h-1.5 rounded-full bg-current" />
                            )}
                            {pkg.statusLabel.replace(" · ON HOLD", "")}
                          </span>
                          {pkg.dueLabel && (
                            <span className="text-[12px]" style={{ color: t.ink3 }}>
                              {pkg.dueLabel}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right tabular-nums shrink-0">
                        <div className="text-[14px] font-bold" style={{ color: t.ink1 }}>
                          {pkg.amount}
                        </div>
                        <div className="text-[12px]" style={{ color: t.ink3 }}>
                          {pkg.amountSub}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Legacy Archive Card (Screens 43, 65) */}
            {item.hasLegacyArchive && (
              <div
                className="p-5 rounded-[8px] border space-y-3.5"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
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
                      <WkIcon name="archive" size={15} />
                    </span>
                    <div>
                      <div
                        className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                        style={{ color: t.ink3 }}
                      >
                        LEGACY ARCHIVE
                      </div>
                      <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                        Earlier Delivery Hub records
                      </div>
                    </div>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded-[4px] border text-[10.5px] font-semibold uppercase"
                    style={{
                      backgroundColor: t.ground,
                      borderColor: t.border,
                      color: t.ink3,
                    }}
                  >
                    READ ONLY
                  </span>
                </div>
                <p className="text-[12.5px] leading-[19px]" style={{ color: t.ink2 }}>
                  Project-wide history is preserved here as read-only evidence. These task cards are not approved Work Plan items, and file records are not canonical message attachments.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="px-3.5 py-2.5 rounded-[4px] border text-[12.5px] flex items-center gap-2"
                    style={{ backgroundColor: t.ground, borderColor: t.border, color: t.ink2 }}
                  >
                    <WkIcon name="list-ul" size={13} />
                    <strong style={{ color: t.ink1 }}>0</strong> task records
                  </div>
                  <div
                    className="px-3.5 py-2.5 rounded-[4px] border text-[12.5px] flex items-center gap-2"
                    style={{ backgroundColor: t.ground, borderColor: t.border, color: t.ink2 }}
                  >
                    <WkIcon name="file-earmark" size={13} />
                    <strong style={{ color: t.ink1 }}>0</strong> project files
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar Column */}
          <div className="space-y-4">
            {/* Parties */}
            {item.parties && (
              <div
                className="p-4 rounded-[8px] border space-y-3"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      PEOPLE
                    </div>
                    <div className="text-[14.5px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                      Parties to this contract
                    </div>
                  </div>
                  <WkIcon name="people" size={15} style={{ color: t.ink3 }} />
                </div>
                <div>
                  {item.parties.map((p, idx) => (
                    <div
                      key={p.name}
                      className="py-2.5 first:pt-0 last:pb-0 flex items-center gap-3"
                      style={{
                        borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                      }}
                    >
                      <span
                        className="w-8 h-8 rounded-[4px] border flex items-center justify-center text-[12px] font-semibold shrink-0"
                        style={{
                          backgroundColor: t.ground,
                          borderColor: t.border,
                          color: t.ink2,
                        }}
                      >
                        {p.initials}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-semibold truncate" style={{ color: t.ink1 }}>
                          {p.name}
                        </div>
                        <div className="text-[12px]" style={{ color: t.ink3 }}>
                          {p.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Agreement Record */}
            {item.hasAgreementRecord && (
              <div
                className="p-4 rounded-[8px] border space-y-3"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className="w-8 h-8 rounded-[4px] border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: t.wash,
                      borderColor: t.washBorder,
                      color: t.primary,
                    }}
                  >
                    <WkIcon name="file-text" size={14} />
                  </span>
                  <div>
                    <div
                      className="text-[10px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      AGREEMENT RECORD
                    </div>
                    <div className="text-[13.5px] font-bold" style={{ color: t.ink1 }}>
                      Terms captured at acceptance
                    </div>
                  </div>
                </div>
                <p className="text-[12px] leading-[18px]" style={{ color: t.ink3 }}>
                  Private, immutable evidence for this exact contract — not a live offer preview.
                </p>
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => onActionNotice("Downloading immutable contract PDF record...")}
                  className="h-[34px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                >
                  <WkIcon name="download" size={12} />
                  <span>Download PDF</span>
                </button>
              </div>
            )}

            {/* Money Summary */}
            {item.moneySummary && (
              <div
                className="p-4 rounded-[8px] border space-y-3"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  {item.moneySummary.heading}
                </div>
                <div className="space-y-2.5 text-[13px]">
                  {item.moneySummary.rows.map((r) => (
                    <div key={r.label} className="flex items-center justify-between gap-2">
                      <span style={{ color: t.ink3 }}>{r.label}</span>
                      <span
                        className="font-bold tabular-nums"
                        style={{ color: r.valueTone === "ok" ? t.okStripe : t.ink1 }}
                      >
                        {r.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Active Dispute Full Case Record (Screen 49) */}
      {item.disputeCase && (
        <div
          className="p-5 rounded-[8px] border space-y-4"
          style={{ backgroundColor: t.surface, borderColor: t.border }}
        >
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <span
                className="w-9 h-9 rounded-[4px] border flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: t.warnBg,
                  borderColor: t.warnBannerBorder,
                  color: t.warnInk,
                }}
              >
                <WkIcon name="shield-exclamation" size={16} />
              </span>
              <div>
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  ACTIVE DISPUTE · {item.disputeCase.caseId}
                </div>
                <div className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                  {item.disputeCase.title}
                </div>
              </div>
            </div>
            <span
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase"
              style={getStatusPillStyle("warn", t)}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              {item.disputeCase.statusLabel}
            </span>
          </div>

          <p className="text-[13px]" style={{ color: t.ink2 }}>
            Money, approval, and completion actions are held until this case reaches a recorded outcome.
          </p>

          <div
            className={`grid gap-3 ${forceMobile ? "grid-cols-1" : "grid-cols-3"}`}
          >
            {[
              { icon: "clock" as const, k: "Work posture", v: item.disputeCase.workPosture },
              { icon: "alert-triangle" as const, k: "Priority", v: item.disputeCase.priority },
              { icon: "calendar" as const, k: "Opened", v: item.disputeCase.openedAt },
            ].map((meta) => (
              <div
                key={meta.k}
                className="p-3 rounded-[6px] border flex items-center gap-2.5"
                style={{ backgroundColor: t.ground, borderColor: t.border }}
              >
                <WkIcon name={meta.icon} size={14} style={{ color: t.ink3 }} />
                <div>
                  <div className="text-[11px]" style={{ color: t.ink3 }}>
                    {meta.k}
                  </div>
                  <div className="text-[13px] font-semibold" style={{ color: t.ink1 }}>
                    {meta.v}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="px-3.5 py-2.5 rounded-[6px] border text-[12.5px] flex items-center gap-2"
            style={{ backgroundColor: t.wash, borderColor: t.washBorder, color: t.ink2 }}
          >
            <WkIcon name="lock" size={13} style={{ color: t.primary }} />
            <span>
              <strong style={{ color: t.ink1 }}>Case record · read only</strong> — Case actions are unavailable until this Work relationship includes an exact dispute capability.
            </span>
          </div>

          <div
            className={`grid gap-4 pt-1 ${forceMobile ? "grid-cols-1" : "grid-cols-2"}`}
          >
            <div className="space-y-2">
              <div className="text-[13px] font-semibold flex items-center gap-1.5" style={{ color: t.ink1 }}>
                <WkIcon name="chat" size={13} style={{ color: t.primary }} />
                <span>Case conversation</span>
              </div>
              <div
                className="p-3.5 rounded-[6px] border space-y-1.5"
                style={{ backgroundColor: t.ground, borderColor: t.border }}
              >
                <div className="flex items-center justify-between text-[12px]">
                  <strong style={{ color: t.ink1 }}>{item.disputeCase.conversationSender}</strong>
                  <span style={{ color: t.ink3 }}>{item.disputeCase.conversationTime}</span>
                </div>
                <p className="text-[13px] leading-[19px]" style={{ color: t.ink2 }}>
                  {item.disputeCase.conversationBody}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[13px] font-semibold flex items-center gap-1.5" style={{ color: t.ink1 }}>
                <WkIcon name="check-circle" size={13} style={{ color: t.primary }} />
                <span>Resolution</span>
              </div>
              <div
                className="p-3.5 rounded-[6px] border space-y-1.5"
                style={{ backgroundColor: t.ground, borderColor: t.border }}
              >
                <div className="flex items-center justify-between">
                  <strong className="text-[12.5px]" style={{ color: t.ink1 }}>
                    Resolution proposal
                  </strong>
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase"
                    style={getStatusPillStyle("warn", t)}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    PENDING
                  </span>
                </div>
                <p className="text-[13px] leading-[19px]" style={{ color: t.ink2 }}>
                  {item.disputeCase.resolutionText}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contract Support Footer (Screens 43, 45, 46, 47, 48) */}
      {item.hasContractSupport && (
        <div
          className="p-5 rounded-[8px] border flex items-center justify-between gap-4 flex-wrap"
          style={{ backgroundColor: t.surface, borderColor: t.border }}
        >
          <div>
            <div
              className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.ink3 }}
            >
              CONTRACT SUPPORT
            </div>
            <div className="text-[14.5px] font-bold mt-0.5" style={{ color: t.ink1 }}>
              Something not right?
            </div>
            <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
              Start here when the work conversation cannot resolve an issue. Opening a case holds money, approval, and completion actions.
            </p>
          </div>
          <button
            type="button"
            disabled={!interactive}
            onClick={() => onActionNotice("Dispute intake safeguarded — requires active contract issue")}
            className="h-[36px] px-3.5 rounded-[4px] border text-[13px] font-medium inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            style={{
              backgroundColor: t.surface,
              borderColor: t.dangerBorder,
              color: t.dangerInk,
            }}
          >
            <WkIcon name="alert-triangle" size={13} />
            <span>Raise a dispute</span>
          </button>
        </div>
      )}
    </div>
  );

  /* ─── PLAN TAB (Screens 59, 62, 63, 64 — Project Contract) ────────── */
  const renderPlanTab = () => (
    <div className="space-y-5">
      {/* Preparation Header + 2-Step Rail */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div
            className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
            style={{ color: t.ink3 }}
          >
            PREPARATION
          </div>
          <h2 className="text-[18px] font-bold mt-0.5" style={{ color: t.ink1 }}>
            From brief to assignment
          </h2>
        </div>

        <div className="flex items-center gap-3 text-[12.5px]">
          <button
            type="button"
            onClick={() => setSpecExpanded(true)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <span
              className="w-6 h-6 rounded-[4px] border flex items-center justify-center text-[11px] font-bold"
              style={{
                backgroundColor: t.okBg,
                borderColor: t.okBorder,
                color: t.okInk,
              }}
            >
              1
            </span>
            <span className="font-medium" style={{ color: t.okInk }}>
              Specification
            </span>
          </button>
          <span className="w-8 h-[1px]" style={{ backgroundColor: t.borderStrong }} />
          <div className="flex items-center gap-2">
            <span
              className="w-6 h-6 rounded-[4px] flex items-center justify-center text-[11px] font-bold"
              style={{ backgroundColor: t.primary, color: t.primaryText }}
            >
              2
            </span>
            <span className="font-semibold" style={{ color: t.ink1 }}>
              Work plan
            </span>
          </div>
        </div>
      </div>

      {/* Main Contract Plan Card */}
      <div
        className="p-5 rounded-[8px] border space-y-5"
        style={{ backgroundColor: t.surface, borderColor: t.border }}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div
              className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.ink3 }}
            >
              CONTRACT PLAN
            </div>
            <div className="text-[17px] font-bold mt-0.5" style={{ color: t.ink1 }}>
              1 assigned package
            </div>
          </div>
          <span
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase"
            style={getStatusPillStyle("ok", t)}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            APPROVED
          </span>
        </div>

        <div
          className="px-3.5 py-2.5 rounded-[6px] border flex items-center gap-2 text-[13px] font-medium"
          style={{
            backgroundColor: t.okBg,
            borderColor: t.okBorder,
            color: t.okInk,
          }}
        >
          <WkIcon name="check-circle" size={14} />
          <span>Only the approved packages assigned to this contract are shown.</span>
        </div>

        {/* Work Item 1 */}
        <div className="space-y-3">
          <div>
            <div
              className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.ink3 }}
            >
              WORK ITEM 1
            </div>
            <div className="text-[16px] font-bold mt-0.5" style={{ color: t.ink1 }}>
              Player Registration and Avatar Rendering Engine
            </div>
            <p className="text-[13px] leading-[20px] mt-1" style={{ color: t.ink2 }}>
              Mobile users can register and generate realistic, low-data avatars from face and personality captures, establishing the foundational user profiles for tournament participation.
            </p>
          </div>

          <div
            className={`grid gap-3.5 ${forceMobile ? "grid-cols-1" : "grid-cols-2"}`}
          >
            <div
              className="p-4 rounded-[6px] border space-y-1.5"
              style={{ backgroundColor: t.ground, borderColor: t.border }}
            >
              <div
                className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ink3 }}
              >
                DELIVERABLES
              </div>
              <p className="text-[13px] leading-[19px]" style={{ color: t.ink1 }}>
                • Mobile registration module with face/personality capture and low-data avatar rendering for iOS and Android
              </p>
            </div>
            <div
              className="p-4 rounded-[6px] border space-y-1.5"
              style={{ backgroundColor: t.ground, borderColor: t.border }}
            >
              <div
                className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ink3 }}
              >
                ACCEPTANCE
              </div>
              <p className="text-[13px] leading-[19px]" style={{ color: t.ink1 }}>
                • New users complete registration with face and personality capture on mobile within acceptable data limits
                <br />• App runs on iOS and Android with acceptable latency and meets minimal data consumption target
              </p>
            </div>
            <div
              className="p-4 rounded-[6px] border space-y-1"
              style={{ backgroundColor: t.ground, borderColor: t.border }}
            >
              <div
                className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ink3 }}
              >
                DEPENDS ON
              </div>
              <div className="text-[13.5px] font-semibold" style={{ color: t.ink1 }}>
                No prerequisite
              </div>
              <p className="text-[12.5px]" style={{ color: t.ink3 }}>
                This package can begin immediately without blocking dependencies.
              </p>
            </div>
            <div
              className="p-4 rounded-[6px] border space-y-1.5"
              style={{ backgroundColor: t.ground, borderColor: t.border }}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  EXECUTOR RECOMMENDATION
                </span>
                <span
                  className="px-2 py-0.5 rounded-[4px] border text-[9.5px] font-semibold uppercase"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.border,
                    color: t.ink2,
                  }}
                >
                  HUMAN · AVAILABILITY NOT EVALUATED
                </span>
              </div>
              <p className="text-[12.5px] leading-[19px]" style={{ color: t.ink2 }}>
                A single accountable mobile engineer can implement the face capture and avatar rendering module within the constrained timeline.
              </p>
            </div>
          </div>
        </div>

        {/* Context notice */}
        <div
          className="px-4 py-3 rounded-[6px] border flex items-center justify-between gap-3 flex-wrap text-[12.5px]"
          style={{ backgroundColor: t.ground, borderColor: t.border, color: t.ink2 }}
        >
          <div className="flex items-center gap-2">
            <WkIcon name="info-circle" size={14} style={{ color: t.ink3 }} />
            <span>
              The exact approved project context is preserved. Package records remain immutable; no different Specification was substituted.
            </span>
          </div>
          <button
            type="button"
            onClick={() => onActionNotice("Approved Specification Rev 2 verified")}
            className="h-[32px] px-3 rounded-[4px] border text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            style={{
              backgroundColor: t.surface,
              borderColor: t.borderStrong,
              color: t.ink1,
            }}
          >
            <WkIcon name="refresh" size={12} />
            <span>Reload approved context</span>
          </button>
        </div>

        {/* Plan a change to an assigned package (Screen 59 & 63) */}
        <div
          className="pt-4 border-t space-y-3"
          style={{ borderColor: t.border }}
        >
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                Plan a change to an assigned package
              </div>
              <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                Each proposal stays tied to one exact contract package. Your current scope remains in force.
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPrivatePlanOpen((v) => !v)}
              className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: t.wash,
                borderColor: t.washBorder,
                color: t.primary,
              }}
            >
              <WkIcon name="pencil" size={12} />
              <span>Propose a package upgrade</span>
            </button>
          </div>

          {privatePlanOpen && (
            <div
              className="rounded-[8px] border flex overflow-hidden"
              style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
            >
              <span className="w-[4px] shrink-0" style={{ backgroundColor: t.primary }} />
              <div className="flex-1 p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em] flex items-center gap-1.5"
                      style={{ color: t.primary }}
                    >
                      <WkIcon name="lock" size={11} />
                      <span>PRIVATE PLANNING · PLAYER REGISTRATION AND AVATAR RENDERING ENGINE</span>
                    </div>
                    <div className="text-[15px] font-bold mt-1" style={{ color: t.ink1 }}>
                      Change this package
                    </div>
                    <p className="text-[12.5px] mt-0.5" style={{ color: t.ink2 }}>
                      Compare this exact assigned package with a proposed upgrade. Saving keeps it private; it does not notify the executor, change accepted terms, or move money.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPrivatePlanOpen(false)}
                    className="h-[30px] px-2.5 rounded-[4px] border text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer shrink-0"
                    style={{
                      backgroundColor: t.surface,
                      borderColor: t.borderStrong,
                      color: t.ink1,
                    }}
                  >
                    <WkIcon name="x" size={13} />
                    <span>Close</span>
                  </button>
                </div>

                <div
                  className="p-3.5 rounded-[6px] border flex items-center justify-between gap-3 flex-wrap"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-8 h-8 rounded-[4px] border flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: t.warnBg,
                        borderColor: t.warnBannerBorder,
                        color: t.warnInk,
                      }}
                    >
                      <WkIcon name="alert-triangle" size={14} />
                    </span>
                    <div>
                      <div className="text-[13px] font-semibold" style={{ color: t.ink1 }}>
                        This package cannot be safely compared right now.
                      </div>
                      <div className="text-[12px]" style={{ color: t.ink3 }}>
                        Its route, offer, or approved source may be incomplete or changed. No draft was created.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onActionNotice("Retrying private package comparison...")}
                    className="h-[32px] px-3 rounded-[4px] border text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: t.surface,
                      borderColor: t.borderStrong,
                      color: t.ink1,
                    }}
                  >
                    <WkIcon name="refresh" size={12} />
                    <span>Try again</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Previous Stages / Specification Rev 2 Accordion (Screens 62 & 64) */}
      <div
        className="rounded-[8px] border overflow-hidden"
        style={{ backgroundColor: t.surface, borderColor: t.border }}
      >
        <button
          type="button"
          onClick={() => setSpecExpanded((v) => !v)}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
        >
          <div>
            <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
              Previous stages
            </div>
            <div className="text-[12.5px]" style={{ color: t.ink3 }}>
              Approved source documents remain available for reference.
            </div>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <span
              className="px-2 py-0.5 rounded-[4px] border text-[10.5px] font-semibold uppercase"
              style={{
                backgroundColor: t.ground,
                borderColor: t.border,
                color: t.ink2,
              }}
            >
              1 DOCUMENT
            </span>
            <WkIcon
              name={specExpanded ? "chevron-up" : "chevron-down"}
              size={14}
              style={{ color: t.ink3 }}
            />
          </div>
        </button>

        {specExpanded && (
          <div
            className="px-5 pb-5 pt-4 border-t space-y-4"
            style={{ borderColor: t.border }}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  SPECIFICATION
                </div>
                <div className="text-[16px] font-bold" style={{ color: t.ink1 }}>
                  Approved revision 2
                </div>
              </div>
              <span
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase"
                style={getStatusPillStyle("ok", t)}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                APPROVED
              </span>
            </div>

            <div
              className="px-3.5 py-2.5 rounded-[6px] border flex items-center gap-2 text-[12.5px] font-medium"
              style={{
                backgroundColor: t.okBg,
                borderColor: t.okBorder,
                color: t.okInk,
              }}
            >
              <WkIcon name="lock" size={13} />
              <span>This revision is approved and immutable.</span>
            </div>

            <div className="space-y-1">
              <div
                className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ink3 }}
              >
                PURPOSE
              </div>
              <div className="text-[15px] font-bold" style={{ color: t.ink1 }}>
                Build a gaming tournament application
              </div>
              <p className="text-[13px]" style={{ color: t.ink2 }}>
                Problem: Existing tournament platforms are web-first, impersonal, data-heavy, and lack accessible prize structures for mobile-first international gamers.
              </p>
            </div>

            <div
              className={`grid gap-3 ${forceMobile ? "grid-cols-1" : "grid-cols-2"}`}
            >
              <div
                className="p-3.5 rounded-[6px] border space-y-1"
                style={{ backgroundColor: t.ground, borderColor: t.border }}
              >
                <div className="text-[10.5px] font-semibold uppercase" style={{ color: t.ink3 }}>
                  FOR
                </div>
                <div className="text-[13px]" style={{ color: t.ink1 }}>
                  • Gamers and international leagues
                </div>
              </div>
              <div
                className="p-3.5 rounded-[6px] border space-y-1"
                style={{ backgroundColor: t.ground, borderColor: t.border }}
              >
                <div className="text-[10.5px] font-semibold uppercase" style={{ color: t.ink3 }}>
                  INCLUDED SCOPE
                </div>
                <div className="text-[13px]" style={{ color: t.ink1 }}>
                  • MVP (3mo): registration w/ face capture, tournament creation, brackets, score reporting, USD prize leaderboard, iOS/Android
                </div>
              </div>
            </div>

            {/* Question History Yellow Callout */}
            <div
              className="rounded-[6px] border flex overflow-hidden"
              style={{
                backgroundColor: t.warnBannerBg,
                borderColor: t.warnBannerBorder,
              }}
            >
              <span className="w-[3px] shrink-0" style={{ backgroundColor: t.warnStripe }} />
              <div className="p-3.5 space-y-1">
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.warnInk }}
                >
                  QUESTION HISTORY
                </div>
                <p className="text-[12.5px]" style={{ color: t.ink1 }}>
                  • In scope: Should &ldquo;MVP (3mo): registration w/ face capture, tournament creation, brackets, score reporting, USD prize leaderboard, iOS/Android&rdquo; be included in or excluded from scope? (Included in scope)
                </p>
              </div>
            </div>

            {/* Additional Specification Details Expandable (Screen 64) */}
            <div
              className="rounded-[6px] border overflow-hidden"
              style={{ borderColor: t.border }}
            >
              <button
                type="button"
                onClick={() => setAdditionalSpecOpen((v) => !v)}
                className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer"
                style={{ backgroundColor: t.ground }}
              >
                <span className="text-[13px] font-semibold flex items-center gap-2" style={{ color: t.ink1 }}>
                  <WkIcon
                    name={additionalSpecOpen ? "chevron-down" : "chevron-right"}
                    size={12}
                  />
                  <span>Additional specification details</span>
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase"
                  style={getStatusPillStyle("ok", t)}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  REVISION 2 · IMMUTABLE
                </span>
              </button>

              {additionalSpecOpen && (
                <div
                  className={`p-4 border-t grid gap-3.5 ${
                    forceMobile ? "grid-cols-1" : "grid-cols-2"
                  }`}
                  style={{ borderColor: t.border }}
                >
                  <div
                    className="p-3.5 rounded-[6px] border space-y-2"
                    style={{ backgroundColor: t.ground, borderColor: t.border }}
                  >
                    <div className="text-[10.5px] font-semibold uppercase" style={{ color: t.ink3 }}>
                      WORKFLOWS
                    </div>
                    <p className="text-[12.5px]" style={{ color: t.ink2 }}>
                      Organizers and verified users create tournaments in single-elimination or round-robin formats; players register with face capture and join brackets.
                    </p>
                    <div className="flex items-center gap-1.5 flex-wrap text-[10.5px] font-semibold">
                      {["1. CREATE TOURNAMENT", "2. FACE CAPTURE", "3. JOIN BRACKETS"].map(
                        (st, idx) => (
                          <React.Fragment key={st}>
                            <span
                              className="px-2 py-0.5 rounded-[4px] border"
                              style={{
                                backgroundColor: t.wash,
                                borderColor: t.washBorder,
                                color: t.primary,
                              }}
                            >
                              {st}
                            </span>
                            {idx < 2 && <span style={{ color: t.ink3 }}>→</span>}
                          </React.Fragment>
                        )
                      )}
                    </div>
                  </div>

                  <div
                    className="p-3.5 rounded-[6px] border space-y-2"
                    style={{ backgroundColor: t.ground, borderColor: t.border }}
                  >
                    <div className="text-[10.5px] font-semibold uppercase" style={{ color: t.ink3 }}>
                      FUNCTIONAL REQUIREMENTS
                    </div>
                    <div className="space-y-1.5 text-[12.5px]">
                      {[
                        "Capture and record tournament-related data",
                        "Face & personality capture with minimal data usage",
                        "USD prize leaderboard ranked at top of tables",
                      ].map((req) => (
                        <div key={req} className="flex items-center justify-between gap-2">
                          <span style={{ color: t.ink1 }}>• {req}</span>
                          <span
                            className="px-1.5 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase shrink-0"
                            style={getStatusPillStyle("info", t)}
                          >
                            MUST
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  /* ─── COLLABORATION TAB (Messages / Deliveries / Timeline) ────────── */
  const renderCollaborationTab = () => {
    const stageColumns: Array<{
      stage: DeliveryStage;
      num: string;
      title: string;
      sub: string;
      icon: "box" | "clock" | "file-text" | "check-circle";
      topColor: string;
    }> = [
      {
        stage: "planned",
        num: "01",
        title: "Planned",
        sub: "Not yet submitted",
        icon: "box",
        topColor: t.borderStrong,
      },
      {
        stage: "in-progress",
        num: "02",
        title: "In progress",
        sub: "Work is underway",
        icon: "clock",
        topColor: t.infoStripe,
      },
      {
        stage: "in-review",
        num: "03",
        title: "In review",
        sub: "Waiting for a decision",
        icon: "file-text",
        topColor: t.warnStripe,
      },
      {
        stage: "complete",
        num: "04",
        title: "Complete",
        sub: "Accepted or released",
        icon: "check-circle",
        topColor: t.okStripe,
      },
    ];

    const pkgs = item.packages ?? [];
    const completeCount = pkgs.filter((p) => p.stage === "complete").length;
    const inReviewCount = pkgs.filter((p) => p.stage === "in-review").length;
    const openCount = pkgs.filter(
      (p) => p.stage === "planned" || p.stage === "in-progress"
    ).length;

    const activeChannel =
      item.channels.find((c) => c.id === selectedChannelId) ?? item.channels[0];

    return (
      <div className="space-y-5">
        {item.archetype !== "project-contract" &&
          item.archetype !== "talent-contract" &&
          renderActionBanner()}

        {/* Sub-tab switcher + Title */}
        <div
          className={`flex ${
            forceMobile
              ? "flex-col gap-3"
              : "items-center justify-between gap-4 flex-wrap"
          }`}
        >
          <div
            className="inline-flex items-center p-1 rounded-[6px] border self-start"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            {(
              [
                { id: "messages", label: "Messages", icon: "chat" as const },
                { id: "deliveries", label: "Deliveries", icon: "box" as const },
                { id: "timeline", label: "Timeline", icon: "clock" as const },
              ] as const
            ).map((sub) => {
              const active = collabTab === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  disabled={!interactive}
                  onClick={() => setCollabTab(sub.id)}
                  className="px-3 py-1.5 rounded-[4px] text-[13px] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? t.wash : "transparent",
                    border: active ? `1px solid ${t.washBorder}` : "1px solid transparent",
                    color: active ? t.primary : t.ink2,
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  <WkIcon name={sub.icon} size={13} />
                  <span>{sub.label}</span>
                </button>
              );
            })}
          </div>

          <div>
            <div className="text-[16px] font-bold" style={{ color: t.ink1 }}>
              {collabTab === "messages"
                ? "Messages"
                : collabTab === "deliveries"
                ? "Deliveries"
                : "Timeline"}
            </div>
            <div className="text-[12.5px]" style={{ color: t.ink3 }}>
              {collabTab === "messages"
                ? "Human and Vale conversation sources."
                : collabTab === "deliveries"
                ? "Submissions, evidence, and review rounds."
                : "Recorded lifecycle and system events."}
            </div>
          </div>
        </div>

        {/* ── SUBTAB: MESSAGES (Screens 45, 57, 60, 61) ── */}
        {collabTab === "messages" && (
          <div
            className={`rounded-[8px] border overflow-hidden grid ${
              forceMobile ? "grid-cols-1" : "grid-cols-1 @[760px]:grid-cols-[260px_1fr]"
            }`}
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            {/* Left Channels Rail */}
            <div
              className={`p-4 space-y-4 ${
                forceMobile ? "border-b" : "border-b @[760px]:border-b-0 @[760px]:border-r"
              }`}
              style={{ backgroundColor: t.ground, borderColor: t.border }}
            >
              <div>
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  CHANNELS
                </div>
                <div className="text-[12px] mt-1" style={{ color: t.ink3 }}>
                  Conversations available for this Work item.
                </div>
              </div>

              {(["GENERAL", "ADVISORY"] as const).map((group) => {
                const groupChannels = item.channels.filter((c) => c.group === group);
                if (groupChannels.length === 0) return null;
                return (
                  <div key={group} className="space-y-2">
                    <div
                      className="text-[10px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      {group}
                    </div>
                    {groupChannels.map((ch) => {
                      const active = ch.id === activeChannel?.id;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => setSelectedChannelId(ch.id)}
                          className="w-full p-3 rounded-[6px] border text-left flex items-start gap-2.5 cursor-pointer transition-colors"
                          style={{
                            backgroundColor: active ? t.wash : t.surface,
                            borderColor: active ? t.washBorder : t.border,
                          }}
                        >
                          {ch.kind === "vale" ? (
                            <ValeGlyph size={14} color={t.primary} />
                          ) : (
                            <WkIcon
                              name="chat"
                              size={14}
                              style={{ color: active ? t.primary : t.ink3 }}
                              className="mt-0.5"
                            />
                          )}
                          <div className="min-w-0">
                            <div
                              className="text-[13px] font-semibold truncate"
                              style={{ color: t.ink1 }}
                            >
                              {ch.title}
                            </div>
                            <div
                              className="text-[11.5px] truncate"
                              style={{ color: t.ink3 }}
                            >
                              {ch.subtitle}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* Right Conversation Pane */}
            <div className="min-h-[380px] flex flex-col">
              {/* Case A: Vale Advisory Channel (Screens 60 & 61) */}
              {activeChannel?.kind === "vale" && item.valeDiscovery ? (
                <div className="flex-1 flex flex-col">
                  <div
                    className="px-5 py-3.5 border-b flex items-center justify-between gap-2 flex-wrap"
                    style={{ borderColor: t.border }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-8 h-8 rounded-[4px] border flex items-center justify-center"
                        style={{
                          backgroundColor: t.wash,
                          borderColor: t.washBorder,
                          color: t.primary,
                        }}
                      >
                        <ValeGlyph size={14} color={t.primary} />
                      </span>
                      <div>
                        <div className="text-[14px] font-bold" style={{ color: t.ink1 }}>
                          Vale advisory
                        </div>
                        <div className="text-[12px]" style={{ color: t.ink3 }}>
                          Authorized project owner
                        </div>
                      </div>
                    </div>
                    <span
                      className="px-2 py-0.5 rounded-[4px] border text-[10px] font-semibold uppercase"
                      style={{
                        backgroundColor: t.ground,
                        borderColor: t.border,
                        color: t.ink3,
                      }}
                    >
                      READ ONLY
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div>
                        <div className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                          How this Work started
                        </div>
                        <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                          The owner&apos;s recorded Discovery conversation, preserved as read-only context.
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowValeHistory((v) => !v)}
                        className="h-[34px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.borderStrong,
                          color: t.ink1,
                        }}
                      >
                        <WkIcon name={showValeHistory ? "eye-slash" : "eye"} size={13} />
                        <span>{showValeHistory ? "Hide history" : "Show history"}</span>
                      </button>
                    </div>

                    {showValeHistory && (
                      <div
                        className="p-4 rounded-[8px] border space-y-4"
                        style={{ backgroundColor: t.ground, borderColor: t.border }}
                      >
                        <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.06em]">
                          <span className="font-semibold" style={{ color: t.ink3 }}>
                            DISCOVERY HISTORY
                          </span>
                          <span style={{ color: t.ink3 }}>Recorded context · read only</span>
                        </div>

                        {item.valeDiscovery.map((entry, idx) => (
                          <div
                            key={idx}
                            className={`flex gap-2.5 ${
                              entry.sender === "Project owner"
                                ? "justify-end"
                                : "justify-start"
                            }`}
                          >
                            {entry.sender === "Vale" && (
                              <span
                                className="w-7 h-7 rounded-[4px] border flex items-center justify-center shrink-0"
                                style={{
                                  backgroundColor: t.wash,
                                  borderColor: t.washBorder,
                                  color: t.primary,
                                }}
                              >
                                <ValeGlyph size={12} color={t.primary} />
                              </span>
                            )}
                            <div
                              className="max-w-[85%] p-3.5 rounded-[6px] border space-y-2 text-[13px] leading-[19px]"
                              style={
                                entry.sender === "Project owner"
                                  ? {
                                      backgroundColor: t.wash,
                                      borderColor: t.washBorder,
                                      color: t.ink1,
                                    }
                                  : {
                                      backgroundColor: t.surface,
                                      borderColor: t.border,
                                      color: t.ink1,
                                    }
                              }
                            >
                              <div
                                className="text-[11.5px] font-semibold"
                                style={{ color: t.primary }}
                              >
                                {entry.sender}
                              </div>
                              <p>{entry.body}</p>
                              {entry.bullets && (
                                <ul className="space-y-0.5 pl-1" style={{ color: t.ink2 }}>
                                  {entry.bullets.map((b) => (
                                    <li key={b}>• {b}</li>
                                  ))}
                                </ul>
                              )}
                              {entry.questions && (
                                <div className="pt-1 space-y-1" style={{ color: t.ink2 }}>
                                  <div className="font-medium" style={{ color: t.ink1 }}>
                                    To flesh this out into a solid project brief, I have some clarifying questions:
                                  </div>
                                  {entry.questions.map((q) => (
                                    <div key={q}>{q}</div>
                                  ))}
                                </div>
                              )}
                            </div>
                            {entry.sender === "Project owner" && (
                              <span
                                className="w-7 h-7 rounded-[4px] border flex items-center justify-center text-[11px] font-semibold shrink-0"
                                style={{
                                  backgroundColor: t.wash,
                                  borderColor: t.washBorder,
                                  color: t.primary,
                                }}
                              >
                                P
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : messages.length > 0 ? (
                /* Case B: Active Message Thread + Reply Composer (Screen 57) */
                <div className="flex-1 flex flex-col">
                  <div
                    className="px-5 py-3.5 border-b flex items-center justify-between gap-2"
                    style={{ borderColor: t.border }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-8 h-8 rounded-[4px] border flex items-center justify-center"
                        style={{
                          backgroundColor: t.wash,
                          borderColor: t.washBorder,
                          color: t.primary,
                        }}
                      >
                        <WkIcon name="chat" size={14} />
                      </span>
                      <div>
                        <div className="text-[14px] font-bold" style={{ color: t.ink1 }}>
                          Client and worker
                        </div>
                        <div className="text-[12px]" style={{ color: t.ink3 }}>
                          Employer and offer participant
                        </div>
                      </div>
                    </div>
                    <span
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase"
                      style={getStatusPillStyle("ok", t)}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      VERIFIED HISTORY
                    </span>
                  </div>

                  <div className="flex-1 p-5 space-y-4">
                    <div className="text-center text-[11.5px]" style={{ color: t.ink3 }}>
                      Sun, Nov 29, 2026
                    </div>

                    {messages.map((m) => (
                      <div key={m.id} className="flex items-start gap-3">
                        <span
                          className="w-8 h-8 rounded-[4px] border flex items-center justify-center text-[11px] font-semibold shrink-0 mt-0.5"
                          style={
                            m.isSelf
                              ? {
                                  backgroundColor: t.wash,
                                  borderColor: t.washBorder,
                                  color: t.primary,
                                }
                              : {
                                  backgroundColor: t.ground,
                                  borderColor: t.border,
                                  color: t.ink2,
                                }
                          }
                        >
                          {m.initials}
                        </span>
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-2">
                              <span
                                className="text-[13.5px] font-semibold"
                                style={{ color: t.ink1 }}
                              >
                                {m.sender}
                              </span>
                              <span
                                className="px-1.5 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase"
                                style={
                                  m.isSelf
                                    ? getStatusPillStyle("purple", t)
                                    : getStatusPillStyle("neutral", t)
                                }
                              >
                                {m.roleTag}
                              </span>
                            </div>
                            <span className="text-[11.5px]" style={{ color: t.ink3 }}>
                              {m.timestamp}
                            </span>
                          </div>

                          <div
                            className="p-3.5 rounded-[6px] border space-y-2.5 text-[13.5px] leading-[20px]"
                            style={{
                              backgroundColor: m.isSelf ? t.wash : t.surface,
                              borderColor: m.isSelf ? t.washBorder : t.border,
                              color: t.ink1,
                            }}
                          >
                            {m.replyTo && (
                              <div
                                className="p-2.5 rounded-[4px] border-l-2 text-[12px]"
                                style={{
                                  backgroundColor: t.surface,
                                  borderColor: t.primary,
                                }}
                              >
                                <div className="font-semibold" style={{ color: t.primary }}>
                                  ↩ {m.replyTo.sender} · {m.replyTo.timestamp}
                                </div>
                                <div className="truncate mt-0.5" style={{ color: t.ink3 }}>
                                  {m.replyTo.excerpt}
                                </div>
                              </div>
                            )}
                            <p>{m.body}</p>
                          </div>

                          <button
                            type="button"
                            onClick={() => setReplyingTo(m)}
                            className="text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
                            style={{
                              color: replyingTo?.id === m.id ? t.primary : t.ink3,
                            }}
                          >
                            <WkIcon name="reply" size={12} />
                            <span>
                              {replyingTo?.id === m.id ? "Replying..." : "Reply"}
                            </span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Reply Composer Box */}
                  <div className="p-4 pt-0">
                    <div
                      className="rounded-[8px] border overflow-hidden"
                      style={{ borderColor: t.primary }}
                    >
                      {replyingTo && (
                        <div
                          className="px-3.5 py-2 border-b flex items-center justify-between gap-2 text-[12px]"
                          style={{
                            backgroundColor: t.wash,
                            borderColor: t.washBorder,
                          }}
                        >
                          <div className="min-w-0">
                            <div className="font-semibold" style={{ color: t.primary }}>
                              ↩ Replying to {replyingTo.sender}
                            </div>
                            <div className="truncate" style={{ color: t.ink3 }}>
                              {replyingTo.body}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setReplyingTo(null)}
                            className="cursor-pointer shrink-0"
                            style={{ color: t.ink3 }}
                          >
                            <WkIcon name="x" size={14} />
                          </button>
                        </div>
                      )}
                      <textarea
                        rows={2}
                        disabled={!interactive}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSendReply();
                          }
                        }}
                        placeholder={`Write your reply${replyingTo ? ` to ${replyingTo.sender}` : ""}...`}
                        className="w-full p-3.5 bg-transparent outline-none text-[13px] resize-none"
                        style={{ color: t.ink1 }}
                      />
                      <div
                        className="px-3.5 py-2.5 border-t flex items-center justify-between gap-2 flex-wrap"
                        style={{ backgroundColor: t.ground, borderColor: t.border }}
                      >
                        <div className="flex items-center gap-2.5 text-[11.5px]" style={{ color: t.ink3 }}>
                          <button
                            type="button"
                            onClick={() => onActionNotice("Attachments enabled in full workspace")}
                            className="h-[30px] px-2.5 rounded-[4px] border text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                            style={{
                              backgroundColor: t.surface,
                              borderColor: t.borderStrong,
                              color: t.ink1,
                            }}
                          >
                            <WkIcon name="paperclip" size={12} />
                            <span>Attach</span>
                          </button>
                          {!forceMobile && (
                            <span>
                              Replying in thread · Attachments enabled · {replyText.length}/4000
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          disabled={!interactive || !replyText.trim()}
                          onClick={handleSendReply}
                          className="h-[32px] px-3.5 rounded-[4px] text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                          style={{
                            backgroundColor: t.primary,
                            color: t.primaryText,
                          }}
                        >
                          <WkIcon name="send" size={12} />
                          <span>Send reply</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Case C: Empty Conversation State (Screen 45) */
                <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
                  <span
                    className="w-11 h-11 rounded-[6px] border flex items-center justify-center mb-3"
                    style={{
                      backgroundColor: t.wash,
                      borderColor: t.washBorder,
                      color: t.primary,
                    }}
                  >
                    <WkIcon name="chat-off" size={18} />
                  </span>
                  <div
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    MESSAGES
                  </div>
                  <div className="text-[16px] font-bold mt-1" style={{ color: t.ink1 }}>
                    No conversation is available
                  </div>
                  <p className="text-[13px] max-w-[360px] mt-1" style={{ color: t.ink3 }}>
                    A channel will appear only when the server projects an authorized Work conversation.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── SUBTAB: DELIVERIES (Screens 46, 50, 53, 66) ── */}
        {collabTab === "deliveries" && (
          <div className="space-y-5">
            {pkgs.length === 0 ? (
              <div
                className="p-8 rounded-[8px] border text-center"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div className="text-[15px] font-bold" style={{ color: t.ink1 }}>
                  No package deliveries recorded
                </div>
                <p className="text-[13px] mt-1" style={{ color: t.ink3 }}>
                  Automated agent runs record checkpoints in Timeline and Outcome.
                </p>
              </div>
            ) : (
              <>
                {/* Delivery Progress Strip */}
                <div
                  className="p-5 rounded-[8px] border flex items-center justify-between gap-4 flex-wrap"
                  style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
                >
                  <div className="space-y-2 flex-1 min-w-[220px]">
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.primary }}
                    >
                      DELIVERY PROGRESS
                    </div>
                    <div className="text-[19px] font-bold" style={{ color: t.ink1 }}>
                      {completeCount} of {pkgs.length} complete
                    </div>
                    <p className="text-[12.5px]" style={{ color: t.ink2 }}>
                      A lifecycle view of every recorded package. Status moves only through authorized delivery actions.
                    </p>
                    <div
                      className="h-[5px] max-w-[340px] rounded-full overflow-hidden"
                      style={{ backgroundColor: t.border }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.round((completeCount / pkgs.length) * 100)}%`,
                          backgroundColor: t.primary,
                        }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {[
                      { v: openCount, l: "Open", tone: t.ink1 },
                      { v: inReviewCount, l: "In review", tone: t.warnStripe },
                      {
                        v: inReviewCount,
                        l: "Need attention",
                        tone: t.primary,
                      },
                    ].map((s) => (
                      <div
                        key={s.l}
                        className="w-[84px] py-3 px-2 rounded-[6px] border text-center"
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.border,
                        }}
                      >
                        <div
                          className="text-[18px] font-bold tabular-nums"
                          style={{ color: s.tone }}
                        >
                          {s.v}
                        </div>
                        <div className="text-[11px]" style={{ color: t.ink3 }}>
                          {s.l}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4-Stage Delivery Board (2x2 Grid on Desktop, 1-col on Mobile) */}
                <div
                  className={`grid gap-4 ${
                    forceMobile ? "grid-cols-1" : "grid-cols-2"
                  }`}
                >
                  {stageColumns.map((col) => {
                    const colPkgs = pkgs.filter((p) => p.stage === col.stage);
                    return (
                      <div
                        key={col.stage}
                        className="rounded-[8px] border overflow-hidden"
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.border,
                        }}
                      >
                        <div
                          className="h-[3px]"
                          style={{ backgroundColor: col.topColor }}
                        />
                        <div className="p-4 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span
                                className="w-7 h-7 rounded-[4px] border flex items-center justify-center"
                                style={{
                                  backgroundColor: t.ground,
                                  borderColor: t.border,
                                  color: t.ink2,
                                }}
                              >
                                <WkIcon name={col.icon} size={13} />
                              </span>
                              <div>
                                <div
                                  className="text-[14px] font-bold"
                                  style={{ color: t.ink1 }}
                                >
                                  {col.title}
                                </div>
                                <div
                                  className="text-[11.5px]"
                                  style={{ color: t.ink3 }}
                                >
                                  {col.sub}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span
                                className="text-[16px] font-bold tabular-nums"
                                style={{ color: t.borderStrong }}
                              >
                                {col.num}
                              </span>
                              <span
                                className="w-6 h-6 rounded-[4px] border flex items-center justify-center text-[11px] font-semibold"
                                style={{
                                  backgroundColor: t.ground,
                                  borderColor: t.border,
                                  color: t.ink2,
                                }}
                              >
                                {colPkgs.length}
                              </span>
                            </div>
                          </div>

                          {colPkgs.length === 0 ? (
                            <div
                              className="p-4 rounded-[6px] border border-dashed text-[12.5px]"
                              style={{
                                backgroundColor: t.ground,
                                borderColor: t.border,
                                color: t.ink3,
                              }}
                            >
                              No packages in this stage
                            </div>
                          ) : (
                            <div className="space-y-2.5">
                              {colPkgs.map((pkg) => {
                                const isSelected = pkg.id === selectedPackage?.id;
                                return (
                                  <button
                                    key={pkg.id}
                                    type="button"
                                    onClick={() => setSelectedPkgId(pkg.id)}
                                    className="w-full p-3.5 rounded-[6px] border text-left space-y-2 cursor-pointer transition-colors"
                                    style={{
                                      backgroundColor: isSelected ? t.wash : t.ground,
                                      borderColor: isSelected ? t.primary : t.border,
                                    }}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span
                                        className="text-[11.5px]"
                                        style={{ color: t.ink3 }}
                                      >
                                        {pkg.packageLabel}
                                      </span>
                                      <span
                                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase"
                                        style={getStatusPillStyle(pkg.statusTone, t)}
                                      >
                                        {pkg.statusDot && (
                                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                        )}
                                        {pkg.statusLabel.replace("YOUR ", "").replace(" · ON HOLD", "")}
                                      </span>
                                    </div>
                                    <div
                                      className="text-[14px] font-bold"
                                      style={{ color: t.ink1 }}
                                    >
                                      {pkg.title}
                                    </div>
                                    <div className="flex items-center justify-between text-[12px]">
                                      <span style={{ color: t.ink3 }}>
                                        {pkg.stageMeta ?? pkg.amountSub}
                                      </span>
                                      <span
                                        className="font-semibold"
                                        style={{ color: t.primary }}
                                      >
                                        {isSelected ? "Viewing below >" : "View package >"}
                                      </span>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Selected Package Inspector Panel Below Board */}
                {selectedPackage && (
                  <div
                    className="p-5 rounded-[8px] border space-y-4"
                    style={{ backgroundColor: t.surface, borderColor: t.washBorder }}
                  >
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                            style={{ color: t.ink3 }}
                          >
                            {selectedPackage.packageLabel.toUpperCase()} OF {pkgs.length}
                          </span>
                          {selectedPackage.needsActionBadge && (
                            <span
                              className="px-2 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase"
                              style={getStatusPillStyle(
                                item.archetype === "disputed" ? "danger" : "purple",
                                t
                              )}
                            >
                              {selectedPackage.needsActionBadge}
                            </span>
                          )}
                          <span
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase"
                            style={getStatusPillStyle(selectedPackage.statusTone, t)}
                          >
                            {selectedPackage.statusDot && (
                              <span className="w-1.5 h-1.5 rounded-full bg-current" />
                            )}
                            {selectedPackage.statusLabel.replace("YOUR ", "").replace(" · ON HOLD", "")}
                          </span>
                        </div>
                        <div
                          className="text-[17px] font-bold mt-1"
                          style={{ color: t.ink1 }}
                        >
                          {selectedPackage.title}
                        </div>
                      </div>

                      {item.archetype === "contract" && selectedPackage.stage === "in-review" && (
                        <button
                          type="button"
                          onClick={() => setDrawer("review-delivery")}
                          className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold cursor-pointer"
                          style={{ backgroundColor: t.primary, color: t.primaryText }}
                        >
                          Review delivery
                        </button>
                      )}
                      {item.archetype === "talent-contract" &&
                        selectedPackage.stage === "in-progress" && (
                          <button
                            type="button"
                            onClick={() => setDrawer("prepare-delivery")}
                            className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                            style={{ backgroundColor: t.primary, color: t.primaryText }}
                          >
                            <WkIcon name="upload" size={13} />
                            <span>Prepare delivery</span>
                          </button>
                        )}
                    </div>

                    <div
                      className={`p-3.5 rounded-[6px] border grid gap-3 ${
                        forceMobile ? "grid-cols-1" : "grid-cols-1 @[640px]:grid-cols-3"
                      }`}
                      style={{ backgroundColor: t.ground, borderColor: t.border }}
                    >
                      <div>
                        <div className="text-[11px]" style={{ color: t.ink3 }}>
                          {item.archetype === "talent-contract"
                            ? "Milestone funding"
                            : "Evidence attached"}
                        </div>
                        <div className="text-[13px] font-semibold mt-0.5" style={{ color: t.ink1 }}>
                          {item.archetype === "talent-contract"
                            ? `${selectedPackage.amount} · ${selectedPackage.amountSub} in escrow`
                            : selectedPackage.files
                            ? `${selectedPackage.files.length} verified files`
                            : "None recorded"}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px]" style={{ color: t.ink3 }}>
                          {item.archetype === "talent-contract" ? "Due date" : "Submitted at"}
                        </div>
                        <div className="text-[13px] font-semibold mt-0.5" style={{ color: t.ink1 }}>
                          {selectedPackage.submittedAt ??
                            selectedPackage.dueLabel ??
                            "Not submitted"}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px]" style={{ color: t.ink3 }}>
                          {item.archetype === "talent-contract"
                            ? "Acceptance criteria"
                            : "Next authorized action"}
                        </div>
                        <div className="text-[13px] font-semibold mt-0.5" style={{ color: t.ink1 }}>
                          {item.archetype === "talent-contract"
                            ? "Matches the approved brief"
                            : item.archetype === "disputed"
                            ? "Paused until dispute resolves"
                            : selectedPackage.stage === "in-review"
                            ? "Review this delivery"
                            : "Follow the recorded workflow"}
                        </div>
                      </div>
                    </div>

                    {selectedPackage.files && selectedPackage.files.length > 0 && (
                      <div
                        className={`grid gap-4 ${
                          forceMobile ? "grid-cols-1" : "grid-cols-1 @[820px]:grid-cols-[1fr_290px]"
                        }`}
                      >
                        <div className="space-y-2.5">
                          {selectedPackage.submissionNote && (
                            <p className="text-[13px]" style={{ color: t.ink2 }}>
                              {selectedPackage.submissionNote}
                            </p>
                          )}
                          {selectedPackage.files.map((f) => (
                            <div
                              key={f.name}
                              className="p-3 rounded-[6px] border flex items-center justify-between gap-2 flex-wrap"
                              style={{ backgroundColor: t.ground, borderColor: t.border }}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span
                                  className="w-8 h-8 rounded-[4px] border flex items-center justify-center shrink-0"
                                  style={{
                                    backgroundColor: t.wash,
                                    borderColor: t.washBorder,
                                    color: t.primary,
                                  }}
                                >
                                  <WkIcon name="file-text" size={14} />
                                </span>
                                <div className="min-w-0">
                                  <div
                                    className="text-[13px] font-semibold truncate"
                                    style={{ color: t.ink1 }}
                                  >
                                    {f.name}
                                  </div>
                                  <div className="text-[11.5px]" style={{ color: t.ink3 }}>
                                    {f.meta}
                                  </div>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => onActionNotice(`Authenticated download ready: ${f.name}`)}
                                className="h-[30px] px-2.5 rounded-[4px] border text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                                style={{
                                  backgroundColor: t.surface,
                                  borderColor: t.borderStrong,
                                  color: t.ink1,
                                }}
                              >
                                <WkIcon name="download" size={12} />
                                <span>Download</span>
                              </button>
                            </div>
                          ))}
                        </div>

                        <div
                          className="p-4 rounded-[6px] border space-y-1.5 self-start"
                          style={
                            item.archetype === "disputed"
                              ? {
                                  backgroundColor: t.warnBannerBg,
                                  borderColor: t.warnBannerBorder,
                                }
                              : {
                                  backgroundColor: t.wash,
                                  borderColor: t.washBorder,
                                }
                          }
                        >
                          <div className="text-[13px] font-bold" style={{ color: t.ink1 }}>
                            {item.archetype === "disputed"
                              ? "Review actions are paused"
                              : "Ready for your review"}
                          </div>
                          <p className="text-[12px] leading-[18px]" style={{ color: t.ink2 }}>
                            {item.archetype === "disputed"
                              ? "Approval and release controls will unlock once dispute DT-MH3R9X-A7B is resolved."
                              : "Use the authorized Work review action to record the decision. Approving accepts the work; nothing is paid until released."}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* ── SUBTAB: TIMELINE (Screens 41, 47, 51, 54, 56) ── */}
        {collabTab === "timeline" && (
          <div className="space-y-4">
            {/* Recorded History Header Banner */}
            <div
              className="p-5 rounded-[8px] border flex items-center justify-between gap-4 flex-wrap"
              style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
            >
              <div>
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.primary }}
                >
                  RECORDED HISTORY
                </div>
                <div className="text-[19px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                  {item.timelineEvents.length}{" "}
                  {item.timelineEvents.length === 1 ? "recorded event" : "recorded events"}
                </div>
                <div className="text-[12.5px] mt-1" style={{ color: t.ink2 }}>
                  {item.timelineSummary.latestLabel}
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                {[
                  { v: item.timelineSummary.deliveryCount, l: "Delivery" },
                  { v: item.timelineSummary.decisionCount, l: "Decisions" },
                  { v: item.timelineSummary.systemCount, l: "System" },
                ].map((c) => (
                  <div
                    key={c.l}
                    className="w-[78px] py-2.5 px-2 rounded-[6px] border text-center"
                    style={{ backgroundColor: t.surface, borderColor: t.border }}
                  >
                    <div className="text-[17px] font-bold tabular-nums" style={{ color: t.ink1 }}>
                      {c.v}
                    </div>
                    <div className="text-[11px]" style={{ color: t.ink3 }}>
                      {c.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {item.timelineEvents.length === 0 ? (
              <div
                className="p-8 rounded-[8px] border text-center"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div className="text-[14.5px] font-semibold" style={{ color: t.ink1 }}>
                  No timeline events recorded yet
                </div>
                <p className="text-[12.5px] mt-1" style={{ color: t.ink3 }}>
                  Submissions, approvals, and system checkpoints will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {item.timelineEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className={`flex ${
                      forceMobile ? "flex-col gap-1.5" : "items-center gap-6"
                    }`}
                  >
                    <div
                      className={`${
                        forceMobile ? "text-[11.5px]" : "w-[130px] shrink-0 text-[12.5px]"
                      }`}
                      style={{ color: t.ink3 }}
                    >
                      {ev.dateLabel}
                    </div>
                    <div
                      className="flex-1 p-4 rounded-[8px] border flex items-center justify-between gap-3 flex-wrap"
                      style={{ backgroundColor: t.surface, borderColor: t.border }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="w-9 h-9 rounded-[4px] border flex items-center justify-center shrink-0"
                          style={
                            ev.iconTone === "ok"
                              ? {
                                  backgroundColor: t.okBg,
                                  borderColor: t.okBorder,
                                  color: t.okInk,
                                }
                              : ev.iconTone === "warn"
                              ? {
                                  backgroundColor: t.warnBg,
                                  borderColor: t.warnBannerBorder,
                                  color: t.warnInk,
                                }
                              : {
                                  backgroundColor: t.wash,
                                  borderColor: t.washBorder,
                                  color: t.primary,
                                }
                          }
                        >
                          {ev.icon === "vale" ? (
                            <ValeGlyph size={14} color={t.primary} />
                          ) : (
                            <WkIcon name={ev.icon} size={15} />
                          )}
                        </span>
                        <div>
                          <div className="text-[14px] font-semibold" style={{ color: t.ink1 }}>
                            {ev.title}
                          </div>
                          {ev.subtitle && (
                            <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                              {ev.subtitle}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        {ev.badgeLabel && (
                          <span
                            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase"
                            style={getStatusPillStyle(ev.badgeTone ?? "neutral", t)}
                          >
                            {ev.badgeDot && (
                              <span className="w-1.5 h-1.5 rounded-full bg-current" />
                            )}
                            {ev.badgeLabel}
                          </span>
                        )}
                        <span className="text-[12px]" style={{ color: t.ink3 }}>
                          {ev.timeAgo}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Expandable Technical Activity Accordion */}
            <div
              className="rounded-[8px] border overflow-hidden"
              style={{ backgroundColor: t.surface, borderColor: t.border }}
            >
              <button
                type="button"
                onClick={() => setTechActivityOpen((v) => !v)}
                className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div>
                  <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                    Technical activity
                  </div>
                  <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                    Trace events and retained evidence
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span
                    className="px-2 py-0.5 rounded-[4px] border text-[10.5px] font-semibold uppercase"
                    style={{
                      backgroundColor: t.ground,
                      borderColor: t.border,
                      color: t.ink2,
                    }}
                  >
                    {item.timelineSummary.technicalEventCount} EVENTS
                  </span>
                  <WkIcon
                    name={techActivityOpen ? "chevron-up" : "chevron-down"}
                    size={14}
                    style={{ color: t.ink3 }}
                  />
                </div>
              </button>
              {techActivityOpen && (
                <div
                  className="px-5 py-3.5 border-t text-[12px] font-mono space-y-1.5"
                  style={{
                    backgroundColor: t.ground,
                    borderColor: t.border,
                    color: t.ink2,
                  }}
                >
                  <div>• [trace:2026-11-29T09:06:12Z] evidence.digest.verified (SHA-256 retained)</div>
                  <div>• [trace:2026-11-29T09:06:15Z] workflow.checkpoint.emitted (actor: authorized)</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  /* ─── OUTCOME TAB (Screens 42, 48) ───────────────────────────────── */
  const renderOutcomeTab = () => (
    <div className="space-y-5">
      {item.archetype === "contract" && renderActionBanner()}

      <div>
        <div
          className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
          style={{ color: t.ink3 }}
        >
          COMPLETION RECORD
        </div>
        <h2 className="text-[19px] font-bold mt-0.5" style={{ color: t.ink1 }}>
          Completion facts
        </h2>
      </div>

      <div
        className={`grid gap-4 ${forceMobile ? "grid-cols-1" : "grid-cols-2"}`}
      >
        {/* Money / Run Budget Record */}
        <div
          className="p-5 rounded-[8px] border space-y-4"
          style={{ backgroundColor: t.surface, borderColor: t.border }}
        >
          <div
            className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
            style={{ color: t.ink3 }}
          >
            {item.agentBudget ? "RUN BUDGET RECORD" : "MONEY"}
          </div>
          <div className="space-y-3 text-[13.5px]">
            {(
              item.outcomeMoneyRows ?? [
                { label: "Contract value", value: "$850.00" },
                { label: "Released", value: "$350.00" },
              ]
            ).map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-2">
                <span
                  style={{
                    color: row.bold ? t.ink1 : t.ink2,
                    fontWeight: row.bold ? 600 : 400,
                  }}
                >
                  {row.label}
                </span>
                <span className="font-bold tabular-nums" style={{ color: t.ink1 }}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Decision and Check Activity */}
        <div
          className="p-5 rounded-[8px] border space-y-3"
          style={{ backgroundColor: t.surface, borderColor: t.border }}
        >
          <div
            className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
            style={{ color: t.ink3 }}
          >
            DECISION AND CHECK ACTIVITY
          </div>
          <div className="space-y-2.5">
            {(
              item.outcomeChecks ?? [
                {
                  title: "Lifecycle verification",
                  subtitle: "No pending checks",
                  badgeLabel: "RECORDED",
                  badgeTone: "neutral" as const,
                },
              ]
            ).map((chk) => (
              <div
                key={chk.title}
                className="p-3.5 rounded-[6px] border flex items-center justify-between gap-3"
                style={{ backgroundColor: t.ground, borderColor: t.border }}
              >
                <div>
                  <div className="text-[13.5px] font-semibold" style={{ color: t.ink1 }}>
                    {chk.title}
                  </div>
                  <div className="text-[12px]" style={{ color: t.ink3 }}>
                    {chk.subtitle}
                  </div>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase shrink-0"
                  style={getStatusPillStyle(chk.badgeTone, t)}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {chk.badgeLabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const tabs: Array<{ id: DetailTab; label: string; icon: "clipboard" | "list-check" | "chat" | "check-circle" }> = [
    { id: "overview", label: "Overview", icon: "clipboard" },
    ...(item.hasPlanTab
      ? [{ id: "plan" as const, label: "Plan", icon: "list-check" as const }]
      : []),
    { id: "collaboration", label: "Collaboration", icon: "chat" },
    { id: "outcome", label: "Outcome", icon: "check-circle" },
  ];

  return (
    <>
    <WkPageLayout
      t={t}
      interactive={interactive}
      scrollResetKey={`${item.id}-${activeTab}`}
      header={
        <div
          className={`w-full mx-auto ${
            forceMobile
              ? "px-3.5 pt-3 space-y-2.5"
              : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 pt-4 @[640px]:pt-5 space-y-3 @[640px]:space-y-4"
          }`}
        >
          {/* Back Button + Role Privacy Indicator */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <button
              type="button"
              disabled={!interactive}
              onClick={onBack}
              className="h-[32px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: t.surface,
                borderColor: t.borderStrong,
                color: t.ink1,
              }}
            >
              <WkIcon name="arrow-left" size={13} />
              <span>{item.role === "talent" ? "Back to My Work" : "Back to Work"}</span>
            </button>

            {item.privacyNotice && !forceMobile && (
              <div
                className="flex items-center gap-1.5 text-[12px]"
                style={{ color: t.ink3 }}
              >
                <WkIcon name="shield-check" size={13} style={{ color: t.okStripe }} />
                <span>{item.privacyNotice}</span>
              </div>
            )}
          </div>

          {/* DetailHeaderBlock: Work Title + Counterparty Callout */}
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="space-y-1 min-w-0">
              <div
                className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ink3 }}
              >
                {item.eyebrow}
              </div>
              <h1
                className="font-bold tracking-[-0.02em]"
                style={{
                  fontSize: forceMobile ? "20px" : "26px",
                  lineHeight: forceMobile ? "26px" : "32px",
                  color: t.ink1,
                }}
              >
                {item.title}
              </h1>
              <div className="flex items-center gap-2.5 flex-wrap pt-0.5">
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase tracking-[0.04em]"
                  style={statusPill}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {headerStatusText}
                </span>
                {item.archetype === "vale-closed" && (
                  <ValeGlyph size={13} color={t.primary} />
                )}
                <span className="text-[12.5px]" style={{ color: t.ink3 }}>
                  {item.detailMeta}
                </span>
              </div>
            </div>

            {item.counterpartyLabel && item.counterpartyName && !forceMobile && (
              <div
                className="pl-3.5 border-l-2 shrink-0"
                style={{ borderColor: t.primary }}
              >
                <div
                  className="text-[10px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  {item.counterpartyLabel}
                </div>
                <div className="text-[14.5px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                  {item.counterpartyName}
                </div>
              </div>
            )}
          </div>

          {/* WorkTabs (Overview | Plan | Collaboration | Outcome — hidden scrollbar) */}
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
                  <WkIcon name={tab.icon} size={14} />
                  <span>{tab.label}</span>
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
      {/* SCROLLABLE DETAIL BODY */}
      <div
        ref={detailScrollRef}
        className={`w-full mx-auto ${
          forceMobile
            ? "px-3.5 py-4"
            : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 py-4 @[640px]:py-6"
        }`}
      >
        {/* Active Tab Content */}
        {activeTab === "overview" && renderOverviewTab()}
        {activeTab === "plan" && renderPlanTab()}
        {activeTab === "collaboration" && renderCollaborationTab()}
        {activeTab === "outcome" && renderOutcomeTab()}
      </div>
    </WkPageLayout>

      {/* Interactive Drawers & Modals */}
      {drawer === "review-delivery" && (
        <ReviewDeliveryDrawer
          t={t}
          item={item}
          onClose={() => setDrawer(null)}
          onApprove={() => {
            setDrawer(null);
            setActionResolvedLabel(
              "Delivery approved — Final logo and brand guide accepted ($500.00 ready for release)"
            );
            onActionNotice("Milestone 2 delivery approved");
          }}
          onRequestChanges={() => {
            setDrawer(null);
            setActionResolvedLabel("Revision requested — Kemi O. has been notified");
            onActionNotice("Changes requested on Milestone 2");
          }}
        />
      )}

      {drawer === "prepare-delivery" && (
        <PrepareDeliveryDrawer
          t={t}
          item={item}
          onClose={() => setDrawer(null)}
          onSubmit={() => {
            setDrawer(null);
            setActionResolvedLabel(
              "Delivery submitted for review — Northwind Logistics Ltd notified ($3,200.00 milestone)"
            );
            onActionNotice("Dashboard UI and charts submitted for review");
          }}
        />
      )}

      {drawer === "review-verification" && (
        <AgentVerificationDrawer
          t={t}
          item={item}
          onClose={() => setDrawer(null)}
          onApprove={() => {
            setDrawer(null);
            setActionResolvedLabel(
              "Verification approved — Vale agent run finalized ($5.60 of $20.00 used)"
            );
            onActionNotice("Agent run verification approved");
          }}
          onPause={() => {
            setDrawer(null);
            setActionResolvedLabel("Agent run paused — Remaining $14.40 USD ceiling protected");
            onActionNotice("Agent run paused");
          }}
        />
      )}

      {drawer === "propose-terms" && (
        <ProposeTermsModal
          t={t}
          item={item}
          onClose={() => setDrawer(null)}
          onSend={(newTotal) => {
            setDrawer(null);
            setActionResolvedLabel(
              `Counteroffer sent — Proposed milestone total updated to $${newTotal.toFixed(2)}`
            );
            onActionNotice(`Counteroffer sent ($${newTotal.toFixed(2)})`);
          }}
        />
      )}
    </>
  );
}
