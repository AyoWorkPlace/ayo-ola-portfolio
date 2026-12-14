"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { WkIcon } from "./WkIcon";
import { WkPageLayout } from "./WkPageLayout";
import { getStatusPillStyle, type WkThemeTokens } from "./wkTokens";
import { useEscapeKey } from "./useEscapeKey";

type BillingStep = "overview" | "choose-plan" | "review-change";
type PlanId = "free" | "basic" | "professional" | "enterprise";

interface BillingViewProps {
  t: WkThemeTokens;
  onActionNotice: (msg: string) => void;
  forceMobile?: boolean;
  interactive?: boolean;
}

interface PaymentCardItem {
  id: string;
  brand: "VISA" | "VERVE" | "AMEX" | "MC";
  last4: string;
  expiry: string;
  isDefault: boolean;
  expiringSoon?: boolean;
}

const INITIAL_CARDS: PaymentCardItem[] = [
  { id: "c-4081", brand: "VISA", last4: "4081", expiry: "09/2028", isDefault: true },
  { id: "c-6011", brand: "VERVE", last4: "6011", expiry: "06/2029", isDefault: false },
  {
    id: "c-0005",
    brand: "AMEX",
    last4: "0005",
    expiry: "11/2026",
    isDefault: false,
    expiringSoon: true,
  },
  { id: "c-5399", brand: "MC", last4: "5399", expiry: "03/2027", isDefault: false },
];

