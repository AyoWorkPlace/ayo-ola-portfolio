"use client";

import React, { useEffect, useRef, useState } from "react";
import { ValeGlyph, WkIcon, type WkIconName } from "./WkIcon";
import { WkShellLayoutContext } from "./WkPageLayout";
import { type WkThemeMode, type WkThemeTokens } from "./wkTokens";
import type { WkRole } from "./workData";

export type WkNavId =
  | "console"
  | "work"
  | "inbox"
  | "money"
  | "workforce"
  | "today"
  | "find-work"
  | "reputation"
  | "earnings"
  | "help"
  | "account"
  // Account drill-down items
  | "acc-profile"
  | "acc-expertise"
  | "acc-portfolio"
  | "acc-rates"
  | "acc-teams"
  | "acc-vale"
  | "acc-settings"
  | "acc-security"
  | "acc-billing"
  | "acc-referrals"
  | "acc-reviews"
  | "acc-signout"
  // Help & Support drill-down items
  | "help-hub"
  | "help-tickets"
  | "help-new-ticket";

export interface WkNoticePayload {
  kind: "scope" | "info";
  title: string;
  detail?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface WkShellProps {
  t: WkThemeTokens;
  themeMode: WkThemeMode;
  onToggleTheme: () => void;
  role: WkRole;
  onChangeRole: (role: WkRole) => void;
  sidebarMode: "main" | "account" | "help";
  onExitAccountSidebar: () => void;
  activeNav: WkNavId;
  onSelectNav: (nav: WkNavId) => void;
  helpGuides?: Array<{ id: string; label: string }>;
  activeGuideId?: string | null;
  onSelectGuide?: (guideId: string) => void;
  helpTicketCount?: number;
  breadcrumbRoot: string;
  breadcrumbCurrent?: string;
  onClickBreadcrumbRoot?: () => void;
  forceMobile?: boolean;
  forceTablet?: boolean;
  interactive?: boolean;
  notice?: WkNoticePayload | null;
  onDismissNotice?: () => void;
  children: React.ReactNode;
}

interface NavDef {
  id: WkNavId;
  label: string;
  icon: WkIconName | "vale";
  badge?: number;
  chevron?: boolean;
  implemented?: boolean;
}

const EMPLOYER_NAV: NavDef[] = [
  { id: "console", label: "Console", icon: "grid" },
  { id: "work", label: "Work", icon: "briefcase", implemented: true },
  { id: "inbox", label: "Inbox", icon: "envelope", badge: 3 },
  { id: "money", label: "Money", icon: "wallet", chevron: true, implemented: true },
  { id: "workforce", label: "Workforce", icon: "people", implemented: true },
];

const TALENT_NAV: NavDef[] = [
  { id: "today", label: "Today", icon: "grid" },
  { id: "find-work", label: "Find Work", icon: "search" },
  { id: "work", label: "My Work", icon: "briefcase", implemented: true },
  { id: "inbox", label: "Inbox", icon: "envelope", badge: 3 },
  { id: "reputation", label: "Reputation", icon: "star", implemented: true },
];

const TALENT_DESKTOP_NAV: NavDef[] = [
  ...TALENT_NAV,
  { id: "earnings", label: "Earnings", icon: "wallet", chevron: true },
];

const FOOTER_NAV: NavDef[] = [
  { id: "help", label: "Help", icon: "help", chevron: true, implemented: true },
  { id: "account", label: "Account", icon: "person", chevron: true, implemented: true },
];

const EMPLOYER_ACCOUNT_NAV: NavDef[] = [
  { id: "acc-profile", label: "Profile", icon: "person" },
  { id: "acc-security", label: "Security", icon: "shield-check" },
  { id: "acc-teams", label: "Team Management", icon: "people", implemented: true },
  { id: "acc-vale", label: "Vale", icon: "vale" },
  { id: "acc-settings", label: "Settings", icon: "gear" },
  { id: "acc-billing", label: "Plan & billing", icon: "credit-card", implemented: true },
  { id: "acc-referrals", label: "Referrals", icon: "share", implemented: true },
  { id: "acc-reviews", label: "Reviews", icon: "star", implemented: true },
];

const TALENT_ACCOUNT_NAV: NavDef[] = [
  { id: "acc-profile", label: "Profile", icon: "person" },
  { id: "acc-expertise", label: "Expertise", icon: "award" },
  { id: "acc-portfolio", label: "Portfolio", icon: "briefcase" },
  { id: "acc-rates", label: "Rates", icon: "dollar" },
  { id: "acc-teams", label: "Teams", icon: "people", implemented: true },
  { id: "acc-vale", label: "Vale", icon: "vale" },
  { id: "acc-settings", label: "Settings", icon: "gear" },
  { id: "acc-security", label: "Security", icon: "shield-check" },
  { id: "acc-billing", label: "Plan & billing", icon: "credit-card", implemented: true },
  { id: "acc-referrals", label: "Referrals", icon: "share", implemented: true },
  { id: "acc-reviews", label: "Reviews", icon: "star", implemented: true },
];

export function WkShell({
  t,
  themeMode,
  onToggleTheme,
  role,
  onChangeRole,
  sidebarMode,
  onExitAccountSidebar,
  activeNav,
  onSelectNav,
  helpGuides = [],
  activeGuideId = null,
  onSelectGuide,
  helpTicketCount = 4,
  breadcrumbRoot,
  breadcrumbCurrent,
  onClickBreadcrumbRoot,
  forceMobile = false,
  forceTablet = false,
  interactive = true,
  notice,
  onDismissNotice,
  children,
}: WkShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [measuredWidth, setMeasuredWidth] = useState<number>(forceMobile ? 390 : 1440);
  const [bottomSheetOpen, setBottomSheetOpen] = useState(false);
  const [valeDrawerOpen, setValeDrawerOpen] = useState(false);

  // Detect Phone & Tablet viewports automatically (< 1024px) when interactive
  useEffect(() => {
    if (!interactive || forceMobile) {
      setMeasuredWidth(forceMobile ? 390 : 1440);
      return;
    }
    const el = rootRef.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setMeasuredWidth(el.clientWidth);
    };
    update();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }
  }, [interactive, forceMobile]);

  // Close open shell drawers cleanly on Escape before parent popout intercepts
  useEffect(() => {
    if (!bottomSheetOpen && !valeDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setBottomSheetOpen(false);
        setValeDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [bottomSheetOpen, valeDrawerOpen]);

  // Close bottom sheet automatically when leaving sub-mode
  useEffect(() => {
    if (sidebarMode === "main") setBottomSheetOpen(false);
  }, [sidebarMode]);

  const isCompactShell =
    forceMobile || forceTablet || (interactive && measuredWidth < 1024);
  const isTabletOrWider =
    !forceMobile && (forceTablet || measuredWidth >= 560);

  const helpTopNav: NavDef[] = [
    { id: "help-hub", label: "Help & Guides", icon: "book", implemented: true },
    {
      id: "help-tickets",
      label: "My Tickets",
      icon: "ticket",
      badge: helpTicketCount > 0 ? helpTicketCount : undefined,
      implemented: true,
    },
    { id: "help-new-ticket", label: "New Ticket", icon: "plus-circle", implemented: true },
  ];

  const desktopNavItems =
    sidebarMode === "help"
      ? helpTopNav
      : sidebarMode === "account"
      ? role === "employer"
        ? EMPLOYER_ACCOUNT_NAV
        : TALENT_ACCOUNT_NAV
      : role === "employer"
      ? EMPLOYER_NAV
      : TALENT_DESKTOP_NAV;

  const bottomNavItems = role === "employer" ? EMPLOYER_NAV : TALENT_NAV;
  const userName = role === "employer" ? "Ebi Okafor" : "Tara Adeyemi";
  const userInitials = role === "employer" ? "EO" : "TA";

  const renderNavList = (items: NavDef[], closeAfter?: boolean) => (
    <div className="flex flex-col gap-0.5 w-full">
      {items.map((item) => {
        const isActive = item.id === activeNav;
        return (
          <button
            key={item.id}
            type="button"
            disabled={!interactive}
            onClick={() => {
              onSelectNav(item.id);
              if (closeAfter) setBottomSheetOpen(false);
            }}
            className="w-full flex items-center h-[42px] rounded-[4px] transition-colors cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
            style={{
              backgroundColor: isActive ? t.wash : "transparent",
              color: isActive ? t.primary : t.ink2,
              fontWeight: isActive ? 600 : 400,
              outlineColor: t.primary,
            }}
          >
            <span
              className="w-[3px] h-full rounded-l-[4px] shrink-0"
              style={{
                backgroundColor: isActive ? t.primary : "transparent",
              }}
            />
            <span className="flex items-center justify-between flex-1 px-3 gap-2.5 text-[14px] leading-5">
              <span className="flex items-center gap-3 min-w-0">
                {item.icon === "vale" ? (
                  <ValeGlyph
                    size={15}
                    color={isActive ? t.primary : t.ink3}
                  />
                ) : (
                  <WkIcon
                    name={item.icon}
                    size={16}
                    style={{ color: isActive ? t.primary : t.ink3 }}
                  />
                )}
                <span className="truncate">{item.label}</span>
              </span>
              {typeof item.badge === "number" && (
                <span
                  className="inline-flex items-center justify-center min-w-[22px] h-[20px] px-1.5 rounded-[4px] text-[11px] font-semibold"
                  style={
                    sidebarMode === "help"
                      ? {
                          backgroundColor: isActive ? t.surface : t.ground,
                          border: `1px solid ${isActive ? t.washBorder : t.border}`,
                          color: isActive ? t.primary : t.ink2,
                        }
                      : {
                          backgroundColor: t.primary,
                          color: t.primaryText,
                        }
                  }
                >
                  {item.badge}
                </span>
              )}
              {item.chevron && (
                <WkIcon name="chevron-right" size={12} style={{ color: t.ink3 }} />
              )}
            </span>
          </button>
        );
      })}
    </div>
  );

  const renderDesktopSidebarBody = () => (
    <>
      <div className="flex flex-col">
        {/* Brand Bar */}
        <div className="h-[56px] px-5 flex items-center justify-between">
          <button
            type="button"
            disabled={!interactive}
            onClick={() => {
              if (sidebarMode !== "main") onExitAccountSidebar();
              else onClickBreadcrumbRoot?.();
            }}
            className="flex items-center cursor-pointer"
            aria-label="Wkforce Home"
          >
            <img
              src="/projects/wkforce/wkforce-logo.png"
              alt="Wkforce"
              className="h-[24px] w-auto object-contain"
              style={{
                filter:
                  themeMode === "dark" ? "brightness(0) invert(1)" : "none",
              }}
            />
          </button>
        </div>

        {/* Account or Help Drill-down Back Header */}
        {(sidebarMode === "account" || sidebarMode === "help") && (
          <div
            className="px-4 py-2.5 border-b"
            style={{ borderColor: t.border }}
          >
            <button
              type="button"
              disabled={!interactive}
              onClick={onExitAccountSidebar}
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold cursor-pointer hover:opacity-80"
              style={{ color: t.ink1 }}
            >
              <WkIcon name="arrow-left" size={13} style={{ color: t.ink2 }} />
              <span>{sidebarMode === "help" ? "Help & Support" : "Account"}</span>
            </button>
          </div>
        )}

        {/* Primary, Account, or Help Top Nav */}
        <nav className="px-3 py-3" aria-label="Workspace navigation">
          {renderNavList(desktopNavItems, false)}
        </nav>

        {/* GETTING STARTED GUIDES List inside Help Sidebar */}
        {sidebarMode === "help" && helpGuides.length > 0 && (
          <div
            className="px-3 py-3 border-t space-y-1"
            style={{ borderColor: t.border }}
          >
            <div
              className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.08em]"
              style={{ color: t.ink3 }}
            >
              GETTING STARTED GUIDES
            </div>
            {helpGuides.map((g) => {
              const isGuideActive = activeGuideId === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  disabled={!interactive}
                  onClick={() => onSelectGuide?.(g.id)}
                  className="w-full text-left px-3 py-2 rounded-[4px] text-[13px] transition-colors cursor-pointer truncate"
                  style={{
                    backgroundColor: isGuideActive ? t.wash : "transparent",
                    color: isGuideActive ? t.primary : t.ink2,
                    fontWeight: isGuideActive ? 600 : 400,
                  }}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer Nav */}
      <div className="px-3 py-3 border-t" style={{ borderColor: t.border }}>
        {sidebarMode === "account" || sidebarMode === "help" ? (
          <button
            type="button"
            disabled={!interactive}
            onClick={() => onSelectNav("acc-signout")}
            className="w-full flex items-center gap-3 px-3.5 h-[40px] rounded-[4px] text-[14px] cursor-pointer"
            style={{ color: t.ink2 }}
          >
            <WkIcon name="logout" size={15} style={{ color: t.ink3 }} />
            <span>Sign out</span>
          </button>
        ) : (
          renderNavList(FOOTER_NAV, false)
        )}
      </div>
    </>
  );

  return (
    <div
      ref={rootRef}
      className={`relative flex w-full text-left ${
        interactive ? "h-full overflow-hidden" : "min-h-full"
      }`}
      style={{
        backgroundColor: t.ground,
        color: t.ink1,
        colorScheme: themeMode,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Desktop Left Sidebar (260px — ONLY on Desktop >= 1024px) */}
      {!isCompactShell && (
        <aside
          className={`w-[260px] shrink-0 flex flex-col justify-between border-r select-none ${
            interactive ? "h-full overflow-y-auto no-scrollbar" : "min-h-[900px]"
          }`}
          style={{
            backgroundColor: t.surface,
            borderColor: t.border,
          }}
        >
          {renderDesktopSidebarBody()}
        </aside>
      )}

      {/* Center Column: Fixed Topbar + Internal Scroll Container + Mobile/Tablet Bottom Bar */}
      <div
        className={`flex-1 min-w-0 flex flex-col relative ${
          interactive ? "h-full overflow-hidden" : ""
        }`}
      >
        {/* Topbar (56px — fixed in place) */}
        <header
          className={`z-30 h-[56px] flex items-center justify-between border-b shrink-0 ${
            isCompactShell ? "px-4 gap-2" : "px-8 gap-4"
          }`}
          style={{
            backgroundColor: t.surface,
            borderColor: t.border,
          }}
        >
          {/* Left: Clean Page Title / Breadcrumb (No left hamburger on Phone/Tablet!) */}
          <div className="flex items-center gap-2 text-[15px] min-w-0">
            <button
              type="button"
              disabled={!interactive || !breadcrumbCurrent}
              onClick={() => onClickBreadcrumbRoot?.()}
              className={`truncate ${
                breadcrumbCurrent ? "cursor-pointer hover:underline" : "font-bold"
              }`}
              style={{
                color: breadcrumbCurrent ? t.ink3 : t.ink1,
                fontWeight: breadcrumbCurrent ? 500 : 700,
              }}
            >
              {breadcrumbRoot}
            </button>
            {breadcrumbCurrent && (
              <>
                <WkIcon
                  name="chevron-right"
                  size={11}
                  style={{ color: t.ink3 }}
                />
                <span
                  className="font-semibold truncate text-[14px]"
                  style={{ color: t.ink1 }}
                >
                  {breadcrumbCurrent}
                </span>
              </>
            )}
          </div>

          {/* Right: Role Switcher + Theme + Help (compact) + Avatar (→ Account!) + Submenu Sheet Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Role Switcher (Employer vs Talent) */}
            <div
              className="inline-flex items-center p-0.5 rounded-[4px] border text-[11px] font-medium"
              style={{
                backgroundColor: t.ground,
                borderColor: t.border,
              }}
              role="group"
              aria-label="Switch perspective"
            >
              <button
                type="button"
                disabled={!interactive}
                onClick={() => onChangeRole("employer")}
                className="px-2 py-1 rounded-[3px] transition-colors cursor-pointer"
                style={{
                  backgroundColor: role === "employer" ? t.surface : "transparent",
                  color: role === "employer" ? t.primary : t.ink3,
                  fontWeight: role === "employer" ? 600 : 500,
                  boxShadow:
                    role === "employer" ? "0 1px 2px rgba(0,0,0,0.06)" : "none",
                }}
              >
                Employer
              </button>
              <button
                type="button"
                disabled={!interactive}
                onClick={() => onChangeRole("talent")}
                className="px-2 py-1 rounded-[3px] transition-colors cursor-pointer"
                style={{
                  backgroundColor: role === "talent" ? t.surface : "transparent",
                  color: role === "talent" ? t.primary : t.ink3,
                  fontWeight: role === "talent" ? 600 : 500,
                  boxShadow:
                    role === "talent" ? "0 1px 2px rgba(0,0,0,0.06)" : "none",
                }}
              >
                Talent
              </button>
            </div>

            {/* Theme Switcher */}
            <button
              type="button"
              disabled={!interactive}
              onClick={onToggleTheme}
              title={
                themeMode === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
              }
              className="w-8 h-8 rounded-[4px] border flex items-center justify-center transition-colors cursor-pointer"
              style={{
                borderColor: t.border,
                backgroundColor: t.surface,
                color: t.ink2,
              }}
              aria-label="Toggle Wkforce theme"
            >
              <WkIcon name={themeMode === "light" ? "moon" : "sun"} size={14} />
            </button>

            {/* Compact Help Quick Button on Phone/Tablet */}
            {isCompactShell && sidebarMode !== "help" && (
              <button
                type="button"
                disabled={!interactive}
                onClick={() => onSelectNav("help")}
                title="Open Help & Support"
                className="w-8 h-8 rounded-[4px] border flex items-center justify-center transition-colors cursor-pointer"
                style={{
                  borderColor: t.border,
                  backgroundColor: t.surface,
                  color: t.ink2,
                }}
                aria-label="Open Help & Support"
              >
                <WkIcon name="help" size={14} />
              </button>
            )}

            {/* User Identity & Avatar — Clicking ALWAYS navigates to Account! */}
            {(!isCompactShell || sidebarMode === "main") && (
              <button
                type="button"
                disabled={!interactive}
                onClick={() => onSelectNav("account")}
                title="Open Account"
                className="flex items-center gap-2 pl-0.5 cursor-pointer group"
                aria-label={`Open Account (${userName})`}
              >
                {isTabletOrWider && (
                  <span
                    className="text-[13px] font-medium group-hover:underline"
                    style={{ color: t.ink2 }}
                  >
                    {userName}
                  </span>
                )}
                <span
                  className="w-[32px] h-[32px] rounded-[4px] border flex items-center justify-center text-[11px] font-semibold transition-colors"
                  style={{
                    backgroundColor: t.wash,
                    borderColor: t.washBorder,
                    color: t.primary,
                  }}
                >
                  {userInitials}
                </span>
              </button>
            )}

            {/* Phone & Tablet Sub-Navigation Bottom Sheet Toggle (Screenshots 1 & 2) */}
            {isCompactShell && sidebarMode !== "main" && (
              <div className="flex items-center gap-2">
                {isTabletOrWider && (
                  <span
                    className="text-[13px] font-medium"
                    style={{ color: t.ink2 }}
                  >
                    {userName}
                  </span>
                )}
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => setBottomSheetOpen((v) => !v)}
                  className="w-9 h-9 rounded-[6px] border flex items-center justify-center cursor-pointer transition-colors"
                  style={
                    bottomSheetOpen
                      ? {
                          backgroundColor: t.wash,
                          borderColor: t.washBorder,
                          color: t.primary,
                        }
                      : {
                          backgroundColor: t.surface,
                          borderColor: t.borderStrong,
                          color: t.ink1,
                        }
                  }
                  aria-label={
                    bottomSheetOpen
                      ? "Close section menu"
                      : "Open section menu"
                  }
                >
                  <WkIcon name={bottomSheetOpen ? "x" : "menu"} size={17} />
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Main Canvas Host (Views manage their own pinned headers + scrollable body) */}
        <WkShellLayoutContext.Provider value={{ isCompactShell }}>
          <main
            className={`@container flex-1 min-h-0 w-full flex flex-col ${
              interactive ? "overflow-hidden" : ""
            }`}
          >
            {children}
          </main>
        </WkShellLayoutContext.Provider>

        {/* Phone & Tablet Fixed Bottom Navigation Bar (5 Icons, Purple Top Indicator on Active — Screenshots 1 & 3) */}
        {isCompactShell && (
          <nav
            aria-label="Primary mobile navigation"
            className="shrink-0 z-30 h-[56px] border-t grid grid-cols-5"
            style={{
              backgroundColor: t.surface,
              borderColor: t.border,
            }}
          >
            {bottomNavItems.map((item) => {
              const isActive =
                sidebarMode === "main" && item.id === activeNav;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={!interactive}
                  onClick={() => {
                    setBottomSheetOpen(false);
                    onSelectNav(item.id);
                  }}
                  title={item.label}
                  aria-label={item.label}
                  className="relative h-full flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  style={{
                    backgroundColor: isActive ? t.wash : "transparent",
                    color: isActive ? t.primary : t.ink3,
                  }}
                >
                  {/* Top Active Indicator Bar */}
                  {isActive && (
                    <span
                      className="absolute top-0 inset-x-3 h-[2.5px] rounded-b-full"
                      style={{ backgroundColor: t.primary }}
                    />
                  )}
                  <WkIcon
                    name={item.icon === "vale" ? "agent" : item.icon}
                    size={18}
                  />
                  {typeof item.badge === "number" && (
                    <span
                      className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-[4px] text-[10px] font-bold"
                      style={{
                        backgroundColor: t.primary,
                        color: t.primaryText,
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        )}

        {/* Phone & Tablet Bottom Sheet for Account & Help Sub-Navigation (Screenshot 2!) */}
        {isCompactShell && bottomSheetOpen && sidebarMode !== "main" && (
          <div className="absolute inset-x-0 top-[56px] bottom-0 z-40 flex flex-col justify-end">
            <div
              className="absolute inset-0 bg-black/35"
              onClick={() => setBottomSheetOpen(false)}
            />
            <div
              className="relative z-10 w-full max-h-[82%] border-t shadow-2xl flex flex-col overflow-hidden"
              style={{
                backgroundColor: t.surface,
                borderColor: t.border,
              }}
            >
              {/* Sheet Header: ← Account / ← Help & Support */}
              <div
                className="px-4 py-3.5 border-b flex items-center justify-between shrink-0"
                style={{ borderColor: t.border }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setBottomSheetOpen(false);
                    onExitAccountSidebar();
                  }}
                  className="inline-flex items-center gap-2.5 text-[15px] font-bold cursor-pointer"
                  style={{ color: t.ink1 }}
                >
                  <WkIcon name="arrow-left" size={14} style={{ color: t.ink2 }} />
                  <span>
                    {sidebarMode === "help" ? "Help & Support" : "Account"}
                  </span>
                </button>
                {sidebarMode === "account" && (
                  <button
                    type="button"
                    onClick={() => {
                      setBottomSheetOpen(false);
                      onSelectNav("help");
                    }}
                    className="text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                    style={{ color: t.primary }}
                  >
                    <WkIcon name="help" size={13} />
                    <span>Help &amp; Support</span>
                  </button>
                )}
              </div>

              {/* Sheet Scrollable Items */}
              <div className="flex-1 overflow-y-auto px-3 py-2.5 space-y-2">
                {renderNavList(desktopNavItems, true)}

                {sidebarMode === "help" && helpGuides.length > 0 && (
                  <div
                    className="pt-2.5 mt-2 border-t space-y-0.5"
                    style={{ borderColor: t.border }}
                  >
                    <div
                      className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.08em]"
                      style={{ color: t.ink3 }}
                    >
                      GETTING STARTED GUIDES
                    </div>
                    {helpGuides.map((g) => {
                      const isGuideActive = activeGuideId === g.id;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => {
                            onSelectGuide?.(g.id);
                            setBottomSheetOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-[4px] text-[13.5px] cursor-pointer truncate"
                          style={{
                            backgroundColor: isGuideActive ? t.wash : "transparent",
                            color: isGuideActive ? t.primary : t.ink2,
                            fontWeight: isGuideActive ? 600 : 400,
                          }}
                        >
                          {g.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Sheet Footer: Sign out */}
              <div
                className="px-3 py-2.5 border-t shrink-0"
                style={{ borderColor: t.border }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setBottomSheetOpen(false);
                    onSelectNav("acc-signout");
                  }}
                  className="w-full flex items-center gap-3 px-3.5 h-[40px] rounded-[4px] text-[14px] cursor-pointer"
                  style={{ color: t.ink2 }}
                >
                  <WkIcon name="logout" size={15} style={{ color: t.ink3 }} />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Top-Center Interactive Notice Banner (High-Visibility, Dismissible) */}
        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="absolute top-[66px] inset-x-3 sm:inset-x-6 z-50 flex justify-center pointer-events-none"
          >
            <div
              className="pointer-events-auto w-full max-w-[560px] rounded-[8px] border shadow-xl overflow-hidden flex"
              style={{
                backgroundColor: t.surface,
                borderColor:
                  notice.kind === "scope" ? t.primary : t.washBorder,
                color: t.ink1,
              }}
            >
              <span
                className="w-[4px] shrink-0"
                style={{
                  backgroundColor:
                    notice.kind === "scope" ? t.primary : t.okStripe,
                }}
              />
              <div className="flex-1 min-w-0 px-3.5 py-3 flex items-start gap-3">
                <span
                  className="w-7 h-7 rounded-[4px] border flex items-center justify-center shrink-0 mt-0.5"
                  style={
                    notice.kind === "scope"
                      ? {
                          backgroundColor: t.wash,
                          borderColor: t.washBorder,
                          color: t.primary,
                        }
                      : {
                          backgroundColor: t.okBg,
                          borderColor: t.okBorder,
                          color: t.okStripe,
                        }
                  }
                >
                  <WkIcon
                    name={notice.kind === "scope" ? "info-circle" : "check-circle"}
                    size={14}
                  />
                </span>
                <div className="flex-1 min-w-0 space-y-1">
                  <div
                    className="text-[13px] font-semibold leading-[18px]"
                    style={{ color: t.ink1 }}
                  >
                    {notice.title}
                  </div>
                  {notice.detail && (
                    <p
                      className="text-[12px] leading-[17.5px]"
                      style={{ color: t.ink2 }}
                    >
                      {notice.detail}
                    </p>
                  )}
                  {notice.actionLabel && notice.onAction && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          notice.onAction?.();
                          onDismissNotice?.();
                        }}
                        className="inline-flex items-center gap-1 text-[12px] font-semibold cursor-pointer hover:underline"
                        style={{ color: t.primary }}
                      >
                        <span>{notice.actionLabel}</span>
                        <WkIcon name="arrow-right" size={11} />
                      </button>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onDismissNotice}
                  aria-label="Dismiss notification"
                  className="w-7 h-7 rounded-[4px] border flex items-center justify-center shrink-0 cursor-pointer transition-colors hover:opacity-80"
                  style={{
                    backgroundColor: t.ground,
                    borderColor: t.border,
                    color: t.ink2,
                  }}
                >
                  <WkIcon name="x" size={14} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Right Vertical VALE Rail (fixed in place, Desktop >= 1024px only) */}
      {!isCompactShell && (
        <div
          className={`w-[38px] shrink-0 border-l flex flex-col items-center pt-4 gap-3 select-none ${
            interactive ? "h-full" : "min-h-[900px]"
          }`}
          style={{
            backgroundColor: t.surface,
            borderColor: t.border,
          }}
        >
          <button
            type="button"
            disabled={!interactive}
            onClick={() => setValeDrawerOpen((v) => !v)}
            className="flex flex-col items-center gap-2.5 py-1.5 px-1 rounded-[4px] hover:opacity-80 transition-opacity cursor-pointer"
            title="Toggle Vale workspace assistant"
            style={{ color: t.primary }}
          >
            <ValeGlyph size={16} color={t.primary} />
            <span
              className="text-[9px] font-semibold tracking-[0.22em] leading-[1.6]"
              style={{
                color: t.primary,
                writingMode: "vertical-rl",
                textOrientation: "upright",
              }}
            >
              VALE
            </span>
          </button>
        </div>
      )}

      {/* Subtle Slide-over Vale Helper Drawer */}
      {valeDrawerOpen && !isCompactShell && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/25"
            onClick={() => setValeDrawerOpen(false)}
          />
          <div
            className="relative z-10 w-[360px] max-w-[90vw] h-full border-l flex flex-col shadow-xl"
            style={{
              backgroundColor: t.surface,
              borderColor: t.border,
            }}
          >
            <div
              className="px-5 py-4 border-b flex items-center justify-between"
              style={{ borderColor: t.border }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="w-7 h-7 rounded-[4px] border flex items-center justify-center"
                  style={{
                    backgroundColor: t.wash,
                    borderColor: t.washBorder,
                    color: t.primary,
                  }}
                >
                  <ValeGlyph size={14} color={t.primary} />
                </span>
                <div>
                  <div className="text-[14px] font-semibold" style={{ color: t.ink1 }}>
                    Vale Assistant
                  </div>
                  <div className="text-[11px]" style={{ color: t.ink3 }}>
                    WKforce managed agent · Context-aware
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setValeDrawerOpen(false)}
                className="w-7 h-7 rounded-[4px] border flex items-center justify-center cursor-pointer"
                style={{ borderColor: t.border, color: t.ink2 }}
              >
                <WkIcon name="x" size={14} />
              </button>
            </div>
            <div className="p-5 flex-1 overflow-y-auto space-y-4 text-[13px] leading-relaxed">
              <div
                className="p-3.5 rounded-[8px] border"
                style={{
                  backgroundColor: t.wash,
                  borderColor: t.washBorder,
                }}
              >
                <div
                  className="text-[11px] font-semibold uppercase tracking-wider mb-1"
                  style={{ color: t.primary }}
                >
                  WORKSPACE BRIEFING
                </div>
                <p style={{ color: t.ink2 }}>
                  {role === "employer"
                    ? "Bright Path Studio has 8 items waiting on your review, 3 connected agents in Workforce, and an upcoming Professional → Enterprise plan transition on Dec 8."
                    : "You have 2 deliverables ready to submit on Fleet logistics dashboard ($3,200.00 funded), 1 client counteroffer, and a 4.83 personal reputation across 23 reviews."}
                </p>
              </div>
              <div
                className="p-3.5 rounded-[8px] border"
                style={{
                  backgroundColor: t.ground,
                  borderColor: t.border,
                }}
              >
                <div
                  className="text-[12px] font-semibold mb-1.5"
                  style={{ color: t.ink1 }}
                >
                  Available live flows
                </div>
                <ul className="space-y-1.5 text-[12px]" style={{ color: t.ink2 }}>
                  <li>• Work / My Work (List, Detail, Drawers &amp; Plan Tab)</li>
                  <li>• Workforce &amp; AI Agents Directory</li>
                  <li>• Account → Teams, Plan &amp; Billing, Referrals &amp; Reviews</li>
                  <li>• Help &amp; Support (8 Guides, Tickets &amp; Live Threads)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
