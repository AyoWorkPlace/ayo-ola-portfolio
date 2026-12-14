"use client";

import React, { useEffect, useState } from "react";
import { WkShell, type WkNavId, type WkNoticePayload } from "./WkShell";
import { WK_THEMES, type WkThemeMode } from "./wkTokens";
import {
  EMPLOYER_WORK_ITEMS,
  TALENT_WORK_ITEMS,
  type WkRole,
  type WorkItemRecord,
} from "./workData";
import { WorkListView } from "./WorkListView";
import { WorkDetailView } from "./WorkDetailView";
import { WorkforceView } from "./WorkforceView";
import { BillingView } from "./BillingView";
import { ReferralsView } from "./ReferralsView";
import { ReviewsView } from "./ReviewsView";
import { TeamsView } from "./TeamsView";
import { HelpCenterView, type HelpScreen } from "./HelpCenterView";
import { GETTING_STARTED_GUIDES } from "./helpCenterData";

export interface WkforceAppProps {
  forceMobile?: boolean;
  forceTablet?: boolean;
  interactive?: boolean;
  initialRole?: WkRole;
  initialItemId?: string | null;
  onBreadcrumbChange?: (slug: string) => void;
}

type ActiveViewId =
  | "work"
  | "workforce"
  | "acc-teams"
  | "acc-billing"
  | "acc-referrals"
  | "acc-reviews"
  | "help";

interface ScopeNoticeDef {
  title: string;
  detail: string;
  jumpTo?: ActiveViewId;
  actionLabel?: string;
}

const OUT_OF_SCOPE_NOTICES: Partial<Record<WkNavId, ScopeNoticeDef>> = {
  console: {
    title: "Console — Not part of this interactive slice",
    detail:
      "This hosted preview only includes the 5 Wkforce modules I personally designed and engineered: Work, Workforce & AI Agents, Plan & Billing / Referrals / Reviews, Teams, and Help & Support. Console was owned by another team member, so it stays inactive here for accurate attribution.",
    jumpTo: "work",
    actionLabel: "Explore Work List & Detail",
  },
  today: {
    title: "Today — Not part of this interactive slice",
    detail:
      "This Talent workspace preview includes the modules I directly owned (My Work, Reputation / Reviews, Teams, Plan & Billing, Referrals, and Help & Support). The Today dashboard was outside my assigned scope and is intentionally inactive here.",
    jumpTo: "work",
    actionLabel: "Open My Work",
  },
  "find-work": {
    title: "Find Work — Not part of this interactive slice",
    detail:
      "Marketplace discovery was owned separately from my product scope. You can inspect my full Talent flows across My Work, Teams (Leader & Member), Reviews, and Help & Support.",
    jumpTo: "work",
    actionLabel: "Open My Work",
  },
  inbox: {
    title: "Inbox — Not part of this interactive slice",
    detail:
      "Global messaging was led by another designer, so it is intentionally inactive here. To see conversation & channel UI I designed, open any Work item and switch to the Collaboration → Messages tab.",
    jumpTo: "work",
    actionLabel: "Go to Work Collaboration",
  },
  earnings: {
    title: "Earnings — Preview Plan & Billing instead",
    detail:
      "Payout ledger views were outside my primary scope. You can explore my complete subscription, usage limits, 3-step plan checkout, and payment method flows under Account → Plan & billing.",
    jumpTo: "acc-billing",
    actionLabel: "Open Plan & billing",
  },
  "acc-profile": {
    title: "Profile — Outside this interactive preview",
    detail:
      "Only the Account areas I owned end-to-end—Teams, Plan & billing, Referrals, and Reviews—are interactive in this portfolio slice so every screen accurately reflects my personal work.",
    jumpTo: "acc-teams",
    actionLabel: "Explore Teams",
  },
  "acc-expertise": {
    title: "Expertise — Outside this interactive preview",
    detail:
      "Only the Account modules I owned end-to-end (Teams, Plan & billing, Referrals, and Reviews) are interactive here so nothing is misattributed.",
    jumpTo: "acc-teams",
    actionLabel: "Explore Teams",
  },
  "acc-portfolio": {
    title: "Portfolio — Outside this interactive preview",
    detail:
      "Only the Account modules I owned end-to-end (Teams, Plan & billing, Referrals, and Reviews) are interactive here so nothing is misattributed.",
    jumpTo: "acc-teams",
    actionLabel: "Explore Teams",
  },
  "acc-rates": {
    title: "Rates — Outside this interactive preview",
    detail:
      "Only the Account modules I owned end-to-end (Teams, Plan & billing, Referrals, and Reviews) are interactive here so nothing is misattributed.",
    jumpTo: "acc-billing",
    actionLabel: "Open Plan & billing",
  },
  "acc-vale": {
    title: "Vale Preferences — Outside this interactive preview",
    detail:
      "Global AI preference screens were outside my primary scope. You can interact with Vale directly inside any Work item's Collaboration advisory channel, Agent Run Verification, or the desktop right-side VALE drawer.",
    jumpTo: "workforce",
    actionLabel: "Explore AI Agents",
  },
  "acc-settings": {
    title: "Settings — Outside this interactive preview",
    detail:
      "General workspace settings were outside my primary design scope, so this item stays inactive. Explore Teams, Plan & billing, Referrals, or Reviews from this menu.",
    jumpTo: "acc-billing",
    actionLabel: "Open Plan & billing",
  },
  "acc-security": {
    title: "Security — Outside this interactive preview",
    detail:
      "Security & authentication screens were handled separately from my owned flows, so this item stays inactive for honest scope attribution.",
    jumpTo: "acc-reviews",
    actionLabel: "Open Reviews",
  },
  "acc-signout": {
    title: "Portfolio sandbox stays signed in",
    detail:
      "Sign out is disabled in this hosted preview so you can freely switch between Employer (Ebi Okafor) and Talent (Tara Adeyemi) accounts using the top bar toggle.",
  },
};

