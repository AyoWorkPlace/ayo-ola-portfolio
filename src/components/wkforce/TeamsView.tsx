"use client";

import React, { useEffect, useRef, useState } from "react";
import { WkIcon } from "./WkIcon";
import { WkPageLayout } from "./WkPageLayout";
import { getStatusPillStyle, type WkThemeTokens } from "./wkTokens";
import { useEscapeKey } from "./useEscapeKey";
import { INITIAL_TEAMS, type TeamRecord } from "./teamsData";

type TeamsScreen = "overview" | "invitations" | "create" | "detail";
type TeamAdminTab = "profile" | "members" | "permissions" | "readiness" | "finance";

interface TeamsViewProps {
  t: WkThemeTokens;
  onActionNotice: (msg: string) => void;
  forceMobile?: boolean;
  interactive?: boolean;
}

export function TeamsView({
  t,
  onActionNotice,
  forceMobile = false,
  interactive = true,
}: TeamsViewProps) {
  const [teams, setTeams] = useState<TeamRecord[]>(INITIAL_TEAMS);
  const [screen, setScreen] = useState<TeamsScreen>("overview");
  const [selectedTeamId, setSelectedTeamId] = useState<string>("team-lagos-frontend");
  const [adminTab, setAdminTab] = useState<TeamAdminTab>("profile");

  // Leader Edit Profile state (Screen 05)
  const [editingProfile, setEditingProfile] = useState(false);
  const [editName, setEditName] = useState("");
  const [editDiscipline, setEditDiscipline] = useState("");
  const [editSummary, setEditSummary] = useState("");
  const [editLogoUrl, setEditLogoUrl] = useState("");

  // Invite by email state (Screen 06)
  const [inviteEmail, setInviteEmail] = useState("");

  // Create a Team state (Screen 03)
  const [newName, setNewName] = useState("");
  const [newDiscipline, setNewDiscipline] = useState("");
  const [newSummary, setNewSummary] = useState("");

  // Confirmation Modals (Archive Team / Leave Team)
  const [confirmModal, setConfirmModal] = useState<null | "archive" | "leave">(null);

  useEscapeKey(confirmModal !== null, () => setConfirmModal(null));

  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollBodyRef.current) scrollBodyRef.current.scrollTop = 0;
  }, [screen, adminTab, selectedTeamId]);

  const selectedTeam =
    teams.find((tm) => tm.id === selectedTeamId) ?? teams[0];

  const teamsLead = teams.filter((tm) => tm.myRole === "leader");
  const teamsContribute = teams.filter((tm) => tm.myRole === "member");

  const openTeamDetail = (team: TeamRecord, initialTab: TeamAdminTab = "profile") => {
    setSelectedTeamId(team.id);
    setAdminTab(initialTab);
    setEditingProfile(false);
    setInviteEmail("");
    setScreen("detail");
  };

  const startEditProfile = () => {
    setEditName(selectedTeam.name);
    setEditDiscipline(selectedTeam.discipline);
    setEditSummary(selectedTeam.summary);
    setEditLogoUrl("");
    setEditingProfile(true);
  };

  const handleSaveProfile = () => {
    setTeams((prev) =>
      prev.map((tm) =>
        tm.id === selectedTeam.id
          ? {
              ...tm,
              name: editName.trim() || tm.name,
              discipline: editDiscipline.trim() || tm.discipline,
              summary: editSummary.trim() || tm.summary,
            }
          : tm
      )
    );
    setEditingProfile(false);
    onActionNotice("Team profile updated across WKforce");
  };

  const handleSendInvite = () => {
    const email = inviteEmail.trim();
    if (!email) return;
    setTeams((prev) =>
      prev.map((tm) =>
        tm.id === selectedTeam.id
          ? {
              ...tm,
              pendingEmails: [email, ...tm.pendingEmails],
              pendingCount: tm.pendingCount + 1,
            }
          : tm
      )
    );
    setInviteEmail("");
    onActionNotice(`One-use invitation sent to ${email}`);
  };

  const handleCreateDraftTeam = () => {
    const trimmedName = newName.trim() || "New Studio Collective";
    const trimmedDisc = newDiscipline.trim() || "Product design and engineering";
    const trimmedSum =
      newSummary.trim() ||
      "Outcome-focused product design and engineering collective ready for milestone delivery.";
    const words = trimmedName.split(/\s+/).filter(Boolean);
    const initials = (
      (words[0]?.[0] ?? "N") + (words[1]?.[0] ?? words[0]?.[1] ?? "T")
    ).toUpperCase();

    const created: TeamRecord = {
      id: `team-${Date.now()}`,
      initials,
      name: trimmedName,
      discipline: trimmedDisc,
      summary: trimmedSum,
      status: "draft",
      myRole: "leader",
      pendingCount: 0,
      members: [
        { id: `m-${Date.now()}`, initials: "T", name: "Tara (you)", roleLabel: "Team leader", isSelf: true },
      ],
      pendingEmails: [],
      financeVerified: false,
      allocations: [],
      hasSubmitter: false,
    };

    setTeams((prev) => [created, ...prev]);
    setNewName("");
    setNewDiscipline("");
    setNewSummary("");
    openTeamDetail(created, "readiness");
    onActionNotice(`Draft team "${created.name}" created`);
  };

  const handlePublishTeam = () => {
    setTeams((prev) =>
      prev.map((tm) =>
        tm.id === selectedTeam.id ? { ...tm, status: "active" } : tm
      )
    );
    onActionNotice(`"${selectedTeam.name}" published and now Active`);
  };

  const handleArchiveTeam = () => {
    setTeams((prev) =>
      prev.map((tm) =>
        tm.id === selectedTeam.id ? { ...tm, status: "archived" } : tm
      )
    );
    setConfirmModal(null);
    onActionNotice(`"${selectedTeam.name}" archived — history preserved`);
  };

  const handleLeaveTeam = () => {
    const name = selectedTeam.name;
    setTeams((prev) => prev.filter((tm) => tm.id !== selectedTeam.id));
    setConfirmModal(null);
    setScreen("overview");
    onActionNotice(`You left ${name} — historical evidence remains preserved`);
  };

  const renderStatusPill = (status: TeamRecord["status"]) => {
    if (status === "active") {
      return (
        <span
          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-semibold shrink-0"
          style={getStatusPillStyle("ok", t)}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          Active
        </span>
      );
    }
    if (status === "draft") {
      return (
        <span
          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-semibold shrink-0"
          style={getStatusPillStyle("warn", t)}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          Draft
        </span>
      );
    }
    return (
      <span
        className="inline-flex items-center px-2 py-0.5 rounded-[4px] text-[11px] font-semibold shrink-0"
        style={getStatusPillStyle("neutral", t)}
      >
        Archived
      </span>
    );
  };

  const renderTeamCard = (team: TeamRecord) => {
    const isArchived = team.status === "archived";
    const ctaText =
      team.myRole === "member"
        ? "View team"
        : team.status === "draft"
        ? "Continue setup"
        : isArchived
        ? "View archive"
        : "Manage";

    return (
      <button
        key={team.id}
        type="button"
        disabled={!interactive}
        onClick={() => openTeamDetail(team, team.status === "draft" ? "readiness" : "profile")}
        className="w-full text-left p-4 rounded-[8px] border flex flex-col justify-between gap-3.5 cursor-pointer transition-colors hover:border-[#9E74D6]"
        style={{ backgroundColor: t.surface, borderColor: t.border }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-9 h-9 rounded-[4px] border flex items-center justify-center text-[12px] font-semibold shrink-0"
              style={
                isArchived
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
              {team.initials}
            </span>
            <div className="min-w-0">
              <div
                className="text-[14.5px] font-semibold truncate"
                style={{ color: t.ink1 }}
              >
                {team.name}
              </div>
              <div className="text-[12.5px] truncate" style={{ color: t.ink3 }}>
                {team.discipline}
              </div>
            </div>
          </div>
          {renderStatusPill(team.status)}
        </div>

        <div
          className="pt-3 border-t flex items-center justify-between gap-2 text-[12.5px]"
          style={{ borderColor: t.border }}
        >
          <div className="flex items-center gap-2 flex-wrap" style={{ color: t.ink3 }}>
            <span className="inline-flex items-center gap-1.5">
              <WkIcon name="people" size={13} />
              <span>
                {team.members.length}{" "}
                {team.members.length === 1 ? "member" : "members"}
              </span>
            </span>
            {team.pendingCount > 0 && (
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                style={getStatusPillStyle("info", t)}
              >
                <WkIcon name="clock" size={11} />
                <span>{team.pendingCount} pending</span>
              </span>
            )}
          </div>

          <span
            className="font-medium inline-flex items-center gap-1 shrink-0"
            style={{ color: t.ink2 }}
          >
            <span>{ctaText}</span>
            <WkIcon name="chevron-right" size={11} />
          </span>
        </div>
      </button>
    );
  };

  /* ── READINESS CALCULATOR FOR DETAIL VIEW (Screens 08 & 12) ── */
  const readinessChecks = [
    {
      title: "Team identity",
      desc: "A recognizable Team name.",
      ready: Boolean(selectedTeam.name),
    },
    {
      title: "Employer-facing profile",
      desc: "A primary discipline and useful summary.",
      ready: Boolean(selectedTeam.discipline && selectedTeam.summary),
    },
    {
      title: "Published Team",
      desc: "Publishing makes the prepared profile eligible for later application checks.",
      ready: selectedTeam.status === "active",
    },
    {
      title: "Application submitter",
      desc: "At least one current person can submit as this Team.",
      ready: Boolean(selectedTeam.hasSubmitter),
    },
  ];
  const readyCount = readinessChecks.filter((c) => c.ready).length;

  const previewInitials = (() => {
    const words = newName.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return "NT";
    return (
      (words[0]?.[0] ?? "N") + (words[1]?.[0] ?? words[0]?.[1] ?? "T")
    ).toUpperCase();
  })();

  const adminTabs: Array<{
    id: TeamAdminTab;
    label: string;
    icon: "building" | "people" | "shield-check" | "check-circle" | "wallet";
  }> = [
    { id: "profile", label: "Profile", icon: "building" },
    { id: "members", label: "Members", icon: "people" },
    { id: "permissions", label: "Permissions", icon: "shield-check" },
    { id: "readiness", label: "Readiness", icon: "check-circle" },
    { id: "finance", label: "Finance", icon: "wallet" },
  ];

  return (
    <>
    <WkPageLayout
      t={t}
      interactive={interactive}
      scrollResetKey={`${screen}-${selectedTeamId}-${adminTab}`}
      header={
        <div
          className={`w-full mx-auto ${
            forceMobile
              ? "px-3.5 pt-3.5"
              : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 pt-4 @[640px]:pt-5"
          } ${screen === "detail" ? "pb-0" : forceMobile ? "pb-3.5" : "pb-4 @[640px]:pb-5"}`}
        >
          {/* Header 1: Teams Overview (Screen 01) */}
          {screen === "overview" && (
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
                  Teams
                </h1>
                <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
                  Create and prepare Teams here. Opportunities and active contracts stay in Find Work and My Work.
                </p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => setScreen("invitations")}
                  className="h-[36px] px-3.5 rounded-[4px] border text-[13px] font-medium inline-flex items-center gap-2 cursor-pointer"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                >
                  <WkIcon name="envelope" size={13} style={{ color: t.ink2 }} />
                  <span>Invitations</span>
                  <span
                    className="px-1.5 py-0.5 rounded-[4px] text-[10.5px] font-bold leading-none"
                    style={getStatusPillStyle("purple", t)}
                  >
                    1
                  </span>
                </button>
                <button
                  type="button"
                  disabled={!interactive}
                  onClick={() => setScreen("create")}
                  className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  style={{ backgroundColor: t.primary, color: t.primaryText }}
                >
                  <WkIcon name="plus" size={14} />
                  <span>Create Team</span>
                </button>
              </div>
            </div>
          )}

          {/* Header 2: Team Invitations (Screen 02) */}
          {screen === "invitations" && (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setScreen("overview")}
                className="h-[32px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                <WkIcon name="arrow-left" size={13} />
                <span>Back to Teams</span>
              </button>
              <div>
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  ACCOUNT
                </div>
                <div className="flex items-center gap-2.5 flex-wrap mt-0.5">
                  <h1
                    className="font-bold tracking-[-0.02em]"
                    style={{
                      fontSize: forceMobile ? "22px" : "26px",
                      lineHeight: forceMobile ? "28px" : "32px",
                      color: t.ink1,
                    }}
                  >
                    Team invitations
                  </h1>
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                    style={getStatusPillStyle("warn", t)}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />1 waiting
                  </span>
                </div>
                <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
                  Only invitations addressed to your verified account appear here. The email link supplies the one-use proof.
                </p>
              </div>
            </div>
          )}

          {/* Header 3: Create a Team (Screen 03) */}
          {screen === "create" && (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setScreen("overview")}
                className="h-[32px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                <WkIcon name="arrow-left" size={13} />
                <span>Back to Teams</span>
              </button>
              <div>
                <div
                  className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  NEW TEAM
                </div>
                <h1
                  className="font-bold tracking-[-0.02em] mt-0.5"
                  style={{
                    fontSize: forceMobile ? "22px" : "26px",
                    lineHeight: forceMobile ? "28px" : "32px",
                    color: t.ink1,
                  }}
                >
                  Create a Team
                </h1>
                <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
                  Start with the identity employers will recognize. Invitations come next and can be retried independently.
                </p>
              </div>
            </div>
          )}

          {/* Header 4: Team Administration Detail (Screens 04–16) */}
          {screen === "detail" && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setScreen("overview")}
                className="h-[32px] px-3 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                <WkIcon name="arrow-left" size={13} />
                <span>All Teams</span>
              </button>

              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className="w-11 h-11 rounded-[6px] border flex items-center justify-center text-[14px] font-bold shrink-0"
                    style={{
                      backgroundColor: t.wash,
                      borderColor: t.washBorder,
                      color: t.primary,
                    }}
                  >
                    {selectedTeam.initials}
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      TEAM ADMINISTRATION
                    </div>
                    <h1
                      className="font-bold tracking-[-0.02em] truncate"
                      style={{
                        fontSize: forceMobile ? "20px" : "24px",
                        lineHeight: forceMobile ? "26px" : "30px",
                        color: t.ink1,
                      }}
                    >
                      {selectedTeam.name}
                    </h1>
                    <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                      {selectedTeam.discipline}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className="px-2.5 py-1 rounded-[4px] border text-[11px] font-medium"
                    style={{
                      backgroundColor: t.surface,
                      borderColor: t.border,
                      color: t.ink2,
                    }}
                  >
                    {selectedTeam.myRole === "leader" ? "Team leader" : "Team member"}
                  </span>
                  {renderStatusPill(selectedTeam.status)}
                </div>
              </div>

              {/* 5 Team Admin Tabs (hidden scrollbar on mobile) */}
              <div
                className="flex items-center gap-6 overflow-x-auto no-scrollbar"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {adminTabs.map((tab) => {
                  const active = adminTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      disabled={!interactive}
                      onClick={() => {
                        setAdminTab(tab.id);
                        setEditingProfile(false);
                      }}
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
          )}
        </div>
      }
    >
      {/* SCROLLABLE TEAMS BODY */}
      <div
        ref={scrollBodyRef}
        className={`w-full mx-auto space-y-6 ${
          forceMobile
            ? "px-3.5 py-4"
            : "max-w-[1152px] px-4 @[640px]:px-6 @[900px]:px-8 py-4 @[640px]:py-6"
        }`}
      >
          {/* ── SCREEN 1: TEAMS OVERVIEW (Screen 01) ── */}
          {screen === "overview" && (
            <>
              {/* Waiting Invitation Banner */}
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
                      : "items-center justify-between gap-4 flex-wrap"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="w-9 h-9 rounded-[4px] border flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.washBorder,
                        color: t.primary,
                      }}
                    >
                      <WkIcon name="envelope" size={15} />
                    </span>
                    <div>
                      <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                        1 Team invitation waiting
                      </div>
                      <div className="text-[12.5px]" style={{ color: t.ink2 }}>
                        Invitation links are audience-bound. Use the matching email link to accept safely.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!interactive}
                    onClick={() => setScreen("invitations")}
                    className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0 self-start sm:self-auto"
                    style={{
                      backgroundColor: t.surface,
                      borderColor: t.washBorder,
                      color: t.primary,
                    }}
                  >
                    <span>Review invitations</span>
                    <WkIcon name="arrow-right" size={12} />
                  </button>
                </div>
              </div>

              {/* Teams You Lead */}
              <section className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <h2 className="text-[16px] font-bold" style={{ color: t.ink1 }}>
                      Teams you lead
                    </h2>
                    <span
                      className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold tabular-nums"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.border,
                        color: t.ink2,
                      }}
                    >
                      {teamsLead.length}
                    </span>
                  </div>
                  <span className="text-[12px]" style={{ color: t.ink3 }}>
                    {teamsLead.filter((x) => x.status === "active").length} Active ·{" "}
                    {teamsLead.filter((x) => x.status === "draft").length} Draft ·{" "}
                    {teamsLead.filter((x) => x.status === "archived").length} Archived
                  </span>
                </div>
                <div
                  className={`grid gap-3.5 ${
                    forceMobile ? "grid-cols-1" : "grid-cols-1 @[640px]:grid-cols-2"
                  }`}
                >
                  {teamsLead.map(renderTeamCard)}
                </div>
              </section>

              {/* Teams You Contribute To */}
              <section className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <h2 className="text-[16px] font-bold" style={{ color: t.ink1 }}>
                      Teams you contribute to
                    </h2>
                    <span
                      className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold tabular-nums"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.border,
                        color: t.ink2,
                      }}
                    >
                      {teamsContribute.length}
                    </span>
                  </div>
                  <span className="text-[12px]" style={{ color: t.ink3 }}>
                    {teamsContribute.length} Active
                  </span>
                </div>
                <div
                  className={`grid gap-3.5 ${
                    forceMobile ? "grid-cols-1" : "grid-cols-1 @[640px]:grid-cols-2"
                  }`}
                >
                  {teamsContribute.map(renderTeamCard)}
                </div>
              </section>
            </>
          )}

          {/* ── SCREEN 2: TEAM INVITATIONS (Screen 02) ── */}
          {screen === "invitations" && (
            <div className="max-w-[780px] space-y-4">
              <div
                className="p-5 rounded-[8px] border space-y-4"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-3.5">
                    <span
                      className="w-10 h-10 rounded-[4px] border flex items-center justify-center text-[13px] font-bold shrink-0"
                      style={{
                        backgroundColor: t.wash,
                        borderColor: t.washBorder,
                        color: t.primary,
                      }}
                    >
                      NM
                    </span>
                    <div>
                      <div
                        className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                        style={{ color: t.ink3 }}
                      >
                        INVITATION
                      </div>
                      <div className="text-[16px] font-bold" style={{ color: t.ink1 }}>
                        Nairobi Mobile Makers
                      </div>
                      <div
                        className="flex items-center gap-1.5 text-[12px] mt-0.5"
                        style={{ color: t.ink3 }}
                      >
                        <WkIcon name="clock" size={11} />
                        <span>Expires 11/28/2026</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[11px] font-semibold"
                    style={getStatusPillStyle("warn", t)}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    Email link required
                  </span>
                </div>

                <div
                  className="p-4 rounded-[6px] border flex items-start gap-3"
                  style={{ backgroundColor: t.ground, borderColor: t.border }}
                >
                  <WkIcon
                    name="envelope"
                    size={16}
                    style={{ color: t.primary }}
                    className="mt-0.5"
                  />
                  <div>
                    <div className="text-[13.5px] font-semibold" style={{ color: t.ink1 }}>
                      Open the latest invitation email to respond
                    </div>
                    <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                      For account safety, invitations can only be accepted or declined from the one-use link sent to your verified email.
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="px-4 py-3.5 rounded-[8px] border flex items-start gap-2.5 text-[12.5px]"
                style={{ backgroundColor: t.surface, borderColor: t.border, color: t.ink3 }}
              >
                <WkIcon name="shield-check" size={14} className="mt-0.5" />
                <span>
                  Invitation links are audience-bound. If a link has expired or you requested a new one, always open the newest email from WKforce.
                </span>
              </div>
            </div>
          )}

          {/* ── SCREEN 3: CREATE A TEAM (Screen 03) ── */}
          {screen === "create" && (
            <div
              className={`grid gap-5 items-start ${
                forceMobile ? "grid-cols-1" : "grid-cols-1 @[820px]:grid-cols-[1fr_320px]"
              }`}
            >
              {/* Left Form Card */}
              <div
                className="p-5 rounded-[8px] border space-y-5"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div>
                  <h2 className="text-[16px] font-bold" style={{ color: t.ink1 }}>
                    Team identity
                  </h2>
                  <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                    Creates a private draft first — nothing is visible to employers until you publish.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <label className="font-semibold" style={{ color: t.ink1 }}>
                        Team name
                      </label>
                      <span style={{ color: t.ink3 }}>Required</span>
                    </div>
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Northlight Product Studio"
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
                        Primary discipline
                      </label>
                      <span style={{ color: t.ink3 }}>Required</span>
                    </div>
                    <input
                      type="text"
                      value={newDiscipline}
                      onChange={(e) => setNewDiscipline(e.target.value)}
                      placeholder="e.g. Product design and frontend engineering"
                      className="w-full h-[38px] px-3 rounded-[4px] border text-[13px] outline-none"
                      style={{
                        backgroundColor: t.ground,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    />
                    <div className="text-[11.5px]" style={{ color: t.ink3 }}>
                      For example: Product design, Data engineering, or Growth marketing.
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <label className="font-semibold" style={{ color: t.ink1 }}>
                        Employer-facing summary
                      </label>
                      <span style={{ color: t.ink3 }}>Required</span>
                    </div>
                    <textarea
                      rows={4}
                      value={newSummary}
                      onChange={(e) => setNewSummary(e.target.value)}
                      placeholder="Describe the outcomes your team delivers, typical scope, and how you work together..."
                      className="w-full p-3 rounded-[4px] border text-[13px] outline-none resize-none"
                      style={{
                        backgroundColor: t.ground,
                        borderColor: t.borderStrong,
                        color: t.ink1,
                      }}
                    />
                    <div className="text-[11.5px]" style={{ color: t.ink3 }}>
                      Describe the outcomes this Team is prepared to deliver. You can refine this before publishing.
                    </div>
                  </div>
                </div>

                <div
                  className="pt-4 border-t flex items-center justify-between gap-3 flex-wrap"
                  style={{ borderColor: t.border }}
                >
                  <div
                    className="flex items-center gap-2 text-[12px]"
                    style={{ color: t.ink3 }}
                  >
                    <WkIcon name="file-text" size={13} />
                    <span>This browser tab keeps your unfinished draft until you create or discard it.</span>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setScreen("overview")}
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
                      onClick={handleCreateDraftTeam}
                      className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold cursor-pointer"
                      style={{ backgroundColor: t.primary, color: t.primaryText }}
                    >
                      Create draft Team
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: What Happens Next + Live List Preview */}
              <div className="space-y-4">
                <div
                  className="p-5 rounded-[8px] border space-y-4"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    WHAT HAPPENS NEXT
                  </div>
                  {[
                    {
                      num: "1",
                      active: true,
                      title: "Save as draft",
                      desc: "Capture team name, discipline, and employer summary.",
                    },
                    {
                      num: "2",
                      active: false,
                      title: "Invite members",
                      desc: "Send audience-bound invitations. Each can be retried independently.",
                    },
                    {
                      num: "3",
                      active: false,
                      title: "Publish when ready",
                      desc: "Review and refine your team before applying for Work.",
                    },
                  ].map((s) => (
                    <div key={s.num} className="flex items-start gap-3">
                      <span
                        className="w-6 h-6 rounded-[4px] border flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5"
                        style={
                          s.active
                            ? {
                                backgroundColor: t.wash,
                                borderColor: t.washBorder,
                                color: t.primary,
                              }
                            : {
                                backgroundColor: t.ground,
                                borderColor: t.border,
                                color: t.ink3,
                              }
                        }
                      >
                        {s.num}
                      </span>
                      <div>
                        <div className="text-[13px] font-semibold" style={{ color: t.ink1 }}>
                          {s.title}
                        </div>
                        <div className="text-[12px] mt-0.5" style={{ color: t.ink3 }}>
                          {s.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live List Preview Card */}
                <div
                  className="p-5 rounded-[8px] border space-y-3"
                  style={{ backgroundColor: t.surface, borderColor: t.border }}
                >
                  <div
                    className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                    style={{ color: t.ink3 }}
                  >
                    LIST PREVIEW
                  </div>
                  <div
                    className="p-3.5 rounded-[6px] border space-y-2.5"
                    style={{ backgroundColor: t.ground, borderColor: t.border }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-8 h-8 rounded-[4px] border flex items-center justify-center text-[11px] font-bold shrink-0"
                          style={{
                            backgroundColor: t.wash,
                            borderColor: t.washBorder,
                            color: t.primary,
                          }}
                        >
                          {previewInitials}
                        </span>
                        <div className="min-w-0">
                          <div
                            className="text-[13px] font-semibold truncate"
                            style={{ color: t.ink1 }}
                          >
                            {newName.trim() || "Your Team name"}
                          </div>
                          <div className="text-[11.5px] truncate" style={{ color: t.ink3 }}>
                            {newDiscipline.trim() || "Primary discipline"}
                          </div>
                        </div>
                      </div>
                      {renderStatusPill("draft")}
                    </div>
                    <div
                      className="flex items-center gap-1.5 text-[11.5px]"
                      style={{ color: t.ink3 }}
                    >
                      <WkIcon name="people" size={12} />
                      <span>1 member (Team lead)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── SCREEN 4: TEAM ADMINISTRATION DETAIL (Screens 04–16) ── */}
          {screen === "detail" && (
            <>
              {/* TAB 1: PROFILE (Screens 04, 05, 09) */}
              {adminTab === "profile" && (
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <div
                        className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                        style={{ color: t.ink3 }}
                      >
                        EMPLOYER-FACING IDENTITY
                      </div>
                      <h2 className="text-[17px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                        Team profile
                      </h2>
                      <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                        Keep this concise. Contract work and delivery evidence appear in My Work, not here.
                      </p>
                    </div>

                    {selectedTeam.myRole === "leader" &&
                      selectedTeam.status !== "archived" &&
                      (editingProfile ? (
                        <span
                          className="px-2.5 py-1 rounded-[4px] text-[11.5px] font-semibold"
                          style={getStatusPillStyle("purple", t)}
                        >
                          Editing
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={!interactive}
                          onClick={startEditProfile}
                          className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                          style={{
                            backgroundColor: t.surface,
                            borderColor: t.borderStrong,
                            color: t.ink1,
                          }}
                        >
                          <WkIcon name="pencil" size={12} />
                          <span>Edit profile</span>
                        </button>
                      ))}
                  </div>

                  {editingProfile ? (
                    /* Screen 05: Leader Edit Form */
                    <div
                      className="p-5 rounded-[8px] border space-y-4"
                      style={{ backgroundColor: t.surface, borderColor: t.border }}
                    >
                      <div
                        className={`grid gap-4 ${
                          forceMobile ? "grid-cols-1" : "grid-cols-2"
                        }`}
                      >
                        <div className="space-y-1.5">
                          <label className="text-[12.5px] font-semibold" style={{ color: t.ink1 }}>
                            Team name
                          </label>
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full h-[38px] px-3 rounded-[4px] border text-[13px] outline-none"
                            style={{
                              backgroundColor: t.ground,
                              borderColor: t.borderStrong,
                              color: t.ink1,
                            }}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[12.5px] font-semibold" style={{ color: t.ink1 }}>
                            Primary discipline
                          </label>
                          <input
                            type="text"
                            value={editDiscipline}
                            onChange={(e) => setEditDiscipline(e.target.value)}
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
                        <label className="text-[12.5px] font-semibold" style={{ color: t.ink1 }}>
                          Employer-facing summary
                        </label>
                        <textarea
                          rows={3}
                          value={editSummary}
                          onChange={(e) => setEditSummary(e.target.value)}
                          className="w-full p-3 rounded-[4px] border text-[13px] outline-none resize-none"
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
                            Logo URL
                          </label>
                          <span style={{ color: t.ink3 }}>Optional</span>
                        </div>
                        <input
                          type="text"
                          value={editLogoUrl}
                          onChange={(e) => setEditLogoUrl(e.target.value)}
                          placeholder="https://example.com/team-logo.png"
                          className="w-full h-[38px] px-3 rounded-[4px] border text-[13px] outline-none"
                          style={{
                            backgroundColor: t.ground,
                            borderColor: t.borderStrong,
                            color: t.ink1,
                          }}
                        />
                      </div>

                      <div
                        className="pt-3 border-t flex items-center justify-between gap-3 flex-wrap"
                        style={{ borderColor: t.border }}
                      >
                        <span className="text-[12px]" style={{ color: t.ink3 }}>
                          Changes update the Team identity shown across WKforce once saved.
                        </span>
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setEditingProfile(false)}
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
                            onClick={handleSaveProfile}
                            className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold cursor-pointer"
                            style={{ backgroundColor: t.primary, color: t.primaryText }}
                          >
                            Save profile
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Screens 04 & 09: Read-only Identity Card */
                    <div
                      className="rounded-[8px] border overflow-hidden"
                      style={{ backgroundColor: t.surface, borderColor: t.border }}
                    >
                      <div
                        className="p-5 border-b space-y-1"
                        style={{ borderColor: t.border }}
                      >
                        <div
                          className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                          style={{ color: t.ink3 }}
                        >
                          PRIMARY DISCIPLINE
                        </div>
                        <div className="text-[15px] font-bold" style={{ color: t.ink1 }}>
                          {selectedTeam.discipline}
                        </div>
                      </div>
                      <div className="p-5 space-y-1">
                        <div
                          className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                          style={{ color: t.ink3 }}
                        >
                          SUMMARY
                        </div>
                        <p className="text-[13.5px] leading-[21px]" style={{ color: t.ink2 }}>
                          {selectedTeam.summary}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Danger Zone Card: Archive Team (Leader) or Leave Team (Member) */}
                  {selectedTeam.status !== "archived" && (
                    <div
                      className="rounded-[8px] border flex overflow-hidden"
                      style={{
                        backgroundColor: t.surface,
                        borderColor: t.dangerBorder,
                      }}
                    >
                      <span
                        className="w-[4px] shrink-0"
                        style={{ backgroundColor: t.dangerStripe }}
                      />
                      <div className="flex-1 px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
                        <div>
                          <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                            {selectedTeam.myRole === "leader"
                              ? "Archive Team"
                              : "Leave Team"}
                          </div>
                          <div className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                            {selectedTeam.myRole === "leader"
                              ? "Archive preserves history and blocks future Team actions."
                              : "Leaving removes your future Team authority."}
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={!interactive}
                          onClick={() =>
                            setConfirmModal(
                              selectedTeam.myRole === "leader" ? "archive" : "leave"
                            )
                          }
                          className="h-[36px] px-4 rounded-[4px] border text-[13px] font-semibold cursor-pointer"
                          style={{
                            backgroundColor: t.dangerBg,
                            borderColor: t.dangerBorder,
                            color: t.dangerInk,
                          }}
                        >
                          {selectedTeam.myRole === "leader"
                            ? "Archive Team"
                            : "Leave Team"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: MEMBERS (Screens 06 & 10) */}
              {adminTab === "members" && (
                <div className="space-y-5">
                  <div>
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      PEOPLE
                    </div>
                    <h2 className="text-[17px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                      Members and invitations
                    </h2>
                    <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                      Membership never grants hidden contract authority. Permissions are explicit and Team-scoped.
                    </p>
                  </div>

                  {/* Leader Invite Box (Screen 06) */}
                  {selectedTeam.myRole === "leader" && selectedTeam.status !== "archived" && (
                    <div
                      className={`p-5 rounded-[8px] border flex ${
                        forceMobile
                          ? "flex-col gap-3"
                          : "items-center justify-between gap-4 flex-wrap"
                      }`}
                      style={{ backgroundColor: t.surface, borderColor: t.border }}
                    >
                      <div className="max-w-[320px]">
                        <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                          Invite by email
                        </div>
                        <div className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                          The invitation is one-use, expires after seven days, and must match the recipient.
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 flex-1 min-w-[240px] justify-end">
                        <input
                          type="email"
                          value={inviteEmail}
                          onChange={(e) => setInviteEmail(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleSendInvite();
                          }}
                          placeholder="person@example.com"
                          className="flex-1 max-w-[360px] h-[38px] px-3 rounded-[4px] border text-[13px] outline-none"
                          style={{
                            backgroundColor: t.ground,
                            borderColor: t.borderStrong,
                            color: t.ink1,
                          }}
                        />
                        <button
                          type="button"
                          disabled={!inviteEmail.trim()}
                          onClick={handleSendInvite}
                          className="h-[38px] px-4 rounded-[4px] text-[13px] font-semibold cursor-pointer disabled:opacity-50 shrink-0"
                          style={{ backgroundColor: t.primary, color: t.primaryText }}
                        >
                          Send invitation
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Active Members List */}
                  <div
                    className="rounded-[8px] border overflow-hidden"
                    style={{ backgroundColor: t.surface, borderColor: t.border }}
                  >
                    <div
                      className="px-5 py-3.5 border-b flex items-center gap-2"
                      style={{ borderColor: t.border }}
                    >
                      <span
                        className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                        style={{ color: t.ink3 }}
                      >
                        ACTIVE MEMBERS
                      </span>
                      <span
                        className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold tabular-nums"
                        style={{
                          backgroundColor: t.ground,
                          borderColor: t.border,
                          color: t.ink2,
                        }}
                      >
                        {selectedTeam.members.length}
                      </span>
                    </div>

                    <div>
                      {selectedTeam.members.map((m, idx) => {
                        const isLeader = m.roleLabel === "Team leader";
                        return (
                          <div
                            key={m.id}
                            className="px-5 py-3.5 flex items-center justify-between gap-3 flex-wrap"
                            style={{
                              borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                            }}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className="w-8 h-8 rounded-[4px] border flex items-center justify-center text-[12px] font-semibold shrink-0"
                                style={
                                  isLeader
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
                              <div>
                                <div className="text-[14px] font-semibold" style={{ color: t.ink1 }}>
                                  {m.name}
                                </div>
                                <div className="text-[12px]" style={{ color: t.ink3 }}>
                                  {m.roleLabel}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className="px-2.5 py-1 rounded-[4px] border text-[11.5px] font-semibold"
                                style={
                                  isLeader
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
                                {m.roleLabel}
                              </span>

                              {selectedTeam.myRole === "leader" &&
                                !m.isSelf &&
                                selectedTeam.status !== "archived" && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onActionNotice(
                                          `Leadership transfer confirmation requested for ${m.name}`
                                        )
                                      }
                                      className="h-[32px] px-3 rounded-[4px] border text-[12px] font-semibold cursor-pointer"
                                      style={{
                                        backgroundColor: t.wash,
                                        borderColor: t.washBorder,
                                        color: t.primary,
                                      }}
                                    >
                                      Make leader
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setTeams((prev) =>
                                          prev.map((tm) =>
                                            tm.id === selectedTeam.id
                                              ? {
                                                  ...tm,
                                                  members: tm.members.filter(
                                                    (x) => x.id !== m.id
                                                  ),
                                                }
                                              : tm
                                          )
                                        );
                                        onActionNotice(`Removed ${m.name} from ${selectedTeam.name}`);
                                      }}
                                      className="h-[32px] px-3 rounded-[4px] border text-[12px] font-semibold cursor-pointer"
                                      style={{
                                        backgroundColor: t.surface,
                                        borderColor: t.dangerBorder,
                                        color: t.dangerInk,
                                      }}
                                    >
                                      Remove
                                    </button>
                                  </>
                                )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Leader Pending Invitations OR Member Leave Pointer */}
                  {selectedTeam.myRole === "leader" ? (
                    <div
                      className="p-5 rounded-[8px] border space-y-3"
                      style={{ backgroundColor: t.surface, borderColor: t.border }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-bold" style={{ color: t.ink1 }}>
                          Pending invitations
                        </span>
                        <span
                          className="px-1.5 py-0.5 rounded-[4px] border text-[11px] font-semibold tabular-nums"
                          style={{
                            backgroundColor: t.ground,
                            borderColor: t.border,
                            color: t.ink2,
                          }}
                        >
                          {selectedTeam.pendingEmails.length}
                        </span>
                      </div>
                      {selectedTeam.pendingEmails.length === 0 ? (
                        <div className="text-[13px]" style={{ color: t.ink3 }}>
                          No pending invitations.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {selectedTeam.pendingEmails.map((em) => (
                            <div
                              key={em}
                              className="px-3.5 py-2.5 rounded-[6px] border flex items-center justify-between gap-2 text-[13px]"
                              style={{ backgroundColor: t.ground, borderColor: t.border }}
                            >
                              <span style={{ color: t.ink1 }}>{em}</span>
                              <span
                                className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                                style={getStatusPillStyle("info", t)}
                              >
                                Pending · 7d
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Screen 10: Member leave pointer */
                    <div
                      className="px-5 py-3.5 rounded-[8px] border flex items-center justify-between gap-3 flex-wrap text-[13px]"
                      style={{ backgroundColor: t.surface, borderColor: t.border }}
                    >
                      <div className="flex items-center gap-2" style={{ color: t.ink3 }}>
                        <WkIcon name="info-circle" size={14} />
                        <span>Leave options are in Team profile.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAdminTab("profile")}
                        className="font-semibold inline-flex items-center gap-1 cursor-pointer hover:underline"
                        style={{ color: t.primary }}
                      >
                        <span>Open Team profile</span>
                        <WkIcon name="arrow-right" size={12} />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: PERMISSIONS (Screens 07 & 11) */}
              {adminTab === "permissions" && (
                <div className="space-y-4">
                  <div>
                    <div
                      className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: t.ink3 }}
                    >
                      DELEGATION
                    </div>
                    <h2 className="text-[17px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                      Roles and permissions
                    </h2>
                    <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                      Assign understandable responsibilities. Contract, delivery, and finance permissions appear in their owning phases—not as premature switches here.
                    </p>
                  </div>

                  {selectedTeam.myRole === "leader" && selectedTeam.members.length <= 1 ? (
                    /* Screen 07: Leader Empty State */
                    <div
                      className="p-5 rounded-[8px] border flex items-center justify-between gap-4 flex-wrap"
                      style={{ backgroundColor: t.surface, borderColor: t.border }}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className="w-9 h-9 rounded-[4px] border flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: t.wash,
                            borderColor: t.washBorder,
                            color: t.primary,
                          }}
                        >
                          <WkIcon name="people" size={15} />
                        </span>
                        <div>
                          <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                            Invite someone first
                          </div>
                          <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                            Permissions can be delegated after another member accepts an invitation.
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAdminTab("members")}
                        className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.borderStrong,
                          color: t.ink1,
                        }}
                      >
                        <span>Go to Members</span>
                        <WkIcon name="arrow-right" size={12} />
                      </button>
                    </div>
                  ) : (
                    /* Screen 11: Member Read-only OR Leader Delegable Permissions */
                    <>
                      <div
                        className="p-4 rounded-[8px] border flex items-center gap-3"
                        style={{ backgroundColor: t.surface, borderColor: t.border }}
                      >
                        <WkIcon name="eye" size={16} style={{ color: t.primary }} />
                        <div>
                          <div className="text-[13.5px] font-bold" style={{ color: t.ink1 }}>
                            {selectedTeam.myRole === "leader"
                              ? "Delegate Team administration"
                              : "You can view current responsibilities"}
                          </div>
                          <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                            {selectedTeam.myRole === "leader"
                              ? "Toggle explicit administration rights for members below."
                              : "Only the Team leader can delegate Team administration."}
                          </div>
                        </div>
                      </div>

                      {selectedTeam.members
                        .filter((m) => m.roleLabel !== "Team leader")
                        .map((member) => {
                          const canEdit = selectedTeam.myRole === "leader";
                          return (
                            <div
                              key={member.id}
                              className="rounded-[8px] border overflow-hidden"
                              style={{ backgroundColor: t.surface, borderColor: t.border }}
                            >
                              <div
                                className="px-5 py-3.5 border-b flex items-center justify-between gap-2"
                                style={{ borderColor: t.border }}
                              >
                                <div className="flex items-center gap-3">
                                  <span
                                    className="w-8 h-8 rounded-[4px] border flex items-center justify-center text-[12px] font-semibold"
                                    style={{
                                      backgroundColor: t.ground,
                                      borderColor: t.border,
                                      color: t.ink2,
                                    }}
                                  >
                                    {member.initials}
                                  </span>
                                  <div>
                                    <div className="text-[14px] font-semibold" style={{ color: t.ink1 }}>
                                      {member.name.replace(" (you)", "")}
                                    </div>
                                    <div className="text-[12px]" style={{ color: t.ink3 }}>
                                      Team member
                                    </div>
                                  </div>
                                </div>
                                {!canEdit && (
                                  <span
                                    className="px-2 py-0.5 rounded-[4px] border text-[11px] font-medium"
                                    style={{
                                      backgroundColor: t.ground,
                                      borderColor: t.border,
                                      color: t.ink3,
                                    }}
                                  >
                                    Read-only
                                  </span>
                                )}
                              </div>

                              {[
                                {
                                  key: "canEditProfile" as const,
                                  title: "Keep the Team profile current",
                                  desc: "Edit the public summary, discipline, and identity shown to employers.",
                                  checked: Boolean(member.canEditProfile),
                                },
                                {
                                  key: "canManagePeople" as const,
                                  title: "Manage people and invitations",
                                  desc: "Invite, resend, revoke, or remove members. Leadership transfer stays leader-only.",
                                  checked: Boolean(member.canManagePeople),
                                },
                              ].map((perm, idx) => (
                                <div
                                  key={perm.key}
                                  className="px-5 py-3.5 flex items-center justify-between gap-4"
                                  style={{
                                    borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                                  }}
                                >
                                  <div>
                                    <div className="text-[13.5px] font-semibold" style={{ color: t.ink1 }}>
                                      {perm.title}
                                    </div>
                                    <div className="text-[12px]" style={{ color: t.ink3 }}>
                                      {perm.desc}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    disabled={!canEdit}
                                    onClick={() => {
                                      setTeams((prev) =>
                                        prev.map((tm) =>
                                          tm.id === selectedTeam.id
                                            ? {
                                                ...tm,
                                                members: tm.members.map((mb) =>
                                                  mb.id === member.id
                                                    ? { ...mb, [perm.key]: !mb[perm.key] }
                                                    : mb
                                                ),
                                              }
                                            : tm
                                        )
                                      );
                                      onActionNotice(`Updated permissions for ${member.name}`);
                                    }}
                                    className="w-5 h-5 rounded-[4px] border flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-default"
                                    style={{
                                      backgroundColor: perm.checked ? t.primary : t.surface,
                                      borderColor: perm.checked ? t.primary : t.borderStrong,
                                      color: t.primaryText,
                                    }}
                                    aria-label={perm.title}
                                  >
                                    {perm.checked && <WkIcon name="check" size={13} />}
                                  </button>
                                </div>
                              ))}
                            </div>
                          );
                        })}
                    </>
                  )}

                  {/* Operational Roles Principle Card */}
                  <div
                    className="rounded-[8px] border flex overflow-hidden"
                    style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
                  >
                    <span
                      className="w-[4px] shrink-0"
                      style={{ backgroundColor: t.primary }}
                    />
                    <div className="p-4 flex items-start gap-3">
                      <span
                        className="w-8 h-8 rounded-[4px] border flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.washBorder,
                          color: t.primary,
                        }}
                      >
                        <WkIcon name="shield-check" size={14} />
                      </span>
                      <div>
                        <div className="text-[13.5px] font-bold" style={{ color: t.ink1 }}>
                          Operational roles arrive where the work happens
                        </div>
                        <p className="text-[12.5px] mt-0.5 leading-[18px]" style={{ color: t.ink2 }}>
                          Contract manager, delivery lead, contributor, and finance manager are package- or contract-scoped responsibilities. Later phases will assign them inside the exact application or Work context.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: READINESS (Screens 08 & 12) */}
              {adminTab === "readiness" && (
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <div
                        className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                        style={{ color: t.ink3 }}
                      >
                        APPLICATION READINESS
                      </div>
                      <h2 className="text-[17px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                        Prepare before you apply
                      </h2>
                      <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                        Readiness explains what is missing. It never submits an application or changes the active applicant.
                      </p>
                    </div>

                    {/* 4-segment progress bar + count pill */}
                    <div className="flex items-center gap-2.5 shrink-0">
                      <div className="flex items-center gap-1">
                        {[0, 1, 2, 3].map((idx) => (
                          <span
                            key={idx}
                            className="w-5 h-[5px] rounded-full"
                            style={{
                              backgroundColor:
                                idx < readyCount ? t.okStripe : t.borderStrong,
                            }}
                          />
                        ))}
                      </div>
                      <span
                        className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold tabular-nums"
                        style={getStatusPillStyle(
                          readyCount === 4 ? "ok" : "warn",
                          t
                        )}
                      >
                        {readyCount} of 4
                      </span>
                    </div>
                  </div>

                  {/* 4 Checklist Cards */}
                  <div
                    className={`grid gap-3.5 ${
                      forceMobile ? "grid-cols-1" : "grid-cols-2"
                    }`}
                  >
                    {readinessChecks.map((chk) => (
                      <div
                        key={chk.title}
                        className="p-4 rounded-[8px] border flex items-start justify-between gap-3"
                        style={{ backgroundColor: t.surface, borderColor: t.border }}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className="w-6 h-6 rounded-[4px] border flex items-center justify-center shrink-0 mt-0.5"
                            style={
                              chk.ready
                                ? {
                                    backgroundColor: t.okBg,
                                    borderColor: t.okBorder,
                                    color: t.okInk,
                                  }
                                : {
                                    backgroundColor: t.ground,
                                    borderColor: t.border,
                                    color: t.ink3,
                                  }
                            }
                          >
                            {chk.ready ? (
                              <WkIcon name="check" size={14} />
                            ) : (
                              <span
                                className="w-2 h-2 rounded-full border"
                                style={{ borderColor: t.ink3 }}
                              />
                            )}
                          </span>
                          <div>
                            <div className="text-[14px] font-bold" style={{ color: t.ink1 }}>
                              {chk.title}
                            </div>
                            <div className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                              {chk.desc}
                            </div>
                          </div>
                        </div>
                        <span
                          className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold shrink-0"
                          style={getStatusPillStyle(chk.ready ? "ok" : "neutral", t)}
                        >
                          {chk.ready ? "Ready" : "Missing"}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Draft Publish CTA (Screen 08) */}
                  {selectedTeam.status === "draft" && selectedTeam.myRole === "leader" && (
                    <div
                      className="p-5 rounded-[8px] border flex items-center justify-between gap-4 flex-wrap"
                      style={{ backgroundColor: t.surface, borderColor: t.border }}
                    >
                      <div>
                        <div className="text-[14.5px] font-bold" style={{ color: t.ink1 }}>
                          Ready to publish this draft Team?
                        </div>
                        <div className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                          Publishing makes the prepared profile eligible for later application checks. You can still edit the profile anytime.
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!interactive}
                        onClick={handlePublishTeam}
                        className="h-[36px] px-4 rounded-[4px] text-[13px] font-semibold cursor-pointer shrink-0"
                        style={{ backgroundColor: t.primary, color: t.primaryText }}
                      >
                        Publish Team
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: FINANCE (Screens 13, 15, 16) */}
              {adminTab === "finance" && (
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <div
                        className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                        style={{ color: t.ink3 }}
                      >
                        FINANCE READINESS
                      </div>
                      <h2 className="text-[17px] font-bold mt-0.5" style={{ color: t.ink1 }}>
                        Finance
                      </h2>
                      <p className="text-[12.5px] mt-0.5" style={{ color: t.ink3 }}>
                        Verification status and your own allocation records. This is never presented as a shared Team balance.
                      </p>
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[11px] font-semibold shrink-0"
                      style={getStatusPillStyle(
                        selectedTeam.financeVerified ? "ok" : "warn",
                        t
                      )}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {selectedTeam.financeVerified ? "Account verified" : "Setup required"}
                    </span>
                  </div>

                  {/* Top 2-Card Row: Team Payout Account + Your Accounting Records */}
                  <div
                    className={`grid gap-4 ${
                      forceMobile ? "grid-cols-1" : "grid-cols-2"
                    }`}
                  >
                    {/* Card 1: Team Payout Account */}
                    <div
                      className="p-5 rounded-[8px] border flex flex-col justify-between gap-4"
                      style={{ backgroundColor: t.surface, borderColor: t.border }}
                    >
                      {selectedTeam.financeVerified && selectedTeam.myRole === "leader" ? (
                        /* Screen 16: Leader Verified Account */
                        <>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                                style={{ color: t.ink3 }}
                              >
                                TEAM PAYOUT ACCOUNT
                              </span>
                              <span
                                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-semibold"
                                style={getStatusPillStyle("ok", t)}
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                Active
                              </span>
                            </div>
                            <div>
                              <div className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                                Verification status
                              </div>
                              <div className="text-[12.5px]" style={{ color: t.ink3 }}>
                                Provider connection · active
                              </div>
                            </div>
                            <div className="text-[13px]">
                              <div
                                className="py-2.5 border-b flex items-center justify-between"
                                style={{ borderColor: t.border }}
                              >
                                <span style={{ color: t.ink3 }}>Compliance</span>
                                <span
                                  className="inline-flex items-center gap-1.5 font-semibold"
                                  style={{ color: t.okStripe }}
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                  {selectedTeam.financeCompliance ?? "Clear"}
                                </span>
                              </div>
                              <div className="pt-2.5 flex items-center justify-between">
                                <span style={{ color: t.ink3 }}>Revision</span>
                                <span className="font-bold tabular-nums" style={{ color: t.ink1 }}>
                                  {selectedTeam.financeRevision ?? 2}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div
                            className="px-3.5 py-2.5 rounded-[6px] border flex items-center gap-2 text-[12px]"
                            style={{
                              backgroundColor: t.ground,
                              borderColor: t.border,
                              color: t.ink3,
                            }}
                          >
                            <WkIcon name="lock" size={12} />
                            <span>Raw payout destination details are never shown here.</span>
                          </div>
                        </>
                      ) : (
                        /* Screens 13 & 15: Restricted Member View */
                        <>
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                                style={{ color: t.ink3 }}
                              >
                                TEAM PAYOUT ACCOUNT
                              </span>
                              <span
                                className="px-2 py-0.5 rounded-[4px] border text-[11px] font-medium"
                                style={{
                                  backgroundColor: t.ground,
                                  borderColor: t.border,
                                  color: t.ink2,
                                }}
                              >
                                Restricted
                              </span>
                            </div>
                            <div className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                              Available to finance roles
                            </div>
                            <p className="text-[12.5px] leading-[19px]" style={{ color: t.ink2 }}>
                              Payout-account status is restricted. Your own allocation records remain visible.
                            </p>
                          </div>
                          <div
                            className="px-3.5 py-2.5 rounded-[6px] border flex items-center gap-2 text-[12px]"
                            style={{
                              backgroundColor: t.ground,
                              borderColor: t.border,
                              color: t.ink3,
                            }}
                          >
                            <WkIcon name="lock" size={12} />
                            <span>Raw payout destination details are never shown here.</span>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Card 2: Your Accounting Records */}
                    <div
                      className="p-5 rounded-[8px] border flex flex-col justify-between gap-4"
                      style={{ backgroundColor: t.surface, borderColor: t.border }}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                            style={{ color: t.ink3 }}
                          >
                            YOUR ACCOUNTING RECORDS
                          </span>
                          <span
                            className="px-2 py-0.5 rounded-[4px] border text-[11px] font-medium tabular-nums"
                            style={{
                              backgroundColor: t.ground,
                              borderColor: t.border,
                              color: t.ink2,
                            }}
                          >
                            {selectedTeam.allocations.length} records
                          </span>
                        </div>
                        <div className="text-[15.5px] font-bold" style={{ color: t.ink1 }}>
                          {selectedTeam.allocations.length} recent allocations
                        </div>
                        <p className="text-[12.5px] leading-[19px]" style={{ color: t.ink2 }}>
                          Recorded allocations are historical accounting facts. They are not a withdrawable WKforce balance.
                        </p>
                      </div>
                      <div
                        className="px-3.5 py-2.5 rounded-[6px] border flex items-center gap-2 text-[12px]"
                        style={{
                          backgroundColor: t.ground,
                          borderColor: t.border,
                          color: t.ink2,
                        }}
                      >
                        <WkIcon name="file-text" size={12} style={{ color: t.ink3 }} />
                        <span>
                          {selectedTeam.financeSummaryLine ??
                            "Recorded allocations will appear here once settled."}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Allocations Ledger Table (Screens 15 & 16) */}
                  {selectedTeam.allocations.length > 0 && (
                    <div
                      className="rounded-[8px] border overflow-hidden"
                      style={{ backgroundColor: t.surface, borderColor: t.border }}
                    >
                      <div className="overflow-x-auto no-scrollbar">
                        <table className="w-full text-left border-collapse min-w-[560px]">
                          <thead>
                            <tr
                              className="border-b text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                              style={{
                                backgroundColor: t.ground,
                                borderColor: t.border,
                                color: t.ink3,
                              }}
                            >
                              <th className="px-5 py-3">AMOUNT</th>
                              <th className="px-5 py-3">RECORDED EVENT</th>
                              <th className="px-5 py-3">DATE</th>
                              <th className="px-5 py-3 text-right">STATUS</th>
                            </tr>
                          </thead>
                          <tbody className="text-[13px]">
                            {selectedTeam.allocations.map((al, idx) => (
                              <tr
                                key={al.id}
                                style={{
                                  borderTop: idx > 0 ? `1px solid ${t.border}` : "none",
                                }}
                              >
                                <td
                                  className="px-5 py-3.5 font-bold tabular-nums"
                                  style={{ color: t.ink1 }}
                                >
                                  {al.amount}
                                </td>
                                <td className="px-5 py-3.5" style={{ color: t.ink2 }}>
                                  {al.event}
                                </td>
                                <td
                                  className="px-5 py-3.5 tabular-nums"
                                  style={{ color: t.ink3 }}
                                >
                                  {al.date}
                                </td>
                                <td className="px-5 py-3.5 text-right">
                                  <span
                                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] text-[11px] font-semibold whitespace-nowrap"
                                    style={getStatusPillStyle(al.statusTone, t)}
                                  >
                                    {al.statusDot && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                    )}
                                    {al.statusLabel}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
      </div>
    </WkPageLayout>

      {/* ── CONFIRMATION MODALS: ARCHIVE TEAM / LEAVE TEAM ── */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setConfirmModal(null)}
          />
          <div
            className="relative z-10 w-[440px] max-w-full rounded-[8px] border shadow-2xl p-6 space-y-4"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div
              className="text-[10.5px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.ink3 }}
            >
              CONFIRM TEAM CHANGE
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
                <WkIcon
                  name={confirmModal === "archive" ? "archive" : "logout"}
                  size={16}
                />
              </span>
              <h2 className="text-[20px] font-bold" style={{ color: t.ink1 }}>
                {confirmModal === "archive" ? "Archive Team?" : "Leave Team?"}
              </h2>
            </div>

            <p className="text-[13.5px] leading-[21px]" style={{ color: t.ink2 }}>
              {confirmModal === "archive"
                ? "The Team and its history will be preserved. Active contracts must be resolved first."
                : "You will lose future Team access. Historical contribution evidence remains preserved."}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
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
                onClick={
                  confirmModal === "archive" ? handleArchiveTeam : handleLeaveTeam
                }
                className="h-[38px] rounded-[4px] border text-[13px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: t.dangerBg,
                  borderColor: t.dangerBorder,
                  color: t.dangerInk,
                }}
              >
                {confirmModal === "archive" ? "Archive Team" : "Leave Team"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