const PLANS: Array<{
  id: PlanId;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  tagline: string;
  popular?: boolean;
  bullets: string[];
}> = [
  {
    id: "free",
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    tagline: "Core hiring workflows at no cost.",
    bullets: [
      "Up to 3 active projects",
      "Basic talent matching",
      "Community support",
      "1 member · 500 GB",
    ],
  },
  {
    id: "basic",
    name: "Basic",
    monthlyPrice: 19.99,
    yearlyPrice: 15.99,
    tagline: "Small teams getting started with hiring.",
    bullets: [
      "Up to 10 active projects",
      "AI talent matching",
      "Email support + scoring",
      "Up to 5 members · 5 TB",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    monthlyPrice: 49.99,
    yearlyPrice: 39.99,
    tagline: "Growing teams needing advanced tools.",
    popular: true,
    bullets: [
      "Unlimited active projects",
      "Priority AI matching",
      "Priority email & chat",
      "Up to 25 members · 25 TB",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: 199.99,
    yearlyPrice: 159.99,
    tagline: "Large organizations with custom SLAs.",
    bullets: [
      "Unlimited everything",
      "Dedicated account manager",
      "Custom integrations & SLA",
      "SSO & on-premise option",
    ],
  },
];

const COMPARISON_ROWS = [
  {
    capability: "Active projects",
    free: "Up to 3",
    basic: "Up to 10",
    pro: "Unlimited",
    ent: "Unlimited",
  },
  {
    capability: "Talent matching",
    free: "Basic",
    basic: "AI matching",
    pro: "Priority AI",
    ent: "Priority AI + custom",
  },
  {
    capability: "Proposal scoring",
    free: "—",
    basic: "Included",
    pro: "Included",
    ent: "Included",
  },
  {
    capability: "Analytics & collaboration",
    free: "—",
    basic: "—",
    pro: "Advanced",
    ent: "Advanced + custom",
  },
  {
    capability: "Team members",
    free: "Up to 1",
    basic: "Up to 5",
    pro: "Up to 25",
    ent: "Unlimited",
  },
  {
    capability: "Workspace storage",
    free: "500 GB",
    basic: "5 TB",
    pro: "25 TB",
    ent: "Unlimited",
  },
  {
    capability: "Support & SLA",
    free: "Community",
    basic: "Email",
    pro: "Priority email & chat",
    ent: "Dedicated mgr + SLA",
  },
  {
    capability: "Security & deployment",
    free: "Standard",
    basic: "Standard",
    pro: "Standard",
    ent: "SSO + On-premise",
  },
];

const INVOICES = [
  {
    id: "INV-2026-0011",
    date: "Nov 25, 2026",
    item: "Enterprise (Upgrade proration)",
    amount: "$239.99",
    status: "Paid",
  },
  {
    id: "INV-2026-0010",
    date: "Nov 8, 2026",
    item: "Professional (Monthly)",
    amount: "$59.99",
    status: "Paid",
  },
];

const PAUSE_OPTIONS = [
  { id: "1m", label: "1 month", sub: "Resumes Dec 28, 2026", cta: "Pause for 1 month" },
  { id: "2m", label: "2 months", sub: "Resumes Jan 28, 2027", cta: "Pause for 2 months" },
  { id: "3m", label: "3 months", sub: "Resumes Feb 28, 2027", cta: "Pause for 3 months" },
  { id: "custom", label: "Custom date", sub: "Choose a specific date", cta: "Pause until custom date" },
  { id: "manual", label: "Until I decide", sub: "Resume manually", cta: "Pause until I decide" },
] as const;

export function BillingView({
  t,
  onActionNotice,
  forceMobile = false,
  interactive = true,
}: BillingViewProps) {
  const [step, setStep] = useState<BillingStep>("overview");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [targetPlanId, setTargetPlanId] = useState<PlanId>("enterprise");
  const [effectiveTiming, setEffectiveTiming] = useState<"immediate" | "renewal">("immediate");
  const [invoiceQuery, setInvoiceQuery] = useState("");
  const [subscriptionStatus, setSubscriptionStatus] = useState<"active" | "paused" | "cancelled">("active");

  // Modals
  const [modal, setModal] = useState<null | "payment-methods" | "pause" | "cancel">(null);
  const [cards, setCards] = useState<PaymentCardItem[]>(INITIAL_CARDS);
  const [addingCard, setAddingCard] = useState(false);
  const [newCardLast4, setNewCardLast4] = useState("");
  const [pauseOption, setPauseOption] = useState<(typeof PAUSE_OPTIONS)[number]["id"]>("1m");

  useEscapeKey(modal !== null, () => {
    setModal(null);
    setAddingCard(false);
  });

  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollBodyRef.current) scrollBodyRef.current.scrollTop = 0;
  }, [step]);

  const defaultCard = cards.find((c) => c.isDefault) ?? cards[0];
  const targetPlan = PLANS.find((p) => p.id === targetPlanId) ?? PLANS[3];
  const targetPrice =
    billingCycle === "monthly" ? targetPlan.monthlyPrice : targetPlan.yearlyPrice;

  const unusedCredit = 16.66;
  const proratedSubtotal = Math.max(0, Number((targetPrice - unusedCredit).toFixed(2)));
  const estimatedTax = Number((proratedSubtotal * 0.2).toFixed(2));
  const totalDueToday =
    effectiveTiming === "renewal"
      ? 0
      : Number((proratedSubtotal + estimatedTax).toFixed(2));

  const filteredInvoices = useMemo(() => {
    const q = invoiceQuery.trim().toLowerCase();
    if (!q) return INVOICES;
    return INVOICES.filter(
      (inv) =>
        inv.id.toLowerCase().includes(q) ||
        inv.item.toLowerCase().includes(q) ||
        inv.date.toLowerCase().includes(q)
    );
  }, [invoiceQuery]);

  const selectedPause =
    PAUSE_OPTIONS.find((p) => p.id === pauseOption) ?? PAUSE_OPTIONS[0];

  return (
    <>
    <WkPageLayout
      t={t}
      interactive={interactive}
      scrollResetKey={step}
      header={
        <div
          className={`w-full mx-auto ${
            forceMobile
              ? "px-3.5 py-3.5"
              : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 py-4 @[640px]:py-5"
          }`}
        >
          {step === "overview" && (
            <div
              className={`flex ${
                forceMobile
                  ? "flex-col gap-3"
                  : "items-start justify-between gap-4 flex-wrap"
              }`}
            >
              <div>
                <h1
                  className="font-bold tracking-[-0.02em]"
                  style={{
                    fontSize: forceMobile ? "22px" : "26px",
                    lineHeight: forceMobile ? "28px" : "32px",
                    color: t.ink1,
                  }}
                >
                  Plan &amp; billing
                </h1>
                <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
                  Manage your subscription, usage limits, payment methods, and invoices.
                </p>
              </div>
              <div className="flex items-center gap-2.5 flex-wrap shrink-0">
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => setModal("payment-methods")}
                  className="h-[36px] px-3.5 rounded-[4px] border text-[13px] font-medium inline-flex items-center gap-2 cursor-pointer"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                >
                  <WkIcon name="credit-card" size={14} style={{ color: t.ink2 }} />
                  <span>Payment methods</span>
                </button>
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => setStep("choose-plan")}
                  className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                  style={{ backgroundColor: t.primary, color: t.primaryText }}
                >
                  <WkIcon name="layers" size={13} />
                  <span>Change plan</span>
                </button>
              </div>
            </div>
          )}

          {step === "choose-plan" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setStep("overview")}
                  className="h-[32px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                >
                  <WkIcon name="arrow-left" size={13} />
                  <span>Back to Plan &amp; billing</span>
                </button>
                <span
                  className="px-2.5 py-1 rounded-[4px] border text-[11.5px] font-semibold"
                  style={{
                    backgroundColor: t.wash,
                    borderColor: t.washBorder,
                    color: t.primary,
                  }}
                >
                  Step 1 of 2 · Choose a plan
                </span>
              </div>
              <div
                className={`flex ${
                  forceMobile
                    ? "flex-col gap-3"
                    : "items-end justify-between gap-4 flex-wrap"
                }`}
              >
                <div>
                  <h1
                    className="font-bold tracking-[-0.02em]"
                    style={{
                      fontSize: forceMobile ? "22px" : "26px",
                      lineHeight: forceMobile ? "28px" : "32px",
                      color: t.ink1,
                    }}
                  >
                    Choose a plan
                  </h1>
                  <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
                    Compare tiers side-by-side. Upgrades apply immediately or at renewal; no hidden fees.
                  </p>
                </div>

                {/* Monthly | Yearly Save 20% Toggle */}
                <div
                  className="inline-flex items-center p-1 rounded-[6px] border self-start"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <button
                    type="button"
                    onClick={() => setBillingCycle("monthly")}
                    className="px-3 py-1.5 rounded-[4px] text-[12.5px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor:
                        billingCycle === "monthly" ? t.primary : "transparent",
                      color:
                        billingCycle === "monthly" ? t.primaryText : t.ink2,
                    }}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingCycle("yearly")}
                    className="px-3 py-1.5 rounded-[4px] text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor:
                        billingCycle === "yearly" ? t.primary : "transparent",
                      color:
                        billingCycle === "yearly" ? t.primaryText : t.ink2,
                    }}
                  >
                    <span>Yearly</span>
                    <span
                      className="px-1.5 py-0.5 rounded-[4px] text-[10.5px] font-semibold"
                      style={getStatusPillStyle("ok", t)}
                    >
                      Save 20%
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === "review-change" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setStep("choose-plan")}
                  className="h-[32px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                >
                  <WkIcon name="arrow-left" size={13} />
                  <span>Back to plans</span>
                </button>
                <span
                  className="px-2.5 py-1 rounded-[4px] border text-[11.5px] font-semibold"
                  style={{
                    backgroundColor: t.wash,
                    borderColor: t.washBorder,
                    color: t.primary,
                  }}
                >
                  Step 2 of 2 · Review &amp; confirm
                </span>
              </div>
              <div>
                <h1
                  className="font-bold tracking-[-0.02em]"
                  style={{
                    fontSize: forceMobile ? "22px" : "26px",
                    lineHeight: forceMobile ? "28px" : "32px",
                    color: t.ink1,
                  }}
                >
                  Review plan change
                </h1>
                <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
                  Confirm when {targetPlan.name} takes effect and review the prorated charge before subscribing.
                </p>
              </div>
            </div>
          )}
        </div>
      }
    >
      {/* SCROLLABLE BILLING BODY */}
      <div
        ref={scrollBodyRef}
        className={`w-full mx-auto space-y-5 ${
          forceMobile
            ? "px-3.5 py-4"
            : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 py-4 @[640px]:py-6"
        }`}
      >
          {/* ── STEP 0: OVERVIEW (Screen 20) ── */}
          {step === "overview" && (
            <>
              <div
                className={`grid gap-4 ${
                  forceMobile ? "grid-cols-1" : "grid-cols-1 @[840px]:grid-cols-[1fr_320px]"
                }`}
              >
                {/* Current Plan Hero Card */}
                <div
                  className="rounded-[8px] border flex overflow-hidden"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <span
                    className="w-[4px] shrink-0"
                    style={{ backgroundColor: t.primary }}
                  />
                  <div className="flex-1 p-5 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div
                          className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                          style={{ color: t.ink3 }}
                        >
                          CURRENT PLAN
                        </div>
                        <div className="flex items-baseline gap-2.5 flex-wrap mt-1">
                          <span
                            className="text-[20px] font-bold"
                            style={{ color: t.ink1 }}
                          >
                            Professional
                          </span>
                          <span
                            className="text-[14.5px] font-semibold tabular-nums"
                            style={{ color: t.ink2 }}
                          >
                            $49.99 / month
                          </span>
                        </div>
                        <div className="text-[12.5px] mt-1" style={{ color: t.ink3 }}>
                          Monthly cycle · Renews Dec 8, 2026 ($59.99 incl. 20% VAT) · Next billing in 10 days
                        </div>
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[11px] font-semibold shrink-0"
                        style={getStatusPillStyle(
                          subscriptionStatus === "active"
                            ? "ok"
                            : subscriptionStatus === "paused"
                            ? "warn"
                            : "danger",
                          t
                        )}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {subscriptionStatus === "active"
                          ? "Active"
                          : subscriptionStatus === "paused"
                          ? "Paused"
                          : "Cancels Dec 28"}
                      </span>
                    </div>

                    {/* Scheduled Change Strip */}
                    <div
                      className="px-3.5 py-2.5 rounded-[6px] border flex items-center justify-between gap-3 flex-wrap text-[12.5px]"
                      style={{
                        backgroundColor: t.wash,
                        borderColor: t.washBorder,
                      }}
                    >
                      <div className="flex items-center gap-2" style={{ color: t.ink1 }}>
                        <WkIcon name="calendar" size={13} style={{ color: t.primary }} />
                        <span>
                          Scheduled change: Switching to Enterprise ($199.99/mo) on Dec 8, 2026
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={!interactive}
                        onClick={() => {
                          setTargetPlanId("enterprise");
                          setStep("review-change");
                        }}
                        className="font-semibold cursor-pointer hover:underline"
                        style={{ color: t.primary }}
                      >
                        Manage
                      </button>
                    </div>
                  </div>
                </div>

                {/* Subscription Lifecycle Card */}
                <div
                  className="rounded-[8px] border overflow-hidden flex flex-col"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div
                    className="px-4 py-3 border-b text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ borderColor: t.border, color: t.ink3 }}
                  >
                    SUBSCRIPTION LIFECYCLE
                  </div>
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => setModal("pause")}
                    className="px-4 py-3.5 border-b flex items-center justify-between gap-3 text-left cursor-pointer wk-row-hover transition-colors"
                    style={{ borderColor: t.border }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <WkIcon name="pause-circle" size={16} style={{ color: t.ink2 }} />
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-semibold" style={{ color: t.ink1 }}>
                          Pause subscription
                        </div>
                        <div className="text-[12px]" style={{ color: t.ink3 }}>
                          Temporarily hold billing &amp; access
                        </div>
                      </div>
                    </div>
                    <WkIcon name="chevron-right" size={12} style={{ color: t.ink3 }} />
                  </button>
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => setModal("cancel")}
                    className="px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer wk-row-hover transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <WkIcon name="x-circle" size={16} style={{ color: t.dangerStripe }} />
                      <div className="min-w-0">
                        <div
                          className="text-[13.5px] font-semibold"
                          style={{ color: t.dangerInk }}
                        >
                          Cancel subscription
                        </div>
                        <div className="text-[12px]" style={{ color: t.ink3 }}>
                          Keep access until Dec 8, 2026
                        </div>
                      </div>
                    </div>
                    <WkIcon name="chevron-right" size={12} style={{ color: t.dangerStripe }} />
                  </button>
                </div>
              </div>

              {/* Usage & Limits Card */}
              <div
                className="p-5 rounded-[8px] border space-y-4"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                      Usage &amp; limits
                    </h2>
                    <span
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                      style={getStatusPillStyle("warn", t)}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      1 limit reached
                    </span>
                  </div>
                  <span className="text-[12px]" style={{ color: t.ink3 }}>
                    Resets Dec 8, 2026
                  </span>
                </div>

                <div
                  className={`grid gap-3.5 ${
                    forceMobile ? "grid-cols-1" : "grid-cols-1 @[560px]:grid-cols-2 @[920px]:grid-cols-4"
                  }`}
                >
                  {[
                    {
                      icon: "rocket" as const,
                      label: "Profile boost",
                      used: "7",
                      max: "/ 10",
                      pct: 70,
                      right: "70%",
                      limitReached: false,
                    },
                    {
                      icon: "info-circle" as const,
                      label: "AI matches",
                      used: "50",
                      max: "/ 50",
                      pct: 100,
                      right: "Limit reached",
                      limitReached: true,
                    },
                    {
                      icon: "folder" as const,
                      label: "Advanced portfolios",
                      used: "3",
                      max: "/ 10",
                      pct: 30,
                      right: "30%",
                      limitReached: false,
                    },
                    {
                      icon: "file-text" as const,
                      label: "AI resume review",
                      used: "0",
                      max: "/ 10",
                      pct: 0,
                      right: "0%",
                      limitReached: false,
                    },
                  ].map((u) => (
                    <div
                      key={u.label}
                      className="p-4 rounded-[8px] border space-y-3"
                      style={{
                        backgroundColor: u.limitReached ? t.warnBannerBg : t.ground,
                        borderColor: u.limitReached ? t.warnBannerBorder : t.border,
                      }}
                    >
                      <div className="flex items-center gap-2 text-[12.5px] font-medium">
                        <WkIcon
                          name={u.icon}
                          size={13}
                          style={{
                            color: u.limitReached ? t.warnStripe : t.primary,
                          }}
                        />
                        <span style={{ color: t.ink1 }}>{u.label}</span>
                      </div>
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="tabular-nums">
                          <span
                            className="text-[20px] font-bold"
                            style={{ color: t.ink1 }}
                          >
                            {u.used}
                          </span>{" "}
                          <span className="text-[12.5px]" style={{ color: t.ink3 }}>
                            {u.max}
                          </span>
                        </div>
                        <span
                          className="text-[11.5px] font-semibold"
                          style={{
                            color: u.limitReached ? t.warnInk : t.ink3,
                          }}
                        >
                          {u.right}
                        </span>
                      </div>
                      <div
                        className="h-[4px] rounded-full overflow-hidden"
                        style={{ backgroundColor: t.border }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${u.pct}%`,
                            backgroundColor: u.limitReached
                              ? t.warnStripe
                              : t.primary,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Billing Details + Included in Professional */}
              <div
                className={`grid gap-4 ${
                  forceMobile ? "grid-cols-1" : "grid-cols-2"
                }`}
              >
                <div
                  className="p-5 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <h2 className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                    Billing details
                  </h2>
                  <div className="text-[13px]">
                    {[
                      { k: "Billing cycle", v: "Monthly" },
                      { k: "Current charge (incl. 20% VAT)", v: "$59.99 ($49.99 + $10.00 tax)" },
                      { k: "Next renewal", v: "December 8, 2026" },
                    ].map((row) => (
                      <div
                        key={row.k}
                        className="py-3 border-b flex items-center justify-between gap-3"
                        style={{ borderColor: t.border }}
                      >
                        <span style={{ color: t.ink3 }}>{row.k}</span>
                        <span className="font-semibold tabular-nums text-right" style={{ color: t.ink1 }}>
                          {row.v}
                        </span>
                      </div>
                    ))}
                    <div className="pt-3 flex items-center justify-between gap-3 flex-wrap">
                      <span style={{ color: t.ink3 }}>Default payment method</span>
                      <div className="flex items-center gap-2">
                        <span
                          className="px-2 py-0.5 rounded-[4px] border text-[10.5px] font-bold"
                          style={{
                            backgroundColor: t.ground,
                            borderColor: t.borderStrong,
                            color: t.ink1,
                          }}
                        >
                          {defaultCard?.brand ?? "VISA"}
                        </span>
                        <span className="font-semibold tabular-nums" style={{ color: t.ink1 }}>
                          •••• {defaultCard?.last4 ?? "4081"}
                        </span>
                        <button
                          type="button"
                          disabled={!interactive}
                          onClick={() => setModal("payment-methods")}
                          className="font-semibold cursor-pointer hover:underline ml-1"
                          style={{ color: t.primary }}
                        >
                          Update
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="p-5 rounded-[8px] border space-y-3.5"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                      Included in Professional
                    </h2>
                    <button
                      type="button"
                      disabled={!interactive}
                      onClick={() => setStep("choose-plan")}
                      className="text-[12.5px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:underline"
                      style={{ color: t.primary }}
                    >
                      <span>Compare all plans</span>
                      <WkIcon name="arrow-right" size={11} />
                    </button>
                  </div>
                  <ul className="space-y-2.5 text-[13px]" style={{ color: t.ink2 }}>
                    {[
                      "Unlimited active projects",
                      "Priority AI matching & proposal scoring",
                      "Priority email & chat support",
                      "Advanced analytics & up to 25 team members",
                      "25 TB shared workspace storage",
                    ].map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <WkIcon name="check" size={15} style={{ color: t.okStripe }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Invoices Table */}
              <div
                className="rounded-[8px] border overflow-hidden"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div
                  className="px-5 py-4 border-b flex items-center justify-between gap-3 flex-wrap"
                  style={{ borderColor: t.border }}
                >
                  <div className="flex items-center gap-2">
                    <h2 className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                      Invoices
                    </h2>
                    <span
                      className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold tabular-nums"
                      style={{
                        backgroundColor: t.ground,
                        borderColor: t.border,
                        color: t.ink2,
                      }}
                    >
                      {filteredInvoices.length}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <div
                      className="h-[34px] px-3 rounded-[4px] border flex items-center gap-2"
                      style={{ backgroundColor: t.ground, borderColor: t.border }}
                    >
                      <WkIcon name="search" size={12} style={{ color: t.ink3 }} />
                      <input
                        type="text"
                        disabled={!interactive}
                        value={invoiceQuery}
                        onChange={(e) => setInvoiceQuery(e.target.value)}
                        placeholder="Search invoices..."
                        className="bg-transparent outline-none text-[12.5px] w-[150px]"
                        style={{ color: t.ink1 }}
                      />
                    </div>
                    <button
                      type="button"
                      disabled={!interactive}
                      onClick={() => onActionNotice("Showing all paid invoices for 2026")}
                      className="h-[34px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    >
                      <WkIcon name="funnel" size={12} />
                      <span>Filter</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto no-scrollbar">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr
                        className="border-b text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                        style={{
                          backgroundColor: t.ground,
                          borderColor: t.border,
                          color: t.ink3,
                        }}
                      >
                        <th className="px-5 py-3">INVOICE #</th>
                        <th className="px-5 py-3">DATE</th>
                        <th className="px-5 py-3">PLAN / ITEM</th>
                        <th className="px-5 py-3">AMOUNT</th>
                        <th className="px-5 py-3">STATUS</th>
                        <th className="px-5 py-3 text-right">RECEIPT</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px]">
                      {filteredInvoices.map((inv, idx) => (
                        <tr
                          key={inv.id}
                          style={{
                            borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                          }}
                        >
                          <td className="px-5 py-3.5 font-semibold" style={{ color: t.ink1 }}>
                            {inv.id}
                          </td>
                          <td className="px-5 py-3.5" style={{ color: t.ink3 }}>
                            {inv.date}
                          </td>
                          <td className="px-5 py-3.5" style={{ color: t.ink2 }}>
                            {inv.item}
                          </td>
                          <td
                            className="px-5 py-3.5 font-bold tabular-nums"
                            style={{ color: t.ink1 }}
                          >
                            {inv.amount}
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                              style={getStatusPillStyle("ok", t)}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-current" />
                              {inv.status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <button
                              type="button"
                              disabled={!interactive}
                              onClick={() => onActionNotice(`Downloaded receipt ${inv.id}.pdf`)}
                              className="inline-flex items-center gap-1 text-[12.5px] font-semibold cursor-pointer hover:underline"
                              style={{ color: t.primary }}
                            >
                              <WkIcon name="download" size={12} />
                              <span>PDF</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ── STEP 1: CHOOSE A PLAN (Screen 21) ── */}
          {step === "choose-plan" && (
            <>
              <div
                className={`grid gap-4 ${
                  forceMobile ? "grid-cols-1" : "grid-cols-1 @[580px]:grid-cols-2 @[980px]:grid-cols-4"
                }`}
              >
                {PLANS.map((plan) => {
                  const price =
                    billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
                  const isCurrent = plan.id === "professional";
                  const isEnterprise = plan.id === "enterprise";
                  return (
                    <div
                      key={plan.id}
                      className="p-5 rounded-[8px] border flex flex-col justify-between gap-5"
                      style={{
                        backgroundColor: isCurrent ? t.wash : t.surface,
                        borderColor: isCurrent ? t.primary : t.border,
                        borderWidth: isCurrent ? "1.5px" : "1px",
                      }}
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[15px] font-bold"
                            style={{ color: isCurrent ? t.primary : t.ink1 }}
                          >
                            {plan.name}
                          </span>
                          {plan.popular && (
                            <span
                              className="px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold"
                              style={{
                                backgroundColor: t.primary,
                                color: t.primaryText,
                              }}
                            >
                              Most popular
                            </span>
                          )}
                        </div>
                        <div className="flex items-baseline gap-1 tabular-nums">
                          <span
                            className="text-[28px] font-bold tracking-[-0.02em]"
                            style={{ color: t.ink1 }}
                          >
                            ${price === 0 ? "0" : price.toFixed(2)}
                          </span>
                          <span className="text-[12.5px]" style={{ color: t.ink3 }}>
                            / mo
                          </span>
                        </div>
                        <p className="text-[12.5px] leading-[18px]" style={{ color: t.ink2 }}>
                          {plan.tagline}
                        </p>
                        <ul className="space-y-2 text-[12.5px]" style={{ color: t.ink2 }}>
                          {plan.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <WkIcon
                                name="check"
                                size={14}
                                style={{ color: t.okStripe }}
                                className="mt-0.5"
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        disabled={!interactive || isCurrent}
                        onClick={() => {
                          setTargetPlanId(plan.id);
                          setStep("review-change");
                        }}
                        className="w-full h-[38px] px-3 rounded-[4px] border text-[13px] font-semibold cursor-pointer disabled:cursor-default"
                        style={
                          isEnterprise
                            ? {
                                backgroundColor: t.primary,
                                borderColor: t.primary,
                                color: t.primaryText,
                              }
                            : isCurrent
                            ? {
                                backgroundColor: t.ground,
                                borderColor: t.border,
                                color: t.ink3,
                              }
                            : {
                                backgroundColor: t.surface,
                                borderColor: t.borderStrong,
                                color: t.ink1,
                              }
                        }
                      >
                        {isCurrent
                          ? "Current plan"
                          : plan.id === "free"
                          ? "Downgrade to Free"
                          : plan.id === "basic"
                          ? "Switch to Basic"
                          : "Upgrade to Enterprise"}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Compare Plans & Features Table */}
              <div
                className="rounded-[8px] border overflow-hidden"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div
                  className="px-5 py-4 border-b flex items-center justify-between gap-2 flex-wrap"
                  style={{ borderColor: t.border }}
                >
                  <h2 className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                    Compare plans &amp; features
                  </h2>
                  <span className="text-[12px]" style={{ color: t.ink3 }}>
                    Cancel anytime · VAT may apply depending on your country
                  </span>
                </div>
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
                        <th className="px-5 py-3">CAPABILITY</th>
                        <th className="px-5 py-3 text-center">FREE</th>
                        <th className="px-5 py-3 text-center">BASIC</th>
                        <th
                          className="px-5 py-3 text-center"
                          style={{ color: t.primary }}
                        >
                          PROFESSIONAL
                        </th>
                        <th className="px-5 py-3 text-center">ENTERPRISE</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px]">
                      {COMPARISON_ROWS.map((row, idx) => (
                        <tr
                          key={row.capability}
                          style={{
                            borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                          }}
                        >
                          <td className="px-5 py-3.5 font-medium" style={{ color: t.ink1 }}>
                            {row.capability}
                          </td>
                          <td className="px-5 py-3.5 text-center" style={{ color: t.ink2 }}>
                            {row.free}
                          </td>
                          <td className="px-5 py-3.5 text-center" style={{ color: t.ink2 }}>
                            {row.basic}
                          </td>
                          <td
                            className="px-5 py-3.5 text-center font-semibold"
                            style={{ color: t.primary }}
                          >
                            {row.pro}
                          </td>
                          <td className="px-5 py-3.5 text-center" style={{ color: t.ink2 }}>
                            {row.ent}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ── STEP 2: REVIEW PLAN CHANGE (Screen 22) ── */}
          {step === "review-change" && (
            <div
              className={`grid gap-5 items-start ${
                forceMobile ? "grid-cols-1" : "grid-cols-1 @[840px]:grid-cols-[1fr_340px]"
              }`}
            >
              <div className="space-y-4">
                {/* Plan Change Diff Card */}
                <div
                  className="p-5 rounded-[8px] border space-y-3.5"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      PLAN CHANGE
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-[4px] border text-[11px] font-medium"
                      style={{
                        backgroundColor: t.ground,
                        borderColor: t.border,
                        color: t.ink2,
                      }}
                    >
                      {billingCycle === "monthly" ? "Monthly billing" : "Yearly billing"}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
                    <div
                      className="flex-1 min-w-[160px] p-4 rounded-[6px] border"
                      style={{ backgroundColor: t.ground, borderColor: t.border }}
                    >
                      <div className="text-[11px]" style={{ color: t.ink3 }}>
                        Current plan
                      </div>
                      <div className="text-[15.5px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                        Professional
                      </div>
                      <div className="text-[12.5px] mt-0.5 tabular-nums" style={{ color: t.ink3 }}>
                        $49.99 / month
                      </div>
                    </div>

                    <WkIcon name="arrow-right" size={15} style={{ color: t.primary }} />

                    <div
                      className="flex-1 min-w-[160px] p-4 rounded-[6px] border"
                      style={{
                        backgroundColor: t.okBg,
                        borderColor: t.okBorder,
                      }}
                    >
                      <div className="text-[11px]" style={{ color: t.okInk }}>
                        New plan
                      </div>
                      <div className="text-[15.5px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                        {targetPlan.name}
                      </div>
                      <div
                        className="text-[12.5px] font-semibold mt-0.5 tabular-nums"
                        style={{ color: t.okInk }}
                      >
                        ${targetPrice.toFixed(2)} / month
                      </div>
                    </div>
                  </div>
                </div>

                {/* Effective Timing Radio Selector */}
                <div
                  className="p-5 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <h2 className="text-[15px] font-bold" style={{ color: t.ink1 }}>
                    When should {targetPlan.name} take effect?
                  </h2>

                  {[
                    {
                      id: "immediate" as const,
                      title: "Apply immediately",
                      badge: "Prorated today",
                      badgeTone: "purple" as const,
                      desc: `${targetPlan.name} unlocks right away. Unused time on Professional ($16.66 for 10 remaining days) is credited today.`,
                    },
                    {
                      id: "renewal" as const,
                      title: "Switch on next renewal (Dec 8, 2026)",
                      badge: "$0 due today",
                      badgeTone: "neutral" as const,
                      desc: `Keep Professional until Dec 8, 2026. Your full ${targetPlan.name} cycle begins automatically at renewal.`,
                    },
                  ].map((opt) => {
                    const selected = effectiveTiming === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setEffectiveTiming(opt.id)}
                        className="w-full p-4 rounded-[6px] border text-left flex items-start gap-3 cursor-pointer transition-colors"
                        style={{
                          backgroundColor: selected ? t.wash : t.surface,
                          borderColor: selected ? t.primary : t.border,
                        }}
                      >
                        <span
                          className="w-4 h-4 rounded-full border-2 flex items-center justify-center mt-0.5 shrink-0"
                          style={{
                            borderColor: selected ? t.primary : t.borderStrong,
                          }}
                        >
                          {selected && (
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: t.primary }}
                            />
                          )}
                        </span>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span
                              className="text-[13.5px] font-semibold"
                              style={{ color: t.ink1 }}
                            >
                              {opt.title}
                            </span>
                            <span
                              className="px-2 py-0.5 rounded-[4px] border text-[11px] font-semibold"
                              style={{
                                ...getStatusPillStyle(opt.badgeTone, t),
                                borderColor:
                                  opt.badgeTone === "purple"
                                    ? t.washBorder
                                    : t.border,
                              }}
                            >
                              {opt.badge}
                            </span>
                          </div>
                          <p className="text-[12.5px] leading-[18px]" style={{ color: t.ink2 }}>
                            {opt.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Payment Method Unavailable Safeguard */}
                <div
                  className="p-5 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-[15px] font-bold" style={{ color: t.ink1 }}>
                      Payment method
                    </h2>
                    <span
                      className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                      style={getStatusPillStyle("info", t)}
                    >
                      Unavailable yet
                    </span>
                  </div>
                  <div
                    className="p-3.5 rounded-[6px] border flex items-start gap-2.5 text-[12.5px]"
                    style={{
                      backgroundColor: t.infoBg,
                      borderColor: t.border,
                      color: t.infoInk,
                    }}
                  >
                    <WkIcon name="info-circle" size={14} className="mt-0.5" />
                    <div>
                      <div className="font-semibold">
                        Paid subscriptions are not available yet
                      </div>
                      <p className="mt-0.5 opacity-90">
                        Free plans remain available while we complete the durable payment workflow. No charge can be submitted right now.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Order Summary */}
              <div
                className="p-5 rounded-[8px] border space-y-4"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <h2 className="text-[16px] font-bold" style={{ color: t.ink1 }}>
                  Order summary
                </h2>

                <div className="space-y-2.5 text-[13px]">
                  <div className="flex items-center justify-between gap-2">
                    <span style={{ color: t.ink2 }}>
                      New plan charge ({targetPlan.name})
                    </span>
                    <span className="font-semibold tabular-nums" style={{ color: t.ink1 }}>
                      ${targetPrice.toFixed(2)}
                    </span>
                  </div>
                  {effectiveTiming === "immediate" && (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <span style={{ color: t.ink2 }}>
                          Unused time credit (Professional · 10 days)
                        </span>
                        <span
                          className="font-semibold tabular-nums"
                          style={{ color: t.okStripe }}
                        >
                          -${unusedCredit.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span style={{ color: t.ink2 }}>Prorated subtotal</span>
                        <span className="font-semibold tabular-nums" style={{ color: t.ink1 }}>
                          ${proratedSubtotal.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span style={{ color: t.ink2 }}>Estimated tax (20% VAT)</span>
                        <span className="font-semibold tabular-nums" style={{ color: t.ink1 }}>
                          ${estimatedTax.toFixed(2)}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <div
                  className="pt-3.5 border-t flex items-baseline justify-between gap-2"
                  style={{ borderColor: t.border }}
                >
                  <span className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                    Total due today
                  </span>
                  <span
                    className="text-[22px] font-bold tabular-nums"
                    style={{ color: t.ink1 }}
                  >
                    ${totalDueToday.toFixed(2)}
                  </span>
                </div>

                <p className="text-[12px] leading-[18px]" style={{ color: t.ink3 }}>
                  {effectiveTiming === "immediate"
                    ? "Proration credits your remaining 10 days on Professional and charges the new cycle cleanly."
                    : "Your current Professional cycle continues until Dec 8, 2026 with $0 due today."}
                </p>

                <button
                  type="button"
                  disabled
                  className="w-full h-[40px] rounded-[4px] border text-[13px] font-semibold cursor-not-allowed"
                  style={{
                    backgroundColor: t.ground,
                    borderColor: t.border,
                    color: t.ink3,
                  }}
                >
                  Paid checkout unavailable
                </button>

                <p className="text-center text-[11.5px]" style={{ color: t.ink3 }}>
                  Cancel anytime. Questions about your subscription? Contact Support.
                </p>
              </div>
            </div>
          )}
      </div>
    </WkPageLayout>

      {/* ── MODAL 1: PAYMENT METHODS ── */}
      {modal === "payment-methods" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setModal(null)}
          />
          <div
            className="relative z-10 w-[500px] max-w-full rounded-[8px] border shadow-2xl p-6 space-y-4"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  BILLING
                </div>
                <h2 className="text-[20px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                  Payment methods
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAddingCard((v) => !v)}
                className="h-[34px] px-3 rounded-[4px] border text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                <WkIcon name="plus" size={14} />
                <span>Add card</span>
              </button>
            </div>

            {addingCard && (
              <div
                className="p-3.5 rounded-[6px] border flex items-center gap-2"
                style={{ backgroundColor: t.ground, borderColor: t.border }}
              >
                <input
                  type="text"
                  maxLength={4}
                  value={newCardLast4}
                  onChange={(e) => setNewCardLast4(e.target.value.replace(/\D/g, ""))}
                  placeholder="Last 4 digits (e.g. 8821)"
                  className="flex-1 h-[34px] px-3 rounded-[4px] border text-[12.5px] outline-none"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    const last4 = newCardLast4.length === 4 ? newCardLast4 : "8821";
                    setCards((prev) => [
                      ...prev,
                      {
                        id: `c-${Date.now()}`,
                        brand: "VISA",
                        last4,
                        expiry: "10/2029",
                        isDefault: false,
                      },
                    ]);
                    setNewCardLast4("");
                    setAddingCard(false);
                    onActionNotice(`Added VISA •••• ${last4}`);
                  }}
                  className="h-[34px] px-3 rounded-[4px] text-[12.5px] font-semibold cursor-pointer"
                  style={{ backgroundColor: t.primary, color: t.primaryText }}
                >
                  Save
                </button>
              </div>
            )}

            <div className="space-y-2.5 max-h-[340px] overflow-y-auto">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="p-3.5 rounded-[6px] border flex items-center justify-between gap-3 flex-wrap"
                  style={{
                    backgroundColor: card.isDefault ? t.wash : t.surface,
                    borderColor: card.isDefault ? t.washBorder : t.border,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-[54px] h-[30px] rounded-[4px] border flex items-center justify-center text-[10.5px] font-bold shrink-0"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    >
                      {card.brand}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className="text-[14px] font-bold tabular-nums"
                          style={{ color: t.ink1 }}
                        >
                          •••• {card.last4}
                        </span>
                        {card.isDefault && (
                          <span
                            className="px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold"
                            style={getStatusPillStyle("ok", t)}
                          >
                            Default
                          </span>
                        )}
                        {card.expiringSoon && (
                          <span
                            className="px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold"
                            style={getStatusPillStyle("warn", t)}
                          >
                            Expiring soon
                          </span>
                        )}
                      </div>
                      <div className="text-[12px]" style={{ color: t.ink3 }}>
                        Expires {card.expiry}
                      </div>
                    </div>
                  </div>

                  {card.isDefault ? (
                    <span className="text-[12.5px]" style={{ color: t.ink3 }}>
                      Active default
                    </span>
                  ) : (
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setCards((prev) =>
                            prev.map((c) => ({ ...c, isDefault: c.id === card.id }))
                          );
                          onActionNotice(
                            `${card.brand} •••• ${card.last4} set as default`
                          );
                        }}
                        className="text-[12.5px] font-semibold cursor-pointer hover:underline"
                        style={{ color: t.primary }}
                      >
                        Set default
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCards((prev) => prev.filter((c) => c.id !== card.id));
                          onActionNotice(`Removed ${card.brand} •••• ${card.last4}`);
                        }}
                        className="h-[30px] px-3 rounded-[4px] border text-[12px] font-semibold cursor-pointer"
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.dangerBorder,
                          color: t.dangerInk,
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setModal(null)}
              className="w-full h-[38px] rounded-[4px] border text-[13px] font-semibold cursor-pointer"
              style={{
                backgroundColor: t.surface,
                borderColor: t.borderStrong,
                color: t.ink1,
              }}
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* ── MODAL 2: PAUSE SUBSCRIPTION ── */}
      {modal === "pause" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setModal(null)}
          />
          <div
            className="relative z-10 w-[460px] max-w-full rounded-[8px] border shadow-2xl p-6 space-y-4"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div>
              <div
                className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ink3 }}
              >
                SUBSCRIPTION
              </div>
              <h2 className="text-[20px] font-bold mt-1" style={{ color: t.ink1 }}>
                Pause subscription
              </h2>
              <p className="text-[13px] mt-1" style={{ color: t.ink2 }}>
                Choose how long to hold billing. Your projects and data stay preserved while paused.
              </p>
            </div>

            <div className="space-y-2.5">
              {PAUSE_OPTIONS.map((opt) => {
                const selected = pauseOption === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPauseOption(opt.id)}
                    className="w-full px-4 py-3 rounded-[6px] border flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                    style={{
                      backgroundColor: selected ? t.wash : t.surface,
                      borderColor: selected ? t.primary : t.border,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
                        style={{
                          borderColor: selected ? t.primary : t.borderStrong,
                        }}
                      >
                        {selected && (
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: t.primary }}
                          />
                        )}
                      </span>
                      <span
                        className="text-[13.5px] font-semibold"
                        style={{ color: t.ink1 }}
                      >
                        {opt.label}
                      </span>
                    </div>
                    <span className="text-[12.5px]" style={{ color: t.ink3 }}>
                      {opt.sub}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="h-[38px] rounded-[4px] border text-[13px] font-semibold cursor-pointer"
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
                  setSubscriptionStatus("paused");
                  setModal(null);
                  onActionNotice(`Subscription paused (${selectedPause.label})`);
                }}
                className="h-[38px] rounded-[4px] text-[13px] font-semibold cursor-pointer"
                style={{ backgroundColor: t.primary, color: t.primaryText }}
              >
                {selectedPause.cta}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL 3: CANCEL SUBSCRIPTION ── */}
      {modal === "cancel" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setModal(null)}
          />
          <div
            className="relative z-10 w-[460px] max-w-full rounded-[8px] border shadow-2xl p-6 space-y-4"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div
              className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.ink3 }}
            >
              SUBSCRIPTION CANCELLATION
            </div>

            <div className="flex items-center gap-3">
              <span
                className="w-9 h-9 rounded-[6px] border flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: t.dangerBg,
                  borderColor: t.dangerBorder,
                  color: t.dangerStripe,
                }}
              >
                <WkIcon name="alert-triangle" size={16} />
              </span>
              <h2 className="text-[20px] font-bold" style={{ color: t.ink1 }}>
                Cancel subscription?
              </h2>
            </div>

            <p className="text-[13.5px] leading-[21px]" style={{ color: t.ink2 }}>
              Your Professional features stay active until December 28, 2026. After that date your account moves to Free and no further charges occur.
            </p>

            <div
              className="p-4 rounded-[6px] border flex items-center justify-between gap-3"
              style={{ backgroundColor: t.ground, borderColor: t.border }}
            >
              <div>
                <div className="text-[14px] font-bold" style={{ color: t.ink1 }}>
                  Professional
                </div>
                <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                  Access ends Dec 28, 2026
                </div>
              </div>
              <span className="text-[14px] font-bold tabular-nums" style={{ color: t.ink1 }}>
                $49.99 / mo
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="h-[38px] rounded-[4px] border text-[13px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                Keep plan
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubscriptionStatus("cancelled");
                  setModal(null);
                  onActionNotice("Subscription scheduled to cancel Dec 28, 2026");
                }}
                className="h-[38px] rounded-[4px] border text-[13px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: t.dangerBg,
                  borderColor: t.dangerBorder,
                  color: t.dangerInk,
                }}
              >
                Cancel subscription
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