const SIDEBAR_GUIDES = GETTING_STARTED_GUIDES.map((g) => ({
  id: g.id,
  label: g.sidebarLabel,
}));

export function WkforceApp({
  forceMobile = false,
  forceTablet = false,
  interactive = true,
  initialRole = "employer",
  initialItemId = null,
  onBreadcrumbChange,
}: WkforceAppProps) {
  const [themeMode, setThemeMode] = useState<WkThemeMode>("light");
  const [role, setRole] = useState<WkRole>(initialRole);
  const [activeView, setActiveView] = useState<ActiveViewId>("work");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(
    initialItemId
  );
  const [helpScreen, setHelpScreen] = useState<HelpScreen>("hub");
  const [activeGuideId, setActiveGuideId] = useState<string>("guide-ask-vale");
  const [notice, setNotice] = useState<WkNoticePayload | null>(null);

  const t = WK_THEMES[themeMode];
  const items = role === "employer" ? EMPLOYER_WORK_ITEMS : TALENT_WORK_ITEMS;
  const selectedItem: WorkItemRecord | null =
    items.find((i) => i.id === selectedItemId) ?? null;

  const isAccountView =
    activeView === "acc-teams" ||
    activeView === "acc-billing" ||
    activeView === "acc-referrals" ||
    activeView === "acc-reviews";

  const isHelpView = activeView === "help";

  useEffect(() => {
    if (!onBreadcrumbChange) return;
    if (activeView === "workforce") {
      onBreadcrumbChange("workforce");
      return;
    }
    if (activeView === "acc-teams") {
      onBreadcrumbChange("account/teams");
      return;
    }
    if (activeView === "acc-billing") {
      onBreadcrumbChange("account/billing");
      return;
    }
    if (activeView === "acc-referrals") {
      onBreadcrumbChange("account/referrals");
      return;
    }
    if (activeView === "acc-reviews") {
      onBreadcrumbChange("account/reviews");
      return;
    }
    if (activeView === "help") {
      onBreadcrumbChange(
        helpScreen === "hub" ? "help" : `help/${helpScreen}`
      );
      return;
    }
    const base = role === "employer" ? "work" : "my-work";
    onBreadcrumbChange(
      selectedItem ? `${base}/${selectedItem.id.replace(/^(emp|tal)-/, "")}` : base
    );
  }, [role, activeView, helpScreen, selectedItem, onBreadcrumbChange]);

  const showNotice = (msg: string) => {
    setNotice({ kind: "info", title: msg });
  };

  useEffect(() => {
    if (!notice) return;
    const duration = notice.kind === "scope" ? 8500 : 4000;
    const timer = window.setTimeout(() => setNotice(null), duration);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleChangeRole = (nextRole: WkRole) => {
    if (nextRole === role) return;
    setRole(nextRole);
    setSelectedItemId(null);
    if (nextRole === "talent" && activeView === "workforce") {
      setActiveView("work");
    }
    showNotice(
      nextRole === "employer"
        ? "Switched to Employer Owner view (Ebi Okafor)"
        : "Switched to Talent view (Tara Adeyemi)"
    );
  };

  const handleSelectNav = (nav: WkNavId) => {
    if (nav === "work") {
      setNotice(null);
      setActiveView("work");
      setSelectedItemId(null);
      return;
    }
    if (nav === "workforce") {
      setNotice(null);
      setRole("employer");
      setActiveView("workforce");
      setSelectedItemId(null);
      return;
    }
    if (nav === "acc-teams") {
      setNotice(null);
      setActiveView("acc-teams");
      setSelectedItemId(null);
      return;
    }
    if (nav === "account" || nav === "money" || nav === "acc-billing") {
      setNotice(null);
      setActiveView("acc-billing");
      setSelectedItemId(null);
      return;
    }
    if (nav === "acc-referrals") {
      setNotice(null);
      setActiveView("acc-referrals");
      setSelectedItemId(null);
      return;
    }
    if (nav === "reputation" || nav === "acc-reviews") {
      setNotice(null);
      setActiveView("acc-reviews");
      setSelectedItemId(null);
      return;
    }
    if (nav === "help" || nav === "help-hub") {
      setNotice(null);
      setActiveView("help");
      setHelpScreen("hub");
      setSelectedItemId(null);
      return;
    }
    if (nav === "help-tickets") {
      setNotice(null);
      setActiveView("help");
      setHelpScreen("tickets");
      setSelectedItemId(null);
      return;
    }
    if (nav === "help-new-ticket") {
      setNotice(null);
      setActiveView("help");
      setHelpScreen("new-ticket");
      setSelectedItemId(null);
      return;
    }
    const def = OUT_OF_SCOPE_NOTICES[nav];
    if (def) {
      setNotice({
        kind: "scope",
        title: def.title,
        detail: def.detail,
        actionLabel: def.actionLabel,
        onAction: def.jumpTo
          ? () => {
              if (def.jumpTo === "workforce") setRole("employer");
              setActiveView(def.jumpTo!);
              setSelectedItemId(null);
            }
          : undefined,
      });
    } else {
      setNotice({
        kind: "scope",
        title: "Section not included in this interactive slice",
        detail:
          "Explore the 5 owned modules: Work, Workforce & AI Agents, Plan & Billing / Referrals / Reviews, Teams, and Help & Support.",
      });
    }
  };

  const handleJumpToWorkItem = (workId: string) => {
    setRole("employer");
    setActiveView("work");
    setSelectedItemId(workId);
  };

  const breadcrumbRoot = isHelpView
    ? "Help & Support"
    : isAccountView
    ? "Account"
    : activeView === "workforce"
    ? "Workforce"
    : role === "employer"
    ? "Work"
    : "My Work";

  const breadcrumbCurrent =
    activeView === "work" ? selectedItem?.title : undefined;

  const shellActiveNav: WkNavId = isHelpView
    ? helpScreen === "tickets" || helpScreen === "ticket-detail"
      ? "help-tickets"
      : helpScreen === "new-ticket"
      ? "help-new-ticket"
      : "help-hub"
    : activeView;

  return (
    <WkShell
      t={t}
      themeMode={themeMode}
      onToggleTheme={() =>
        setThemeMode((prev) => (prev === "light" ? "dark" : "light"))
      }
      role={role}
      onChangeRole={handleChangeRole}
      sidebarMode={isHelpView ? "help" : isAccountView ? "account" : "main"}
      onExitAccountSidebar={() => {
        setActiveView("work");
        setSelectedItemId(null);
      }}
      activeNav={shellActiveNav}
      onSelectNav={handleSelectNav}
      helpGuides={SIDEBAR_GUIDES}
      activeGuideId={isHelpView && helpScreen === "guide" ? activeGuideId : null}
      onSelectGuide={(guideId) => {
        setActiveView("help");
        setActiveGuideId(guideId);
        setHelpScreen("guide");
      }}
      helpTicketCount={role === "employer" ? 4 : 0}
      breadcrumbRoot={breadcrumbRoot}
      breadcrumbCurrent={breadcrumbCurrent}
      onClickBreadcrumbRoot={() => {
        if (isHelpView) setHelpScreen("hub");
        else setSelectedItemId(null);
      }}
      forceMobile={forceMobile}
      forceTablet={forceTablet}
      interactive={interactive}
      notice={notice}
      onDismissNotice={() => setNotice(null)}
    >
      {activeView === "help" ? (
        <HelpCenterView
          t={t}
          role={role}
          screen={helpScreen}
          activeGuideId={activeGuideId}
          onChangeScreen={setHelpScreen}
          onSelectGuide={(guideId) => {
            setActiveGuideId(guideId);
            setHelpScreen("guide");
          }}
          onActionNotice={showNotice}
          forceMobile={forceMobile}
          interactive={interactive}
        />
      ) : activeView === "workforce" && role === "employer" ? (
        <WorkforceView
          t={t}
          onOpenWorkItem={handleJumpToWorkItem}
          onOpenAllWork={() => {
            setActiveView("work");
            setSelectedItemId(null);
          }}
          onActionNotice={showNotice}
          forceMobile={forceMobile}
          interactive={interactive}
        />
      ) : activeView === "acc-teams" ? (
        <TeamsView
          t={t}
          onActionNotice={showNotice}
          forceMobile={forceMobile}
          interactive={interactive}
        />
      ) : activeView === "acc-billing" ? (
        <BillingView
          t={t}
          onActionNotice={showNotice}
          forceMobile={forceMobile}
          interactive={interactive}
        />
      ) : activeView === "acc-referrals" ? (
        <ReferralsView
          t={t}
          onActionNotice={showNotice}
          forceMobile={forceMobile}
          interactive={interactive}
        />
      ) : activeView === "acc-reviews" ? (
        <ReviewsView
          t={t}
          role={role}
          forceMobile={forceMobile}
          interactive={interactive}
        />
      ) : selectedItem ? (
        <WorkDetailView
          t={t}
          item={selectedItem}
          onBack={() => setSelectedItemId(null)}
          onActionNotice={showNotice}
          forceMobile={forceMobile}
          interactive={interactive}
        />
      ) : (
        <WorkListView
          t={t}
          role={role}
          items={items}
          onSelectItem={(item) => setSelectedItemId(item.id)}
          onActionNotice={showNotice}
          forceMobile={forceMobile}
          interactive={interactive}
        />
      )}
    </WkShell>
  );
}
