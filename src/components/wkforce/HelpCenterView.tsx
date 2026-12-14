"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { WkIcon } from "./WkIcon";
import { WkPageLayout } from "./WkPageLayout";
import { getStatusPillStyle, type WkStatusTone, type WkThemeTokens } from "./wkTokens";
import type { WkRole } from "./workData";
import {
  BROWSE_TOPICS,
  GETTING_STARTED_GUIDES,
  INITIAL_TICKETS,
  POPULAR_ARTICLES,
  type SupportTicketRecord,
  type TicketPriority,
  type TicketStatus,
} from "./helpCenterData";

export type HelpScreen =
  | "hub"
  | "guide"
  | "tickets"
  | "new-ticket"
  | "ticket-detail";

interface HelpCenterViewProps {
  t: WkThemeTokens;
  role: WkRole;
  screen: HelpScreen;
  activeGuideId: string;
  onChangeScreen: (screen: HelpScreen) => void;
  onSelectGuide: (guideId: string) => void;
  onActionNotice: (msg: string) => void;
  forceMobile?: boolean;
  interactive?: boolean;
}

function getTicketStatusTone(status: TicketStatus): WkStatusTone {
  if (status === "In Progress") return "warn";
  if (status === "Open") return "info";
  if (status === "Resolved") return "ok";
  return "neutral";
}

function getPriorityTone(priority: TicketPriority): WkStatusTone {
  if (priority === "Urgent" || priority === "High") return "danger";
  if (priority === "Medium") return "warn";
  return "neutral";
}

