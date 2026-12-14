"use client";

import React, { useState } from "react";
import { WkIcon } from "./WkIcon";
import { WkPageLayout } from "./WkPageLayout";
import { getStatusPillStyle, type WkThemeTokens } from "./wkTokens";
import type { WkRole } from "./workData";

interface ReviewsViewProps {
  t: WkThemeTokens;
  role: WkRole;
  forceMobile?: boolean;
  interactive?: boolean;
}

interface ReviewCardItem {
  id: string;
  rating: number;
  kindLabel: "Direct contract review" | "Team-party review";
  date: string;
  body?: string;
  workTitle: string;
  directionBadge: string;
}

const EMPLOYER_RECEIVED: ReviewCardItem[] = [
  {
    id: "er-1",
    rating: 2.0,
    kindLabel: "Direct contract review",
    date: "Nov 23, 2026",
    body: "Product photos and prices for the catalogue import arrived nine days after the agreed date, and a wholesale price list was added mid-milestone without a change to the offer. Communication was polite; the planning needs work.",
    workTitle: "Shopify storefront build",
    directionBadge: "Talent → Client",
  },
  {
    id: "er-2",
    rating: 5.0,
    kindLabel: "Direct contract review",
    date: "Nov 21, 2026",
    body: "Well-organised shot list with clear notes on every photo, and payment was released the day I delivered.",
    workTitle: "Product photography retouching",
    directionBadge: "Talent → Client",
  },
  {
    id: "er-3",
    rating: 5.0,
    kindLabel: "Direct contract review",
    date: "Nov 15, 2026",
    workTitle: "Holiday promo video edit",
    directionBadge: "Talent → Client",
  },
  {
    id: "er-4",
    rating: 4.0,
    kindLabel: "Direct contract review",
    date: "Aug 4, 2026",
    body: "Ebi lined up twelve teachers for interviews and turned consent forms around quickly. The interview guide changed twice in the first week, but the brief settled after that.",
    workTitle: "User interviews — teacher feedback round",
    directionBadge: "Talent → Client",
  },
];

const EMPLOYER_GIVEN: ReviewCardItem[] = [
  {
    id: "eg-1",
    rating: 5.0,
    kindLabel: "Direct contract review",
    date: "Nov 19, 2026",
    body: "Kemi delivered three distinct moodboard directions ahead of schedule and incorporated studio feedback cleanly.",
    workTitle: "Logo and brand refresh",
    directionBadge: "Client → Talent",
  },
  {
    id: "eg-2",
    rating: 5.0,
    kindLabel: "Direct contract review",
    date: "Nov 12, 2026",
    body: "Expressive character sketches that nailed the mascot tone on the first pass.",
    workTitle: "Children's storybook illustrations",
    directionBadge: "Client → Talent",
  },
];

const TALENT_TEAMS_REP = [
  { name: "NORTHLIGHT PRODUCT STUDIO", score: 4.67, stars: 5, count: "6 Team reviews" },
  { name: "ACCRA DATA COLLECTIVE", score: 4.25, stars: 4, count: "4 Team reviews" },
  { name: "KUMASI COMMERCE CREW", score: 3.33, stars: 3, count: "3 Team reviews" },
  { name: "HARBOUR ANALYTICS", score: 3.25, stars: 3, count: "4 Team reviews" },
];

