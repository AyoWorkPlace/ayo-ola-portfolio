"use client";

import React, { useState } from "react";
import { WkIcon } from "./WkIcon";
import { WkPageLayout } from "./WkPageLayout";
import { getStatusPillStyle, type WkThemeTokens } from "./wkTokens";

interface ReferralsViewProps {
  t: WkThemeTokens;
  onActionNotice: (msg: string) => void;
  forceMobile?: boolean;
  interactive?: boolean;
}

const REFERRED_PEOPLE = [
  { initials: "D", email: "david.okonkwo@example.com", joined: "Nov 24, 2026", verified: false },
  { initials: "S", email: "samuel.owusu@example.com", joined: "Nov 15, 2026", verified: true },
  { initials: "A", email: "adwoa.darko@example.com", joined: "Nov 13, 2026", verified: false },
  { initials: "Z", email: "zainab.lawal@example.com", joined: "Nov 10, 2026", verified: true },
  { initials: "E", email: "efua.quaye@example.com", joined: "Nov 9, 2026", verified: true },
  { initials: "?", email: "Anonymous", joined: "Oct 29, 2026", verified: false, anonymous: true },
  { initials: "K", email: "kemi.adebayo@example.com", joined: "Oct 18, 2026", verified: false },
];

export function ReferralsView({
  t,
  onActionNotice,
  forceMobile = false,
  interactive = true,
}: ReferralsViewProps) {
  const [applyInput, setApplyInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);

  const referralCode = "B66EE4AF";
  const referralUrl = "https://app.wkforce.com/signup?ref=B66EE4AF";

  const copyText = (val: string, label: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(val).catch(() => {});
    }
    onActionNotice(`${label} copied to clipboard`);
  };

  const handleApplyCode = () => {
    const cleaned = applyInput.trim().toUpperCase();
    if (!cleaned) return;
    setAppliedCode(cleaned);
    setApplyInput("");
    onActionNotice(`Referral code ${cleaned} applied to your account`);
  };

  return (
    <WkPageLayout
      t={t}
      interactive={interactive}
      scrollResetKey="referrals"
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
            GROWTH &amp; INVITES
          </div>
          <h1
            className="font-bold tracking-[-0.02em] mt-0.5"
            style={{
              fontSize: forceMobile ? "22px" : "26px",
              lineHeight: forceMobile ? "28px" : "32px",
              color: t.ink1,
            }}
          >
            Referrals
          </h1>
          <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
            Invite others to WKforce and earn rewards for every sign-up.
          </p>
        </div>
      }
    >
      {/* SCROLLABLE REFERRALS BODY */}
      <div
        className={`w-full mx-auto space-y-5 ${
          forceMobile
            ? "px-3.5 py-4"
            : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 py-4 @[640px]:py-6"
        }`}
      >
          {/* Hero Referral Code Card */}
          <div
            className="rounded-[8px] border flex overflow-hidden"
            style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
          >
            <span
              className="w-[4px] shrink-0"
              style={{ backgroundColor: t.primary }}
            />
            <div className="flex-1 p-5 space-y-4">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <div
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.primary }}
                  >
                    YOUR REFERRAL CODE
                  </div>
                  <div
                    className="text-[26px] font-bold tracking-[0.14em] mt-1 font-mono"
                    style={{ color: t.ink1 }}
                  >
                    {referralCode}
                  </div>
                </div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => copyText(referralCode, "Referral code")}
                    className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                    style={{ backgroundColor: t.primary, color: t.primaryText }}
                  >
                    <WkIcon name="copy" size={13} />
                    <span>Copy code</span>
                  </button>
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => copyText(referralUrl, "Referral link")}
                    className="h-[36px] px-4 rounded-[4px] border text-[13px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                    style={{
                      backgroundColor: t.surface,
                      borderColor: t.washBorder,
                      color: t.primary,
                    }}
                  >
                    <WkIcon name="link" size={14} />
                    <span>Copy link</span>
                  </button>
                </div>
              </div>

              <div
                className="px-3.5 py-2.5 rounded-[6px] border flex items-center justify-between gap-3 flex-wrap text-[12.5px]"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <WkIcon name="globe" size={13} style={{ color: t.primary }} />
                  <span className="truncate font-mono" style={{ color: t.ink1 }}>
                    {referralUrl}
                  </span>
                </div>
                {!forceMobile && (
                  <span style={{ color: t.ink3 }}>Shareable sign-up link</span>
                )}
              </div>
            </div>
          </div>

          {/* 3 KPI Metric Cards */}
          <div
            className={`grid gap-4 ${
              forceMobile ? "grid-cols-1" : "grid-cols-1 @[560px]:grid-cols-3"
            }`}
          >
            {[
              {
                label: "TOTAL INVITED",
                val: "3",
                sub: "Referral links tracked",
                icon: "people" as const,
                bg: t.wash,
                color: t.primary,
              },
              {
                label: "SIGNED UP",
                val: "2",
                sub: "Accounts created with code",
                icon: "person" as const,
                bg: t.infoBg,
                color: t.infoInk,
              },
              {
                label: "VERIFIED",
                val: "1",
                sub: "Completed account verification",
                icon: "check-circle" as const,
                bg: t.okBg,
                color: t.okInk,
              },
            ].map((k) => (
              <div
                key={k.label}
                className="p-4 rounded-[8px] border space-y-2.5"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    {k.label}
                  </span>
                  <span
                    className="w-7 h-7 rounded-[4px] flex items-center justify-center"
                    style={{ backgroundColor: k.bg, color: k.color }}
                  >
                    <WkIcon name={k.icon} size={14} />
                  </span>
                </div>
                <div
                  className="text-[26px] font-bold leading-none tabular-nums"
                  style={{ color: t.ink1 }}
                >
                  {k.val}
                </div>
                <div className="text-[12px]" style={{ color: t.ink3 }}>
                  {k.sub}
                </div>
              </div>
            ))}
          </div>

          {/* Have a Referral Code Card */}
          <div
            className={`p-5 rounded-[8px] border flex ${
              forceMobile
                ? "flex-col gap-3"
                : "items-center justify-between gap-4 flex-wrap"
            }`}
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div>
              <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                Have a referral code?
              </div>
              <div className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                {appliedCode
                  ? `Applied code ${appliedCode} to your account.`
                  : "Apply a code shared by an existing WKforce member."}
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <input
                type="text"
                disabled={!interactive}
                value={applyInput}
                onChange={(e) => setApplyInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleApplyCode();
                }}
                placeholder="Enter referral code..."
                className={`h-[36px] px-3 rounded-[4px] border text-[13px] outline-none ${
                  forceMobile ? "flex-1" : "w-[220px]"
                }`}
                style={{
                  backgroundColor: t.ground,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              />
              <button
                type="button"
                disabled={!interactive || !applyInput.trim()}
                onClick={handleApplyCode}
                className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold cursor-pointer disabled:opacity-50"
                style={{ backgroundColor: t.primary, color: t.primaryText }}
              >
                Apply
              </button>
            </div>
          </div>

          {/* People You've Referred Table */}
          <div
            className="rounded-[8px] border overflow-hidden"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div
              className="px-5 py-4 border-b flex items-center justify-between gap-2 flex-wrap"
              style={{ borderColor: t.border }}
            >
              <div className="flex items-center gap-2">
                <h2 className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                  People You&apos;ve Referred
                </h2>
                <span
                  className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold tabular-nums"
                  style={{
                    backgroundColor: t.ground,
                    borderColor: t.border,
                    color: t.ink2,
                  }}
                >
                  {REFERRED_PEOPLE.length}
                </span>
              </div>
              <span className="text-[12px]" style={{ color: t.ink3 }}>
                3 Verified · 4 Signed Up
              </span>
            </div>

            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left border-collapse min-w-[460px]">
                <thead>
                  <tr
                    className="border-b text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{
                      backgroundColor: t.ground,
                      borderColor: t.border,
                      color: t.ink3,
                    }}
                  >
                    <th className="px-5 py-3">PERSON</th>
                    <th className="px-5 py-3 text-right">JOINED</th>
                    <th className="px-5 py-3 text-right">STATUS</th>
                  </tr>
                </thead>
                <tbody className="text-[13px]">
                  {REFERRED_PEOPLE.map((p, idx) => (
                    <tr
                      key={p.email + p.joined}
                      style={{
                        borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                      }}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span
                            className="w-8 h-8 rounded-[4px] border flex items-center justify-center text-[12px] font-semibold shrink-0"
                            style={
                              p.anonymous
                                ? {
                                    backgroundColor: t.ground,
                                    borderColor: t.border,
                                    color: t.ink3,
                                  }
                                : {
                                    backgroundColor: t.wash,
                                    borderColor: t.washBorder,
                                    color: t.primary,
                                  }
                            }
                          >
                            {p.initials}
                          </span>
                          <span
                            className="font-medium"
                            style={{ color: p.anonymous ? t.ink2 : t.ink1 }}
                          >
                            {p.email}
                          </span>
                        </div>
                      </td>
                      <td
                        className="px-5 py-3.5 text-right tabular-nums"
                        style={{ color: t.ink3 }}
                      >
                        {p.joined}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] text-[11px] font-semibold"
                          style={getStatusPillStyle(p.verified ? "ok" : "info", t)}
                        >
                          {p.verified && (
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          )}
                          {p.verified ? "Verified" : "Signed Up"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
      </div>
    </WkPageLayout>
  );
}