export function HelpCenterView({
  t,
  role,
  screen,
  activeGuideId,
  onChangeScreen,
  onSelectGuide,
  onActionNotice,
  forceMobile = false,
  interactive = true,
}: HelpCenterViewProps) {
  const [hubQuery, setHubQuery] = useState("");
  const [employerTickets, setEmployerTickets] =
    useState<SupportTicketRecord[]>(INITIAL_TICKETS);
  const [talentTickets, setTalentTickets] = useState<SupportTicketRecord[]>([]);
  const [selectedTicketId, setSelectedTicketId] = useState<string>(
    INITIAL_TICKETS[0].id
  );
  const [ticketFilter, setTicketFilter] = useState<
    "All" | "Active" | "Resolved" | "Closed"
  >("All");
  const [ticketQuery, setTicketQuery] = useState("");
  const [replyText, setReplyText] = useState("");

  // New Ticket Form state (Screen 28)
  const [newCategory, setNewCategory] = useState("");
  const [newRefId, setNewRefId] = useState("");
  const [newSubject, setNewSubject] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newAttachments, setNewAttachments] = useState<string[]>([]);

  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollBodyRef.current) scrollBodyRef.current.scrollTop = 0;
  }, [screen, activeGuideId, selectedTicketId]);

  const tickets = role === "employer" ? employerTickets : talentTickets;
  const setTickets =
    role === "employer" ? setEmployerTickets : setTalentTickets;

  const activeGuideIdx = Math.max(
    0,
    GETTING_STARTED_GUIDES.findIndex((g) => g.id === activeGuideId)
  );
  const activeGuide = GETTING_STARTED_GUIDES[activeGuideIdx];
  const prevGuide =
    activeGuideIdx > 0 ? GETTING_STARTED_GUIDES[activeGuideIdx - 1] : null;
  const nextGuide =
    activeGuideIdx < GETTING_STARTED_GUIDES.length - 1
      ? GETTING_STARTED_GUIDES[activeGuideIdx + 1]
      : null;

  const selectedTicket =
    tickets.find((tk) => tk.id === selectedTicketId) ??
    employerTickets.find((tk) => tk.id === selectedTicketId) ??
    tickets[0] ??
    employerTickets[0];

  const filteredTickets = useMemo(() => {
    const q = ticketQuery.trim().toLowerCase();
    return tickets.filter((tk) => {
      if (
        ticketFilter === "Active" &&
        tk.status !== "In Progress" &&
        tk.status !== "Open"
      )
        return false;
      if (ticketFilter === "Resolved" && tk.status !== "Resolved") return false;
      if (ticketFilter === "Closed" && tk.status !== "Closed") return false;
      if (q) {
        const hay = `${tk.id} ${tk.subject} ${tk.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tickets, ticketFilter, ticketQuery]);

  const filteredPopular = useMemo(() => {
    const q = hubQuery.trim().toLowerCase();
    if (!q) return POPULAR_ARTICLES;
    return POPULAR_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.desc.toLowerCase().includes(q) ||
        a.tag.toLowerCase().includes(q)
    );
  }, [hubQuery]);

  const activeTicketCount = tickets.filter(
    (tk) => tk.status === "In Progress" || tk.status === "Open"
  ).length;
  const resolvedTicketCount = tickets.filter(
    (tk) => tk.status === "Resolved"
  ).length;
  const closedTicketCount = tickets.filter(
    (tk) => tk.status === "Closed"
  ).length;

  const handleOpenTicket = (id: string) => {
    setSelectedTicketId(id);
    setReplyText("");
    onChangeScreen("ticket-detail");
  };

  const handleSubmitNewTicket = () => {
    const subj = newSubject.trim() || "Escrow & delivery inquiry";
    const desc =
      newDesc.trim() ||
      "Requesting support review on my workspace item and timeline status.";
    const cat = newCategory || "Enquiry";
    const newId = `#TKT-2026-00${330 + tickets.length}`;
    const isEmployer = role === "employer";

    const created: SupportTicketRecord = {
      id: newId,
      subject: newRefId.trim() ? `${newRefId.trim()}: ${subj}` : subj,
      category: cat,
      updated: "Just now",
      created: "Nov 29, 2026",
      status: "Open",
      priority: cat === "Billing & Payments" || cat === "Dispute" ? "High" : "Medium",
      attachments: newAttachments.map((name) => ({
        name,
        meta: "Attached just now",
        kind: name.endsWith(".pdf") ? "pdf" : "image",
      })),
      messages: [
        {
          id: `tm-new-${Date.now()}`,
          sender: isEmployer ? "Ebi Okafor (You)" : "Tara Adeyemi (You)",
          initials: isEmployer ? "EO" : "TA",
          isSupport: false,
          badgeLabel: "Original report",
          timestamp: "Just now",
          body: desc,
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
    };

    setTickets((prev) => [created, ...prev]);
    setNewCategory("");
    setNewRefId("");
    setNewSubject("");
    setNewDesc("");
    setNewAttachments([]);
    setSelectedTicketId(created.id);
    onChangeScreen("ticket-detail");
    onActionNotice(`Support ticket ${created.id} created`);
  };

  const handleSendTicketReply = (reopen?: boolean) => {
    const text = replyText.trim();
    if (!text) return;
    const isEmployer = role === "employer";
    setTickets((prev) =>
      prev.map((tk) =>
        tk.id === selectedTicket.id
          ? {
              ...tk,
              status: reopen ? "In Progress" : tk.status,
              updated: "Just now",
              messages: [
                ...tk.messages,
                {
                  id: `reply-${Date.now()}`,
                  sender: isEmployer ? "Ebi Okafor (You)" : "Tara Adeyemi (You)",
                  initials: isEmployer ? "EO" : "TA",
                  isSupport: false,
                  timestamp: "Just now",
                  body: text,
                },
              ],
            }
          : tk
      )
    );
    setReplyText("");
    onActionNotice(
      reopen
        ? `Ticket ${selectedTicket.id} reopened and reply sent`
        : "Reply sent to WKforce Support"
    );
  };

  const handleCloseTicket = () => {
    setTickets((prev) =>
      prev.map((tk) =>
        tk.id === selectedTicket.id
          ? {
              ...tk,
              status: "Closed",
              closedAt: "Nov 29, 2026",
              updated: "Just now",
            }
          : tk
      )
    );
    onActionNotice(`Ticket ${selectedTicket.id} confirmed & closed`);
  };

  const hasSubHeader =
    screen === "guide" ||
    screen === "tickets" ||
    screen === "new-ticket" ||
    screen === "ticket-detail";

  return (
    <WkPageLayout
      t={t}
      interactive={interactive}
      scrollResetKey={`${screen}-${activeGuideId ?? ""}-${selectedTicketId ?? ""}`}
      header={
        hasSubHeader ? (
          <div
            className={`w-full mx-auto ${
              forceMobile
                ? "px-3.5 py-3.5"
                : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 py-3.5 @[640px]:py-4"
            }`}
          >
            {screen === "guide" && (
              <button
                type="button"
                onClick={() => onChangeScreen("hub")}
                className="h-[32px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                <WkIcon name="arrow-left" size={13} />
                <span>Back to Help &amp; Guides</span>
              </button>
            )}

            {screen === "tickets" && (
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h1
                    className="font-bold tracking-[-0.02em]"
                    style={{
                      fontSize: forceMobile ? "21px" : "24px",
                      lineHeight: forceMobile ? "26px" : "30px",
                      color: t.ink1,
                    }}
                  >
                    My support requests
                  </h1>
                  <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
                    Track active tickets and continue conversations with our support team.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => onChangeScreen("new-ticket")}
                  className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  style={{ backgroundColor: t.primary, color: t.primaryText }}
                >
                  <WkIcon name="plus" size={14} />
                  <span>New ticket</span>
                </button>
              </div>
            )}

            {screen === "new-ticket" && (
              <div>
                <h1
                  className="font-bold tracking-[-0.02em]"
                  style={{
                    fontSize: forceMobile ? "21px" : "24px",
                    lineHeight: forceMobile ? "26px" : "30px",
                    color: t.ink1,
                  }}
                >
                  Create support ticket
                </h1>
                <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
                  Describe your issue clearly and attach any relevant screenshots or reference IDs.
                </p>
              </div>
            )}

            {screen === "ticket-detail" && selectedTicket && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => onChangeScreen("tickets")}
                      className="h-[30px] px-2.5 rounded-[4px] border text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    >
                      <WkIcon name="arrow-left" size={12} />
                      <span>My Tickets</span>
                    </button>
                    <span className="text-[12.5px] font-mono" style={{ color: t.ink3 }}>
                      {selectedTicket.id}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                      style={getStatusPillStyle(
                        getTicketStatusTone(selectedTicket.status),
                        t
                      )}
                    >
                      {(selectedTicket.status === "In Progress" ||
                        selectedTicket.status === "Resolved") && (
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      )}
                      {selectedTicket.status}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                      style={getStatusPillStyle(
                        getPriorityTone(selectedTicket.priority),
                        t
                      )}
                    >
                      {selectedTicket.priority}
                    </span>
                  </div>

                  {selectedTicket.status === "In Progress" ||
                  selectedTicket.status === "Open" ? (
                    <button
                      type="button"
                      onClick={handleCloseTicket}
                      className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold cursor-pointer"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    >
                      Close ticket
                    </button>
                  ) : selectedTicket.status === "Resolved" ? (
                    <button
                      type="button"
                      onClick={handleCloseTicket}
                      className="h-[34px] px-3.5 rounded-[4px] text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      style={{ backgroundColor: t.primary, color: t.primaryText }}
                    >
                      <WkIcon name="check" size={14} />
                      <span>Confirm &amp; close</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setNewRefId(selectedTicket.id);
                        setNewSubject(`Follow-up on ${selectedTicket.subject}`);
                        onChangeScreen("new-ticket");
                      }}
                      className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    >
                      <WkIcon name="plus" size={13} />
                      <span>Open follow-up</span>
                    </button>
                  )}
                </div>

                <h1
                  className="font-bold tracking-[-0.015em]"
                  style={{
                    fontSize: forceMobile ? "18px" : "22px",
                    lineHeight: forceMobile ? "24px" : "28px",
                    color: t.ink1,
                  }}
                >
                  {selectedTicket.subject}
                </h1>
              </div>
            )}
          </div>
        ) : undefined
      }
    >
      {/* SCROLLABLE BODY */}
      <div
        ref={scrollBodyRef}
        className={`w-full mx-auto ${
          forceMobile
            ? "px-3.5 py-4"
            : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 py-4 @[640px]:py-6"
        }`}
      >
          {/* ── SCREEN 24: UNIFIED HUB ── */}
          {screen === "hub" && (
            <div
              className={`grid gap-6 items-start ${
                forceMobile ? "grid-cols-1" : "grid-cols-1 @[820px]:grid-cols-[1fr_296px]"
              }`}
            >
              {/* Left Main Column */}
              <div className="space-y-6 min-w-0">
                {/* Search Hero Card */}
                <div
                  className="p-6 rounded-[8px] border space-y-4"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div>
                    <h1
                      className="font-bold tracking-[-0.02em]"
                      style={{
                        fontSize: forceMobile ? "22px" : "24px",
                        lineHeight: "30px",
                        color: t.ink1,
                      }}
                    >
                      How can we help?
                    </h1>
                    <p className="text-[13px] mt-1" style={{ color: t.ink3 }}>
                      Search getting-started guides, help articles, or your support requests.
                    </p>
                  </div>

                  <div
                    className="h-[42px] px-3.5 rounded-[4px] border flex items-center gap-2.5"
                    style={{ backgroundColor: t.ground, borderColor: t.borderStrong }}
                  >
                    <WkIcon name="search" size={14} style={{ color: t.ink3 }} />
                    <input
                      type="text"
                      disabled={!interactive}
                      value={hubQuery}
                      onChange={(e) => setHubQuery(e.target.value)}
                      placeholder="Search guides, articles, escrow, KYC, or #TKT number..."
                      className="w-full bg-transparent outline-none text-[13.5px]"
                      style={{ color: t.ink1 }}
                    />
                  </div>
                </div>

                {/* Popular Articles */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                      Popular articles
                    </h2>
                    <button
                      type="button"
                      onClick={() => onSelectGuide("guide-platform-overview")}
                      className="text-[12.5px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:underline"
                      style={{ color: t.primary }}
                    >
                      <span>View all articles</span>
                      <WkIcon name="arrow-right" size={11} />
                    </button>
                  </div>

                  <div
                    className="rounded-[8px] border overflow-hidden"
                    style={{ backgroundColor: t.surface, borderColor: t.border }}
                  >
                    {filteredPopular.map((art, idx) => (
                      <button
                        key={art.title}
                        type="button"
                        disabled={!interactive}
                        onClick={() => onSelectGuide(art.guideId)}
                        className="w-full p-4 text-left flex items-center justify-between gap-4 cursor-pointer wk-row-hover transition-colors"
                        style={{
                          borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                        }}
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <span
                            className="w-8 h-8 rounded-[4px] border flex items-center justify-center shrink-0 mt-0.5"
                            style={{
                              backgroundColor: t.ground,
                              borderColor: t.border,
                              color: t.ink2,
                            }}
                          >
                            <WkIcon name="file-text" size={14} />
                          </span>
                          <div className="min-w-0 space-y-1.5">
                            <div
                              className="text-[14px] font-semibold"
                              style={{ color: t.ink1 }}
                            >
                              {art.title}
                            </div>
                            <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                              {art.desc}
                            </div>
                            <div className="flex items-center gap-2 text-[11.5px]">
                              <span
                                className="px-2 py-0.5 rounded-[4px] font-semibold"
                                style={getStatusPillStyle(art.tagTone, t)}
                              >
                                {art.tag}
                              </span>
                              <span style={{ color: t.ink3 }}>· {art.readTime}</span>
                            </div>
                          </div>
                        </div>
                        <WkIcon name="chevron-right" size={12} style={{ color: t.ink3 }} />
                      </button>
                    ))}
                  </div>
                </section>

                {/* Browse by Topic (6 cards) */}
                <section className="space-y-3">
                  <h2 className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                    Browse by topic
                  </h2>
                  <div
                    className={`grid gap-3.5 ${
                      forceMobile ? "grid-cols-2" : "grid-cols-2 @[640px]:grid-cols-3"
                    }`}
                  >
                    {BROWSE_TOPICS.map((topic) => (
                      <button
                        key={topic.title}
                        type="button"
                        disabled={!interactive}
                        onClick={() => onSelectGuide(topic.guideId)}
                        className="p-4 rounded-[8px] border text-left space-y-2.5 cursor-pointer transition-colors hover:border-[#9E74D6]"
                        style={{ backgroundColor: t.surface, borderColor: t.border }}
                      >
                        <span
                          className="w-8 h-8 rounded-[4px] flex items-center justify-center"
                          style={getStatusPillStyle(topic.bgTone, t)}
                        >
                          <WkIcon name={topic.icon} size={15} />
                        </span>
                        <div>
                          <div className="text-[13.5px] font-bold" style={{ color: t.ink1 }}>
                            {topic.title}
                          </div>
                          <div className="text-[12px] mt-0.5" style={{ color: t.ink3 }}>
                            {topic.desc}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              </div>

              {/* Right Sidebar Column */}
              <div className="space-y-4">
                {/* Need Direct Help */}
                <div
                  className="p-5 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div className="text-[15px] font-bold" style={{ color: t.ink1 }}>
                    Need direct help?
                  </div>
                  <p className="text-[12.5px] leading-[18px]" style={{ color: t.ink3 }}>
                    Open a tracked ticket for billing, disputes, or technical issues.
                  </p>
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => onChangeScreen("new-ticket")}
                    className="w-full h-[38px] rounded-[4px] text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    style={{ backgroundColor: t.primary, color: t.primaryText }}
                  >
                    <WkIcon name="plus" size={14} />
                    <span>New ticket</span>
                  </button>
                </div>

                {/* Your Open Tickets */}
                <div
                  className="p-5 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                      Your open tickets
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                      style={getStatusPillStyle("info", t)}
                    >
                      {activeTicketCount} active
                    </span>
                  </div>

                  {tickets.length === 0 ? (
                    <p className="text-[12.5px]" style={{ color: t.ink3 }}>
                      No active support requests right now.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {tickets.slice(0, 2).map((tk) => (
                        <button
                          key={tk.id}
                          type="button"
                          onClick={() => handleOpenTicket(tk.id)}
                          className="w-full p-3 rounded-[6px] border text-left space-y-1 cursor-pointer hover:border-[#9E74D6]"
                          style={{ backgroundColor: t.ground, borderColor: t.border }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-mono" style={{ color: t.ink3 }}>
                              {tk.id}
                            </span>
                            <span
                              className="px-1.5 py-0.5 rounded-[4px] text-[10px] font-semibold"
                              style={getStatusPillStyle(
                                getTicketStatusTone(tk.status),
                                t
                              )}
                            >
                              {tk.status}
                            </span>
                          </div>
                          <div
                            className="text-[12.5px] font-semibold truncate"
                            style={{ color: t.ink1 }}
                          >
                            {tk.subject}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => onChangeScreen("tickets")}
                    className="text-[12.5px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:underline"
                    style={{ color: t.primary }}
                  >
                    <span>
                      {tickets.length > 0
                        ? `View all ${tickets.length} tickets`
                        : "Open My Tickets"}
                    </span>
                    <WkIcon name="arrow-right" size={11} />
                  </button>
                </div>

                {/* Recently Updated */}
                <div
                  className="p-5 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                    Recently updated
                  </div>
                  <div>
                    {[
                      {
                        title: "New billing cycle changes",
                        tag: "Billing",
                        tone: "ok" as WkStatusTone,
                        guideId: "guide-escrow-payments",
                      },
                      {
                        title: "Talent profile requirements",
                        tag: "Verification",
                        tone: "warn" as WkStatusTone,
                        guideId: "guide-talent-matches",
                      },
                      {
                        title: "API rate limits updated",
                        tag: "Technical",
                        tone: "info" as WkStatusTone,
                        guideId: "guide-platform-overview",
                      },
                    ].map((upd, idx) => (
                      <button
                        key={upd.title}
                        type="button"
                        onClick={() => onSelectGuide(upd.guideId)}
                        className="w-full py-2.5 first:pt-0 last:pb-0 text-left space-y-1 cursor-pointer"
                        style={{
                          borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                        }}
                      >
                        <div
                          className="text-[13px] font-semibold hover:underline"
                          style={{ color: t.ink1 }}
                        >
                          {upd.title}
                        </div>
                        <div className="flex items-center gap-2 text-[11px]">
                          <span
                            className="px-1.5 py-0.5 rounded-[4px] font-semibold"
                            style={getStatusPillStyle(upd.tone, t)}
                          >
                            {upd.tag}
                          </span>
                          <span style={{ color: t.ink3 }}>· 5 min read</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── SCREEN 25: GUIDE READER (All 8 Getting Started Guides) ── */}
          {screen === "guide" && activeGuide && (
            <div
              className={`grid gap-6 items-start ${
                forceMobile ? "grid-cols-1" : "grid-cols-1 @[780px]:grid-cols-[1fr_240px]"
              }`}
            >
              {/* Main Article Card */}
              <article
                className="p-6 sm:p-7 rounded-[8px] border space-y-6"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 flex-wrap text-[12px]">
                    <span
                      className="px-2.5 py-0.5 rounded-[4px] font-semibold"
                      style={getStatusPillStyle("purple", t)}
                    >
                      {activeGuide.pillLabel}
                    </span>
                    <span style={{ color: t.ink3 }}>· {activeGuide.readTime}</span>
                  </div>
                  <h1
                    className="font-bold tracking-[-0.02em]"
                    style={{
                      fontSize: forceMobile ? "22px" : "26px",
                      lineHeight: forceMobile ? "28px" : "32px",
                      color: t.ink1,
                    }}
                  >
                    {activeGuide.title}
                  </h1>
                  <p className="text-[14.5px] leading-[22px]" style={{ color: t.ink2 }}>
                    {activeGuide.lead}
                  </p>
                </div>

                <div className="border-t pt-5 space-y-2.5" style={{ borderColor: t.border }}>
                  <h2 className="text-[16px] font-bold" style={{ color: t.ink1 }}>
                    {activeGuide.section1Title}
                  </h2>
                  <p className="text-[14px] leading-[22px]" style={{ color: t.ink2 }}>
                    {activeGuide.section1Body}
                  </p>
                </div>

                <div className="space-y-3">
                  <h2 className="text-[16px] font-bold" style={{ color: t.ink1 }}>
                    {activeGuide.section2Title}
                  </h2>
                  <ol className="space-y-2.5">
                    {activeGuide.steps.map((st, idx) => (
                      <li key={st} className="flex items-start gap-3 text-[13.5px] leading-[21px]">
                        <span
                          className="w-6 h-6 rounded-[4px] border flex items-center justify-center text-[11.5px] font-bold shrink-0 mt-0.5"
                          style={{
                            backgroundColor: t.wash,
                            borderColor: t.washBorder,
                            color: t.primary,
                          }}
                        >
                          {idx + 1}
                        </span>
                        <span style={{ color: t.ink1 }}>{st}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Purple Wash Callout */}
                <div
                  className="rounded-[8px] border flex overflow-hidden"
                  style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
                >
                  <span
                    className="w-[4px] shrink-0"
                    style={{ backgroundColor: t.primary }}
                  />
                  <div className="p-4 space-y-1">
                    <div className="text-[13.5px] font-bold" style={{ color: t.ink1 }}>
                      {activeGuide.calloutTitle}
                    </div>
                    <p className="text-[13px] leading-[19px]" style={{ color: t.ink2 }}>
                      {activeGuide.calloutBody}
                    </p>
                  </div>
                </div>

                {/* Prev / Next Guide Footer */}
                <div
                  className="pt-5 border-t flex items-center justify-between gap-3 flex-wrap"
                  style={{ borderColor: t.border }}
                >
                  {prevGuide ? (
                    <button
                      type="button"
                      onClick={() => onSelectGuide(prevGuide.id)}
                      className="h-[36px] px-3.5 rounded-[4px] border text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    >
                      <WkIcon name="arrow-left" size={12} />
                      <span>{prevGuide.sidebarLabel.replace(/^\d+\.\s*/, "")}</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  {nextGuide && (
                    <button
                      type="button"
                      onClick={() => onSelectGuide(nextGuide.id)}
                      className="h-[36px] px-3.5 rounded-[4px] border text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: t.wash,
                        borderColor: t.washBorder,
                        color: t.primary,
                      }}
                    >
                      <span>
                        Next: {nextGuide.sidebarLabel.replace(/^\d+\.\s*/, "")}
                      </span>
                      <WkIcon name="arrow-right" size={12} />
                    </button>
                  )}
                </div>
              </article>

              {/* Right TOC + Still Need Help */}
              <div className="space-y-4">
                <div
                  className="p-4 rounded-[8px] border space-y-2.5"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    ON THIS PAGE
                  </div>
                  <ul className="space-y-2 text-[13px]">
                    {activeGuide.toc.map((item, idx) => (
                      <li
                        key={item}
                        style={{
                          color: idx === 0 ? t.primary : t.ink2,
                          fontWeight: idx === 0 ? 600 : 400,
                        }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="p-4 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div className="text-[14px] font-bold" style={{ color: t.ink1 }}>
                    Still need help?
                  </div>
                  <p className="text-[12px] leading-[18px]" style={{ color: t.ink3 }}>
                    Contact our support team with your question or Work ID.
                  </p>
                  <button
                    type="button"
                    onClick={() => onChangeScreen("new-ticket")}
                    className="w-full h-[36px] rounded-[4px] border text-[12.5px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                    style={{
                      backgroundColor: t.surface,
                      borderColor: t.borderStrong,
                      color: t.ink1,
                    }}
                  >
                    <WkIcon name="envelope" size={13} />
                    <span>New ticket</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── SCREENS 26 & 27: MY TICKETS (POPULATED / EMPTY) ── */}
          {screen === "tickets" && (
            <div className="space-y-4">
              {tickets.length === 0 ? (
                /* Screen 27: Empty State (Talent Role) */
                <div
                  className="p-12 rounded-[8px] border flex flex-col items-center text-center space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <span
                    className="w-11 h-11 rounded-[6px] border flex items-center justify-center"
                    style={{
                      backgroundColor: t.wash,
                      borderColor: t.washBorder,
                      color: t.primary,
                    }}
                  >
                    <WkIcon name="ticket" size={18} />
                  </span>
                  <div className="text-[16px] font-bold" style={{ color: t.ink1 }}>
                    No support requests yet
                  </div>
                  <p className="text-[13px]" style={{ color: t.ink3 }}>
                    When you create a ticket, it will appear here.
                  </p>
                  <div className="flex items-center gap-2.5 pt-1 flex-wrap justify-center">
                    <button
                      type="button"
                      onClick={() => onChangeScreen("hub")}
                      className="h-[36px] px-4 rounded-[4px] border text-[13px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    >
                      <WkIcon name="book" size={13} />
                      <span>Browse Help &amp; Guides</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeScreen("new-ticket")}
                      className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      style={{ backgroundColor: t.primary, color: t.primaryText }}
                    >
                      <WkIcon name="plus" size={14} />
                      <span>New ticket</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Screen 26: Populated Tickets Table */
                <>
                  <div
                    className={`p-3 rounded-[8px] border flex ${
                      forceMobile
                        ? "flex-col gap-2.5"
                        : "items-center justify-between gap-3 flex-wrap"
                    }`}
                    style={{ backgroundColor: t.surface, borderColor: t.border }}
                  >
                    <div
                      className="h-[36px] px-3 rounded-[4px] border flex items-center gap-2 flex-1 min-w-[200px]"
                      style={{ backgroundColor: t.ground, borderColor: t.border }}
                    >
                      <WkIcon name="search" size={13} style={{ color: t.ink3 }} />
                      <input
                        type="text"
                        value={ticketQuery}
                        onChange={(e) => setTicketQuery(e.target.value)}
                        placeholder="Search by subject or #TKT number..."
                        className="w-full bg-transparent outline-none text-[13px]"
                        style={{ color: t.ink1 }}
                      />
                    </div>

                    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                      {(
                        [
                          { id: "All", label: `All (${tickets.length})` },
                          { id: "Active", label: `Active (${activeTicketCount})` },
                          {
                            id: "Resolved",
                            label: `Resolved (${resolvedTicketCount})`,
                          },
                          { id: "Closed", label: `Closed (${closedTicketCount})` },
                        ] as const
                      ).map((f) => {
                        const active = ticketFilter === f.id;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setTicketFilter(f.id)}
                            className="px-3 py-1.5 rounded-[4px] border text-[12px] whitespace-nowrap cursor-pointer"
                            style={{
                              backgroundColor: active ? t.ground : "transparent",
                              borderColor: active ? t.borderStrong : "transparent",
                              color: active ? t.ink1 : t.ink2,
                              fontWeight: active ? 600 : 500,
                            }}
                          >
                            {f.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div
                    className="rounded-[8px] border overflow-hidden"
                    style={{ backgroundColor: t.surface, borderColor: t.border }}
                  >
                    <div className="overflow-x-auto no-scrollbar">
                      <table className="w-full text-left border-collapse min-w-[640px]">
                        <thead>
                          <tr
                            className="border-b text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                            style={{
                              backgroundColor: t.ground,
                              borderColor: t.border,
                              color: t.ink3,
                            }}
                          >
                            <th className="px-5 py-3">TICKET &amp; SUBJECT</th>
                            <th className="px-5 py-3">CATEGORY</th>
                            <th className="px-5 py-3">UPDATED</th>
                            <th className="px-5 py-3 text-right">STATUS &amp; PRIORITY</th>
                          </tr>
                        </thead>
                        <tbody className="text-[13px]">
                          {filteredTickets.map((tk, idx) => (
                            <tr
                              key={tk.id}
                              onClick={() => handleOpenTicket(tk.id)}
                              className="cursor-pointer wk-row-hover transition-colors"
                              style={{
                                borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                              }}
                            >
                              <td className="px-5 py-3.5">
                                <div className="text-[11.5px] font-mono" style={{ color: t.ink3 }}>
                                  {tk.id}
                                </div>
                                <div className="text-[13.5px] font-semibold mt-0.5" style={{ color: t.ink1 }}>
                                  {tk.subject}
                                </div>
                              </td>
                              <td className="px-5 py-3.5" style={{ color: t.ink2 }}>
                                {tk.category}
                              </td>
                              <td className="px-5 py-3.5 whitespace-nowrap" style={{ color: t.ink3 }}>
                                {tk.updated}
                              </td>
                              <td className="px-5 py-3.5 text-right whitespace-nowrap">
                                <div className="inline-flex items-center gap-1.5">
                                  <span
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                                    style={getStatusPillStyle(
                                      getTicketStatusTone(tk.status),
                                      t
                                    )}
                                  >
                                    {(tk.status === "In Progress" ||
                                      tk.status === "Resolved") && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                    )}
                                    {tk.status}
                                  </span>
                                  <span
                                    className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                                    style={getStatusPillStyle(
                                      getPriorityTone(tk.priority),
                                      t
                                    )}
                                  >
                                    {tk.priority}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ── SCREEN 28: NEW TICKET FORM ── */}
          {screen === "new-ticket" && (
            <div
              className={`grid gap-6 items-start ${
                forceMobile ? "grid-cols-1" : "grid-cols-1 @[820px]:grid-cols-[1fr_296px]"
              }`}
            >
              <div
                className="p-6 rounded-[8px] border space-y-5"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div
                  className={`grid gap-4 ${
                    forceMobile ? "grid-cols-1" : "grid-cols-1 @[560px]:grid-cols-2"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <label className="font-semibold" style={{ color: t.ink1 }}>
                        Category
                      </label>
                      <span style={{ color: t.ink3 }}>Required</span>
                    </div>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full h-[38px] px-3 rounded-[4px] border text-[13px] outline-none"
                      style={{
                        backgroundColor: t.ground,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    >
                      <option value="" style={{ backgroundColor: t.surface, color: t.ink1 }}>Select a category</option>
                      <option value="Billing & Payments" style={{ backgroundColor: t.surface, color: t.ink1 }}>Billing &amp; Payments</option>
                      <option value="Dispute" style={{ backgroundColor: t.surface, color: t.ink1 }}>Dispute</option>
                      <option value="Technical Issues" style={{ backgroundColor: t.surface, color: t.ink1 }}>Technical Issues</option>
                      <option value="Projects & Proposals" style={{ backgroundColor: t.surface, color: t.ink1 }}>Projects &amp; Proposals</option>
                      <option value="Account & Login" style={{ backgroundColor: t.surface, color: t.ink1 }}>Account &amp; Login</option>
                      <option value="Enquiry" style={{ backgroundColor: t.surface, color: t.ink1 }}>Enquiry</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <label className="font-semibold" style={{ color: t.ink1 }}>
                        Work or Dispute ID
                      </label>
                      <span style={{ color: t.ink3 }}>Optional</span>
                    </div>
                    <input
                      type="text"
                      value={newRefId}
                      onChange={(e) => setNewRefId(e.target.value)}
                      placeholder="e.g. DT-MG8A1C-R2P"
                      className="w-full h-[38px] px-3 rounded-[4px] border text-[13px] outline-none"
                      style={{
                        backgroundColor: t.ground,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <label className="font-semibold" style={{ color: t.ink1 }}>
                      Subject
                    </label>
                    <span style={{ color: t.ink3 }}>Required</span>
                  </div>
                  <input
                    type="text"
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    placeholder="Brief summary of your issue"
                    className="w-full h-[38px] px-3 rounded-[4px] border text-[13px] outline-none"
                    style={{
                      backgroundColor: t.ground,
                      borderColor: t.borderStrong,
                      color: t.ink1,
                    }}
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <label className="font-semibold" style={{ color: t.ink1 }}>
                      Description
                    </label>
                    <span style={{ color: t.ink3 }}>Required</span>
                  </div>
                  <textarea
                    rows={5}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Describe your issue in detail. Include error messages, steps taken, and relevant dates..."
                    className="w-full p-3 rounded-[4px] border text-[13px] outline-none resize-none"
                    style={{
                      backgroundColor: t.ground,
                      borderColor: t.borderStrong,
                      color: t.ink1,
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-semibold" style={{ color: t.ink1 }}>
                      Attachments
                    </span>
                    <span style={{ color: t.ink3 }}>Optional · Max 5 MB each</span>
                  </div>
                  <div
                    className="p-4 rounded-[6px] border border-dashed flex items-center justify-between gap-3 flex-wrap"
                    style={{ backgroundColor: t.ground, borderColor: t.borderStrong }}
                  >
                    <div className="flex items-center gap-3">
                      <WkIcon name="cloud-upload" size={20} style={{ color: t.primary }} />
                      <div>
                        <div className="text-[13px] font-semibold" style={{ color: t.ink1 }}>
                          Drag and drop files here
                        </div>
                        <div className="text-[11.5px]" style={{ color: t.ink3 }}>
                          Supports JPG, PNG, PDF, DOC, DOCX
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setNewAttachments((prev) =>
                          prev.includes("workspace-screenshot.png")
                            ? prev
                            : [...prev, "workspace-screenshot.png"]
                        )
                      }
                      className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold cursor-pointer"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    >
                      Browse files
                    </button>
                  </div>
                  {newAttachments.length > 0 && (
                    <div className="flex items-center gap-2 flex-wrap">
                      {newAttachments.map((file) => (
                        <span
                          key={file}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border text-[12px]"
                          style={{
                            backgroundColor: t.wash,
                            borderColor: t.washBorder,
                            color: t.primary,
                          }}
                        >
                          <WkIcon name="paperclip" size={11} />
                          <span>{file}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div
                  className="pt-4 border-t flex items-center justify-between gap-3 flex-wrap"
                  style={{ borderColor: t.border }}
                >
                  <span className="text-[12px]" style={{ color: t.ink3 }}>
                    Priority is assigned during triage based on issue impact.
                  </span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onChangeScreen("tickets")}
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
                      onClick={handleSubmitNewTicket}
                      className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold cursor-pointer"
                      style={{ backgroundColor: t.primary, color: t.primaryText }}
                    >
                      Submit ticket
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Helpful Articles + Expected Response Times */}
              <div className="space-y-4">
                <div
                  className="p-5 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div>
                    <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                      Helpful articles
                    </div>
                    <div className="text-[12px] mt-0.5" style={{ color: t.ink3 }}>
                      Check if one of these solves your issue right away:
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      {
                        title: "Understanding payment processing timelines",
                        tag: "Billing",
                        tone: "ok" as WkStatusTone,
                        guideId: "guide-escrow-payments",
                      },
                      {
                        title: "KYC verification requirements",
                        tag: "Verification",
                        tone: "warn" as WkStatusTone,
                        guideId: "guide-platform-overview",
                      },
                      {
                        title: "How escrow payments & releases work",
                        tag: "Billing",
                        tone: "ok" as WkStatusTone,
                        guideId: "guide-escrow-payments",
                      },
                    ].map((a) => (
                      <button
                        key={a.title}
                        type="button"
                        onClick={() => onSelectGuide(a.guideId)}
                        className="w-full p-3 rounded-[6px] border text-left space-y-1 cursor-pointer hover:border-[#9E74D6]"
                        style={{ backgroundColor: t.ground, borderColor: t.border }}
                      >
                        <div className="text-[12.5px] font-semibold" style={{ color: t.ink1 }}>
                          {a.title}
                        </div>
                        <div className="flex items-center gap-2 text-[11px]">
                          <span
                            className="px-1.5 py-0.5 rounded-[4px] font-semibold"
                            style={getStatusPillStyle(a.tone, t)}
                          >
                            {a.tag}
                          </span>
                          <span style={{ color: t.ink3 }}>· 5 min read</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className="p-5 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                    Expected response times
                  </div>
                  <div className="space-y-2.5 text-[12.5px]">
                    {[
                      { badge: "Urgent / High", tone: "danger" as WkStatusTone, sla: "Within 4 hours" },
                      { badge: "Medium", tone: "warn" as WkStatusTone, sla: "Within 24 hours" },
                      { badge: "Low", tone: "neutral" as WkStatusTone, sla: "Within 2–3 business days" },
                    ].map((row) => (
                      <div key={row.badge} className="flex items-center justify-between gap-2">
                        <span
                          className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                          style={getStatusPillStyle(row.tone, t)}
                        >
                          {row.badge}
                        </span>
                        <span style={{ color: t.ink2 }}>{row.sla}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── SCREENS 29, 30, 31: TICKET DETAIL ── */}
          {screen === "ticket-detail" && selectedTicket && (
            <div
              className={`grid gap-6 items-start ${
                forceMobile ? "grid-cols-1" : "grid-cols-1 @[820px]:grid-cols-[1fr_296px]"
              }`}
            >
              {/* Left Conversation Card */}
              <div
                className="rounded-[8px] border overflow-hidden"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div
                  className="px-5 py-3.5 border-b flex items-center justify-between gap-2 flex-wrap"
                  style={{ borderColor: t.border }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      CONVERSATION
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-[4px] border text-[11px] font-medium"
                      style={{
                        backgroundColor: t.ground,
                        borderColor: t.border,
                        color: t.ink2,
                      }}
                    >
                      {selectedTicket.messages.length} messages
                    </span>
                  </div>
                  <span className="text-[12px]" style={{ color: t.ink3 }}>
                    Assigned to Support Team
                  </span>
                </div>

                {/* Thread Messages */}
                <div className="p-5 space-y-4">
                  {selectedTicket.messages.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-[8px] border flex overflow-hidden"
                      style={{
                        backgroundColor: m.isSupport ? t.surface : t.wash,
                        borderColor: m.isSupport ? t.border : t.washBorder,
                      }}
                    >
                      <span
                        className="w-[3px] shrink-0"
                        style={{
                          backgroundColor: m.isSupport ? "transparent" : t.primary,
                        }}
                      />
                      <div className="flex-1 p-4 space-y-2.5">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-7 h-7 rounded-[4px] border flex items-center justify-center text-[11px] font-bold shrink-0"
                              style={
                                m.isSupport
                                  ? {
                                      backgroundColor: t.primary,
                                      borderColor: t.primary,
                                      color: t.primaryText,
                                    }
                                  : {
                                      backgroundColor: t.surface,
                                      borderColor: t.washBorder,
                                      color: t.primary,
                                    }
                              }
                            >
                              {m.initials}
                            </span>
                            <span
                              className="text-[13.5px] font-semibold"
                              style={{ color: t.ink1 }}
                            >
                              {m.sender}
                            </span>
                            {m.badgeLabel && (
                              <span
                                className="px-2 py-0.5 rounded-[4px] border text-[10.5px] font-semibold"
                                style={
                                  m.isSupport
                                    ? {
                                        ...getStatusPillStyle("info", t),
                                        borderColor: "transparent",
                                      }
                                    : {
                                        backgroundColor: t.surface,
                                        borderColor: t.border,
                                        color: t.ink2,
                                      }
                                }
                              >
                                {m.badgeLabel}
                              </span>
                            )}
                          </div>
                          <span className="text-[11.5px]" style={{ color: t.ink3 }}>
                            {m.timestamp}
                          </span>
                        </div>

                        <p className="text-[13.5px] leading-[21px]" style={{ color: t.ink1 }}>
                          {m.body}
                        </p>

                        {m.attachment && (
                          <div
                            className="p-3 rounded-[6px] border flex items-center justify-between gap-3 flex-wrap"
                            style={{ backgroundColor: t.surface, borderColor: t.border }}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <WkIcon
                                name="file-text"
                                size={14}
                                style={{ color: t.primary }}
                              />
                              <div className="min-w-0">
                                <div
                                  className="text-[12.5px] font-semibold truncate"
                                  style={{ color: t.ink1 }}
                                >
                                  {m.attachment.name}
                                </div>
                                <div className="text-[11px]" style={{ color: t.ink3 }}>
                                  {m.attachment.meta}
                                </div>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                onActionNotice(
                                  `${m.attachment!.kind === "pdf" ? "Downloading" : "Previewing"} ${m.attachment!.name}`
                                )
                              }
                              className="text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:underline"
                              style={{ color: t.primary }}
                            >
                              <WkIcon
                                name={m.attachment.kind === "pdf" ? "download" : "eye"}
                                size={12}
                              />
                              <span>
                                {m.attachment.kind === "pdf" ? "Download" : "Preview"}
                              </span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Resolved Green Banner (Screen 30) */}
                  {selectedTicket.status === "Resolved" && (
                    <div
                      className="px-4 py-3 rounded-[6px] border flex items-center gap-2 text-[13px] font-medium"
                      style={{
                        backgroundColor: t.okBg,
                        borderColor: t.okBorder,
                        color: t.okInk,
                      }}
                    >
                      <WkIcon name="check-circle" size={15} />
                      <span>
                        Marked resolved on {selectedTicket.resolvedAt ?? "Nov 13, 2026"}. Reply below if you still need help — replying reopens this ticket.
                      </span>
                    </div>
                  )}
                </div>

                {/* Bottom Action Area: Active Composer OR Closed Banner */}
                {selectedTicket.status === "Closed" ? (
                  /* Screen 31: Closed Read-Only Footer */
                  <div
                    className="px-5 py-4 border-t flex items-center justify-between gap-3 flex-wrap"
                    style={{ backgroundColor: t.ground, borderColor: t.border }}
                  >
                    <div className="flex items-start gap-2.5 text-[12.5px]">
                      <WkIcon name="lock" size={14} style={{ color: t.ink3 }} className="mt-0.5" />
                      <div>
                        <div className="font-semibold" style={{ color: t.ink1 }}>
                          This ticket was closed on {selectedTicket.closedAt ?? "Nov 14, 2026"}
                        </div>
                        <div style={{ color: t.ink3 }}>
                          Replies are turned off for closed requests. Reference {selectedTicket.id} if you open a follow-up.
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setNewRefId(selectedTicket.id);
                        setNewSubject(`Follow-up on ${selectedTicket.subject}`);
                        onChangeScreen("new-ticket");
                      }}
                      className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold cursor-pointer shrink-0"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    >
                      New follow-up
                    </button>
                  </div>
                ) : (
                  /* Screens 29 & 30: Reply / Reopen Composer */
                  <div
                    className="p-5 border-t space-y-3"
                    style={{ borderColor: t.border }}
                  >
                    <textarea
                      rows={3}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={
                        selectedTicket.status === "Resolved"
                          ? "Need something else? Write a reply to reopen this ticket..."
                          : "Write a reply to Support Team..."
                      }
                      className="w-full p-3 rounded-[4px] border text-[13px] outline-none resize-none"
                      style={{
                        backgroundColor: t.ground,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    />
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-2.5 text-[12px]" style={{ color: t.ink3 }}>
                        <button
                          type="button"
                          onClick={() => onActionNotice("Attachments ready (JPG, PNG, PDF up to 5 MB)")}
                          className="h-[34px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                          style={{
                            backgroundColor: t.surface,
                            borderColor: t.borderStrong,
                            color: t.ink1,
                          }}
                        >
                          <WkIcon name="paperclip" size={12} />
                          <span>Attach file</span>
                        </button>
                        {!forceMobile && <span>Ctrl+Enter to send · Max 5 MB</span>}
                      </div>
                      <button
                        type="button"
                        disabled={!replyText.trim()}
                        onClick={() =>
                          handleSendTicketReply(selectedTicket.status === "Resolved")
                        }
                        className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        style={{ backgroundColor: t.primary, color: t.primaryText }}
                      >
                        <span>
                          {selectedTicket.status === "Resolved"
                            ? "Reopen & send"
                            : "Send reply"}
                        </span>
                        <WkIcon name="send" size={12} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Ticket Metadata Sidebar */}
              <div className="space-y-4">
                <div
                  className="p-5 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    TICKET DETAILS
                  </div>
                  <div className="text-[12.5px]">
                    <div
                      className="py-2.5 border-b flex items-center justify-between gap-2"
                      style={{ borderColor: t.border }}
                    >
                      <span style={{ color: t.ink3 }}>Category</span>
                      <span className="font-semibold" style={{ color: t.primary }}>
                        {selectedTicket.category}
                      </span>
                    </div>
                    <div
                      className="py-2.5 border-b flex items-center justify-between gap-2"
                      style={{ borderColor: t.border }}
                    >
                      <span style={{ color: t.ink3 }}>Priority</span>
                      <span
                        className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                        style={getStatusPillStyle(
                          getPriorityTone(selectedTicket.priority),
                          t
                        )}
                      >
                        {selectedTicket.priority}
                      </span>
                    </div>
                    <div
                      className="py-2.5 border-b flex items-center justify-between gap-2"
                      style={{ borderColor: t.border }}
                    >
                      <span style={{ color: t.ink3 }}>Status</span>
                      <span
                        className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                        style={getStatusPillStyle(
                          getTicketStatusTone(selectedTicket.status),
                          t
                        )}
                      >
                        {selectedTicket.status}
                      </span>
                    </div>
                    <div
                      className="py-2.5 border-b flex items-center justify-between gap-2"
                      style={{ borderColor: t.border }}
                    >
                      <span style={{ color: t.ink3 }}>Created</span>
                      <span className="font-semibold" style={{ color: t.ink1 }}>
                        {selectedTicket.created}
                      </span>
                    </div>
                    <div className="pt-2.5 flex items-center justify-between gap-2">
                      <span style={{ color: t.ink3 }}>
                        {selectedTicket.closedAt
                          ? "Closed"
                          : selectedTicket.resolvedAt
                          ? "Resolved"
                          : "Last updated"}
                      </span>
                      <span className="font-semibold" style={{ color: t.ink1 }}>
                        {selectedTicket.closedAt ??
                          selectedTicket.resolvedAt ??
                          selectedTicket.updated}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedTicket.attachments.length > 0 && (
                  <div
                    className="p-5 rounded-[8px] border space-y-3"
                    style={{ backgroundColor: t.surface, borderColor: t.border }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] font-bold" style={{ color: t.ink1 }}>
                        Attachments
                      </span>
                      <span
                        className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold"
                        style={{
                          backgroundColor: t.ground,
                          borderColor: t.border,
                          color: t.ink2,
                        }}
                      >
                        {selectedTicket.attachments.length}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {selectedTicket.attachments.map((att) => (
                        <div
                          key={att.name}
                          className="p-3 rounded-[6px] border flex items-center justify-between gap-2"
                          style={{ backgroundColor: t.ground, borderColor: t.border }}
                        >
                          <div className="min-w-0">
                            <div
                              className="text-[12px] font-semibold truncate"
                              style={{ color: t.ink1 }}
                            >
                              {att.name}
                            </div>
                            <div className="text-[11px]" style={{ color: t.ink3 }}>
                              {att.meta}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onActionNotice(`Opened ${att.name}`)}
                            className="text-[11.5px] font-semibold shrink-0 cursor-pointer hover:underline"
                            style={{ color: t.primary }}
                          >
                            {att.kind === "pdf" ? "Download" : "Preview"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  className="p-5 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div className="text-[14px] font-bold" style={{ color: t.ink1 }}>
                    Related articles
                  </div>
                  <div className="space-y-2">
                    {selectedTicket.relatedArticles.map((ra) => (
                      <button
                        key={ra.title}
                        type="button"
                        onClick={() => onSelectGuide(ra.guideId)}
                        className="w-full p-3 rounded-[6px] border text-left space-y-1 cursor-pointer hover:border-[#9E74D6]"
                        style={{ backgroundColor: t.ground, borderColor: t.border }}
                      >
                        <div className="text-[12.5px] font-semibold" style={{ color: t.ink1 }}>
                          {ra.title}
                        </div>
                        <div className="flex items-center gap-2 text-[11px]">
                          <span
                            className="px-1.5 py-0.5 rounded-[4px] font-semibold"
                            style={getStatusPillStyle(ra.tagTone, t)}
                          >
                            {ra.tag}
                          </span>
                          <span style={{ color: t.ink3 }}>· {ra.readTime}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
      </div>
    </WkPageLayout>
  );
}