const TALENT_RECEIVED_P1: ReviewCardItem[] = [
  {
    id: "tr-1",
    rating: 5.0,
    kindLabel: "Direct contract review",
    date: "Nov 25, 2026",
    workTitle: "Gift card balance checker",
    directionBadge: "Client → Talent",
  },
  {
    id: "tr-2",
    rating: 5.0,
    kindLabel: "Direct contract review",
    date: "Nov 24, 2026",
    body: "The content inventory mapped all 340 help articles to the new portal structure and flagged 60 duplicates we did not know we had.",
    workTitle: "Customer portal content migration",
    directionBadge: "Client → Talent",
  },
  {
    id: "tr-3",
    rating: 5.0,
    kindLabel: "Team-party review",
    date: "Nov 20, 2026",
    body: "The booking calendar went live before our holiday rush and the reminders cut no-shows noticeably.",
    workTitle: "Private work",
    directionBadge: "Client → Northlight Product Studio",
  },
  {
    id: "tr-4",
    rating: 4.0,
    kindLabel: "Team-party review",
    date: "Jun 12, 2026",
    body: "Useful dashboard and clean pipelines. The first version flagged too many low-value claims; the second calibration fixed it.",
    workTitle: "Claims fraud signals dashboard",
    directionBadge: "Client → Accra Data Collective",
  },
  {
    id: "tr-5",
    rating: 1.0,
    kindLabel: "Team-party review",
    date: "Dec 19, 2025",
    body: "The report arrived after the year-end stock-take it was meant to inform, and the ageing totals did not reconcile with our ERP export. We could not use it.",
    workTitle: "Inventory ageing report",
    directionBadge: "Client → Harbour Analytics",
  },
];

const TALENT_RECEIVED_P2: ReviewCardItem[] = [
  {
    id: "tr-6",
    rating: 5.0,
    kindLabel: "Direct contract review",
    date: "Nov 10, 2025",
    body: "Clean API integration and clear schema documentation made handoff effortless for our internal team.",
    workTitle: "Fleet logistics dashboard · Milestone 1",
    directionBadge: "Client → Talent",
  },
  {
    id: "tr-7",
    rating: 4.0,
    kindLabel: "Team-party review",
    date: "Oct 3, 2025",
    body: "Strong mobile checkout polish and quick QA turnaround.",
    workTitle: "Seasonal storefront refresh",
    directionBadge: "Client → Kumasi Commerce Crew",
  },
];

const TALENT_GIVEN: ReviewCardItem[] = [
  {
    id: "tg-1",
    rating: 5.0,
    kindLabel: "Direct contract review",
    date: "Nov 24, 2026",
    body: "Clear acceptance criteria from day one and fast milestone review.",
    workTitle: "Fleet logistics dashboard",
    directionBadge: "Talent → Client",
  },
];

function StarRow({
  rating,
  size = 14,
  emptyColor = "#D1D5DB",
}: {
  rating: number;
  size?: number;
  emptyColor?: string;
}) {
  const filledCount = Math.round(rating);
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <WkIcon
          key={n}
          name={n <= filledCount ? "star-fill" : "star"}
          size={size}
          style={{ color: n <= filledCount ? "#E68A00" : emptyColor }}
        />
      ))}
    </span>
  );
}

export function ReviewsView({
  t,
  role,
  forceMobile = false,
  interactive = true,
}: ReviewsViewProps) {
  const [tab, setTab] = useState<"received" | "given">("received");
  const [page, setPage] = useState<1 | 2>(1);

  const isMultiParty = role === "talent";

  const cards = isMultiParty
    ? tab === "received"
      ? page === 1
        ? TALENT_RECEIVED_P1
        : TALENT_RECEIVED_P2
      : TALENT_GIVEN
    : tab === "received"
    ? EMPLOYER_RECEIVED
    : EMPLOYER_GIVEN;

  return (
    <WkPageLayout
      t={t}
      interactive={interactive}
      scrollResetKey={`${role}-${tab}-${page}`}
      header={
        <div
          className={`w-full mx-auto ${
            forceMobile
              ? "px-3.5 py-3.5"
              : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 py-4 @[640px]:py-5"
          }`}
        >
          <div
            className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
            style={{ color: t.ink3 }}
          >
            CONTRACT REPUTATION
          </div>
          <h1
            className="font-bold tracking-[-0.02em] mt-0.5"
            style={{
              fontSize: forceMobile ? "22px" : "26px",
              lineHeight: forceMobile ? "28px" : "32px",
              color: t.ink1,
            }}
          >
            Reviews
          </h1>
          <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
            One review per contractual party, attached to the exact completed contract.
          </p>
        </div>
      }
    >
      {/* SCROLLABLE REVIEWS BODY */}
      <div
        className={`w-full mx-auto space-y-5 ${
          forceMobile
            ? "px-3.5 py-4"
            : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 py-4 @[640px]:py-6"
        }`}
      >
          {/* Reputation Summary Block */}
          {!isMultiParty ? (
            /* Screen 18: Direct Reputation (Employer) */
            <div
              className="rounded-[8px] border flex overflow-hidden"
              style={{ backgroundColor: t.surface, borderColor: t.border }}
            >
              <span
                className="w-[4px] shrink-0"
                style={{ backgroundColor: t.primary }}
              />
              <div
                className={`flex-1 p-5 flex ${
                  forceMobile
                    ? "flex-col gap-3"
                    : "items-center justify-between gap-4 flex-wrap"
                }`}
              >
                <div>
                  <div
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    PERSONAL REPUTATION
                  </div>
                  <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                    <span
                      className="text-[28px] font-bold leading-none tabular-nums"
                      style={{ color: t.ink1 }}
                    >
                      4.0
                    </span>
                    <StarRow rating={4} size={15} emptyColor={t.borderStrong} />
                    <span
                      className="px-2 py-0.5 rounded-[4px] border text-[11.5px] font-medium"
                      style={{
                        backgroundColor: t.ground,
                        borderColor: t.border,
                        color: t.ink2,
                      }}
                    >
                      4 direct reviews
                    </span>
                  </div>
                </div>

                <span
                  className="px-3 py-1.5 rounded-[4px] border text-[12px] font-medium inline-flex items-center gap-1.5 self-start sm:self-auto"
                  style={{
                    backgroundColor: t.ground,
                    borderColor: t.border,
                    color: t.ink2,
                  }}
                >
                  <WkIcon name="shield-check" size={13} style={{ color: t.ink3 }} />
                  <span>Verified against completed contracts only</span>
                </span>
              </div>
            </div>
          ) : (
            /* Screen 19: Multi-Party Personal & Teams Reputation (Talent) */
            <div
              className={`grid gap-3.5 ${
                forceMobile ? "grid-cols-1" : "grid-cols-1 @[800px]:grid-cols-[260px_1fr]"
              }`}
            >
              {/* Personal Reputation Card */}
              <div
                className="rounded-[8px] border flex overflow-hidden"
                style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
              >
                <span
                  className="w-[4px] shrink-0"
                  style={{ backgroundColor: t.primary }}
                />
                <div className="p-4 flex flex-col justify-between gap-4 flex-1">
                  <div>
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.primary }}
                    >
                      PERSONAL REPUTATION
                    </div>
                    <div className="flex items-center gap-2.5 mt-2">
                      <span
                        className="text-[28px] font-bold leading-none tabular-nums"
                        style={{ color: t.ink1 }}
                      >
                        4.83
                      </span>
                      <StarRow rating={5} size={14} emptyColor={t.borderStrong} />
                    </div>
                  </div>
                  <span
                    className="self-start px-2 py-0.5 rounded-[4px] border text-[11px] font-medium"
                    style={{
                      backgroundColor: t.surface,
                      borderColor: t.border,
                      color: t.ink2,
                    }}
                  >
                    6 direct reviews
                  </span>
                </div>
              </div>

              {/* 4 Team Reputation Mini-Cards */}
              <div
                className={`grid gap-3 ${
                  forceMobile ? "grid-cols-1" : "grid-cols-1 @[560px]:grid-cols-2"
                }`}
              >
                {TALENT_TEAMS_REP.map((team) => (
                  <div
                    key={team.name}
                    className="p-4 rounded-[8px] border flex flex-col justify-between gap-2"
                    style={{ backgroundColor: t.surface, borderColor: t.border }}
                  >
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      {team.name}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-[17px] font-bold tabular-nums"
                          style={{ color: t.ink1 }}
                        >
                          {team.score.toFixed(2)}
                        </span>
                        <StarRow rating={team.stars} size={13} emptyColor={t.borderStrong} />
                      </div>
                      <span className="text-[12px]" style={{ color: t.ink3 }}>
                        {team.count}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Received / Given Segmented Toggle Row */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div
              className="inline-flex items-center p-1 rounded-[6px] border"
              style={{ backgroundColor: t.surface, borderColor: t.border }}
            >
              <button
                type="button"
                disabled={!interactive}
                onClick={() => {
                  setTab("received");
                  setPage(1);
                }}
                className="px-3.5 py-1.5 rounded-[4px] text-[12.5px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: tab === "received" ? t.primary : "transparent",
                  color: tab === "received" ? t.primaryText : t.ink2,
                }}
              >
                Received ({isMultiParty ? 23 : 4})
              </button>
              <button
                type="button"
                disabled={!interactive}
                onClick={() => {
                  setTab("given");
                  setPage(1);
                }}
                className="px-3.5 py-1.5 rounded-[4px] text-[12.5px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: tab === "given" ? t.primary : "transparent",
                  color: tab === "given" ? t.primaryText : t.ink2,
                }}
              >
                Given ({isMultiParty ? 10 : 5})
              </button>
            </div>

            <span className="text-[12.5px]" style={{ color: t.ink3 }}>
              {isMultiParty
                ? "23 visible reviews across your contractual parties"
                : "4 visible reviews across your contractual parties"}
            </span>
          </div>

          {/* Review Cards List */}
          <div className="space-y-3.5">
            {cards.map((rv) => {
              const isTeamReview = rv.kindLabel === "Team-party review";
              return (
                <div
                  key={rv.id}
                  className="p-5 rounded-[8px] border space-y-3.5"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <StarRow rating={rv.rating} size={14} emptyColor={t.borderStrong} />
                      <span
                        className="text-[13.5px] font-bold tabular-nums"
                        style={{ color: t.ink1 }}
                      >
                        {rv.rating.toFixed(1)}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-[4px] border text-[11px] font-medium"
                        style={
                          isTeamReview
                            ? {
                                ...getStatusPillStyle("purple", t),
                                borderColor: t.washBorder,
                              }
                            : {
                                backgroundColor: t.ground,
                                borderColor: t.border,
                                color: t.ink2,
                              }
                        }
                      >
                        {rv.kindLabel}
                      </span>
                    </div>
                    <span className="text-[12px]" style={{ color: t.ink3 }}>
                      {rv.date}
                    </span>
                  </div>

                  {rv.body && (
                    <p
                      className="text-[13.5px] leading-[21px]"
                      style={{ color: t.ink1 }}
                    >
                      {rv.body}
                    </p>
                  )}

                  <div
                    className="pt-3 border-t flex items-center justify-between gap-3 flex-wrap"
                    style={{ borderColor: t.border }}
                  >
                    <div className="flex items-center gap-2 text-[13px] font-semibold">
                      <WkIcon name="file-text" size={13} style={{ color: t.ink3 }} />
                      <span style={{ color: t.ink1 }}>{rv.workTitle}</span>
                    </div>
                    <span
                      className="px-2.5 py-0.5 rounded-[4px] border text-[11.5px] font-medium"
                      style={{
                        backgroundColor: t.ground,
                        borderColor: t.border,
                        color: t.ink2,
                      }}
                    >
                      {rv.directionBadge}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Footer (Screen 19 — Talent Multi-Party) */}
          {isMultiParty && tab === "received" && (
            <div className="pt-2 flex items-center justify-between gap-3 flex-wrap text-[12.5px]">
              <span style={{ color: t.ink3 }}>
                Showing page {page} of 2 · 23 total received reviews
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!interactive || page === 1}
                  onClick={() => setPage(1)}
                  className="h-[32px] px-3 rounded-[4px] border font-medium cursor-pointer disabled:opacity-45"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                >
                  &lt; Previous
                </button>
                <span
                  className="h-[32px] px-3 rounded-[4px] border inline-flex items-center font-semibold"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.border,
                    color: t.ink1,
                  }}
                >
                  Page {page} of 2
                </span>
                <button
                  type="button"
                  disabled={!interactive || page === 2}
                  onClick={() => setPage(2)}
                  className="h-[32px] px-3 rounded-[4px] border font-medium cursor-pointer disabled:opacity-45"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                >
                  Next &gt;
                </button>
              </div>
            </div>
          )}
      </div>
    </WkPageLayout>
  );
}
