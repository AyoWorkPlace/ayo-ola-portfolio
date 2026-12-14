"use client";

import React, { useState } from "react";
import { ValeGlyph, WkIcon } from "./WkIcon";
import { getStatusPillStyle, type WkThemeTokens } from "./wkTokens";
import { useEscapeKey } from "./useEscapeKey";
import type { WorkItemRecord } from "./workData";

/* ─── 1. REVIEW DELIVERY DRAWER (Screen 44) ─────────────────────────── */
export function ReviewDeliveryDrawer({
  t,
  item,
  onClose,
  onApprove,
  onRequestChanges,
}: {
  t: WkThemeTokens;
  item: WorkItemRecord;
  onClose: () => void;
  onApprove: () => void;
  onRequestChanges: () => void;
}) {
  useEscapeKey(true, onClose);
  const pkg =
    item.packages?.find((p) => p.stage === "in-review") ?? item.packages?.[0];
  if (!pkg) return null;

  const warnPill = getStatusPillStyle("warn", t);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/35" onClick={onClose} />
      <div
        className="relative z-10 w-[520px] max-w-full h-full flex flex-col border-l shadow-2xl"
        style={{ backgroundColor: t.surface, borderColor: t.border }}
      >
        {/* Header */}
        <div
          className="px-6 py-5 border-b flex items-start justify-between gap-4"
          style={{ borderColor: t.border }}
        >
          <div>
            <div
              className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.ink3 }}
            >
              DELIVERY
            </div>
            <h2
              className="text-[20px] font-bold tracking-[-0.015em] mt-0.5"
              style={{ color: t.ink1 }}
            >
              Review delivery
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-[4px] border flex items-center justify-center cursor-pointer"
            style={{
              backgroundColor: t.ground,
              borderColor: t.border,
              color: t.ink2,
            }}
            aria-label="Close drawer"
          >
            <WkIcon name="x" size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Submitted package header */}
          <div>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ink3 }}
              >
                SUBMITTED PACKAGE
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase tracking-[0.04em]"
                style={warnPill}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                SUBMITTED FOR REVIEW
              </span>
            </div>
            <div
              className="text-[17px] font-bold mt-1.5"
              style={{ color: t.ink1 }}
            >
              {pkg.title}
            </div>
            <div className="text-[13px] mt-1" style={{ color: t.ink3 }}>
              Submitted {pkg.submittedAt ?? "Nov 29, 2026 · 9:06 AM"} by{" "}
              {item.counterpartyName ?? "Kemi O."}
            </div>
          </div>

          {/* Submitted note */}
          <div
            className="p-4 rounded-[8px] border space-y-1.5"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div
              className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.ink3 }}
            >
              SUBMITTED NOTE
            </div>
            <p className="text-[13.5px] leading-[21px]" style={{ color: t.ink1 }}>
              {pkg.submissionNote ??
                "Final deliverables and supporting documentation are attached for review."}
            </p>
          </div>

          {/* Submitted evidence */}
          <div
            className="p-4 rounded-[8px] border space-y-3"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div className="flex items-center justify-between">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ink3 }}
              >
                SUBMITTED EVIDENCE
              </span>
              <span
                className="px-2 py-0.5 rounded-[4px] border text-[10.5px] font-semibold uppercase"
                style={{
                  backgroundColor: t.ground,
                  borderColor: t.border,
                  color: t.ink2,
                }}
              >
                {(pkg.files?.length ?? 0)} FILES
              </span>
            </div>

            <div className="space-y-2.5">
              {(pkg.files ?? []).map((f) => (
                <div
                  key={f.name}
                  className="p-3 rounded-[6px] border flex items-center justify-between gap-3 flex-wrap"
                  style={{ backgroundColor: t.ground, borderColor: t.border }}
                >
                  <div className="flex items-center gap-3 min-w-0">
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
                        {f.meta.split(" · ")[0]}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {f.previewable && (
                      <button
                        type="button"
                        className="h-[30px] px-2.5 rounded-[4px] border text-[12px] font-medium cursor-pointer"
                        style={{
                          backgroundColor: t.surface,
                          borderColor: t.borderStrong,
                          color: t.ink1,
                        }}
                      >
                        Preview
                      </button>
                    )}
                    <button
                      type="button"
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
                </div>
              ))}
            </div>
          </div>

          {/* Agreed Acceptance Criteria */}
          <div
            className="p-4 rounded-[8px] border space-y-1.5"
            style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
          >
            <div
              className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.primary }}
            >
              AGREED ACCEPTANCE CRITERIA
            </div>
            <p className="text-[13.5px] leading-[20px]" style={{ color: t.ink1 }}>
              {pkg.criteria}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className="px-6 py-4 border-t space-y-3"
          style={{ backgroundColor: t.surface, borderColor: t.border }}
        >
          <div
            className="flex items-center gap-2 text-[12px]"
            style={{ color: t.ink3 }}
          >
            <WkIcon name="info-circle" size={13} />
            <span>Approving accepts the submitted work. It does not release payment.</span>
          </div>
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onRequestChanges}
              className="h-[38px] px-4 rounded-[4px] border text-[13px] font-medium cursor-pointer"
              style={{
                backgroundColor: t.surface,
                borderColor: t.borderStrong,
                color: t.ink1,
              }}
            >
              Request changes
            </button>
            <button
              type="button"
              onClick={onApprove}
              className="h-[38px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: t.primary,
                color: t.primaryText,
              }}
            >
              <WkIcon name="check" size={15} />
              <span>Approve · {pkg.amount}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── 2. PREPARE DELIVERY DRAWER — TALENT (Screen 67) ─────────────────── */
export function PrepareDeliveryDrawer({
  t,
  item,
  onClose,
  onSubmit,
}: {
  t: WkThemeTokens;
  item: WorkItemRecord;
  onClose: () => void;
  onSubmit: (note: string) => void;
}) {
  const pkg =
    item.packages?.find((p) => p.stage === "in-progress") ?? item.packages?.[0];
  const [files, setFiles] = useState([
    { name: "fleet-dashboard-ui.zip", meta: "4.8 MB · Ready to upload" },
  ]);
  const [linkInput, setLinkInput] = useState("");
  const [links, setLinks] = useState<string[]>([]);
  const [note, setNote] = useState("");
  useEscapeKey(true, onClose);

  if (!pkg) return null;
  const infoPill = getStatusPillStyle("info", t);

  const handleAddLink = () => {
    const trimmed = linkInput.trim();
    if (!trimmed) return;
    setLinks((prev) => [...prev, trimmed]);
    setLinkInput("");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/35" onClick={onClose} />
      <div
        className="relative z-10 w-[520px] max-w-full h-full flex flex-col border-l shadow-2xl"
        style={{ backgroundColor: t.surface, borderColor: t.border }}
      >
        <div
          className="px-6 py-5 border-b flex items-start justify-between gap-4"
          style={{ borderColor: t.border }}
        >
          <div>
            <div
              className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.ink3 }}
            >
              DELIVERY
            </div>
            <h2
              className="text-[20px] font-bold tracking-[-0.015em] mt-0.5"
              style={{ color: t.ink1 }}
            >
              Prepare delivery
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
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

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Selected package */}
          <div>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ink3 }}
              >
                SELECTED PACKAGE
              </span>
              <span
                className="px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase tracking-[0.04em]"
                style={infoPill}
              >
                {(pkg.dueLabel ?? "DUE DEC 7").toUpperCase()} · {pkg.amount}
              </span>
            </div>
            <div
              className="text-[17px] font-bold mt-1.5"
              style={{ color: t.ink1 }}
            >
              {pkg.title}
            </div>
          </div>

          {/* Evidence dropzone */}
          <div className="space-y-3">
            <div
              className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.ink3 }}
            >
              EVIDENCE
            </div>
            <div
              className="p-4 rounded-[8px] border border-dashed space-y-3"
              style={{ backgroundColor: t.ground, borderColor: t.borderStrong }}
            >
              <p className="text-[13px] leading-[19px]" style={{ color: t.ink2 }}>
                Add files, links, or a clear note about the work you are sending for review.
              </p>
              <button
                type="button"
                onClick={() =>
                  setFiles((prev) =>
                    prev.some((f) => f.name === "dashboard-qa-walkthrough.mp4")
                      ? prev
                      : [
                          ...prev,
                          {
                            name: "dashboard-qa-walkthrough.mp4",
                            meta: "12.4 MB · Ready to upload",
                          },
                        ]
                  )
                }
                className="h-[34px] px-3.5 rounded-[4px] border text-[12.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                <WkIcon name="paperclip" size={13} />
                <span>Choose files</span>
              </button>
            </div>

            {files.map((f) => (
              <div
                key={f.name}
                className="p-3 rounded-[6px] border flex items-center justify-between gap-3"
                style={{ backgroundColor: t.surface, borderColor: t.border }}
              >
                <div className="flex items-center gap-3 min-w-0">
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
                  onClick={() =>
                    setFiles((prev) => prev.filter((itemFile) => itemFile.name !== f.name))
                  }
                  className="h-[30px] px-2.5 rounded-[4px] border text-[12px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: t.surface,
                    borderColor: t.borderStrong,
                    color: t.ink1,
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Add a link */}
          <div className="space-y-2">
            <label
              className="block text-[12.5px] font-semibold"
              style={{ color: t.ink1 }}
            >
              Add a link
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={linkInput}
                onChange={(e) => setLinkInput(e.target.value)}
                placeholder="https://..."
                className="flex-1 h-[38px] px-3 rounded-[4px] border text-[13px] outline-none"
                style={{
                  backgroundColor: t.ground,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              />
              <button
                type="button"
                onClick={handleAddLink}
                className="h-[38px] px-3.5 rounded-[4px] border text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: t.surface,
                  borderColor: t.borderStrong,
                  color: t.ink1,
                }}
              >
                <WkIcon name="link" size={14} />
                <span>Add</span>
              </button>
            </div>
            {links.length > 0 && (
              <div className="space-y-1.5 pt-1">
                {links.map((lk) => (
                  <div
                    key={lk}
                    className="px-3 py-1.5 rounded-[4px] border text-[12px] flex items-center justify-between"
                    style={{
                      backgroundColor: t.wash,
                      borderColor: t.washBorder,
                      color: t.primary,
                    }}
                  >
                    <span className="truncate">{lk}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setLinks((prev) => prev.filter((x) => x !== lk))
                      }
                      className="cursor-pointer ml-2"
                    >
                      <WkIcon name="x" size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Note to client */}
          <div className="space-y-2">
            <label
              className="block text-[12.5px] font-semibold"
              style={{ color: t.ink1 }}
            >
              Note to the client
            </label>
            <textarea
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Explain what is included in this delivery..."
              className="w-full p-3 rounded-[4px] border text-[13px] outline-none resize-none"
              style={{
                backgroundColor: t.surface,
                borderColor: t.borderStrong,
                color: t.ink1,
              }}
            />
          </div>

          {/* Agreed acceptance criteria */}
          <div
            className="p-4 rounded-[8px] border space-y-1.5"
            style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
          >
            <div
              className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.primary }}
            >
              AGREED ACCEPTANCE CRITERIA
            </div>
            <p className="text-[13.5px] leading-[20px]" style={{ color: t.ink1 }}>
              {pkg.criteria}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className="px-6 py-4 border-t space-y-3"
          style={{ backgroundColor: t.surface, borderColor: t.border }}
        >
          <div
            className="flex items-start gap-2 text-[12px]"
            style={{ color: t.ink3 }}
          >
            <WkIcon name="info-circle" size={13} className="mt-0.5" />
            <span>
              Submitting sends this package to the client for review. It does not release payment.
            </span>
          </div>
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="h-[38px] px-4 rounded-[4px] border text-[13px] font-medium cursor-pointer"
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
              onClick={() => onSubmit(note || "Dashboard UI & charts bundle submitted for review.")}
              className="h-[38px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-2 cursor-pointer"
              style={{
                backgroundColor: t.primary,
                color: t.primaryText,
              }}
            >
              <WkIcon name="send" size={13} />
              <span>Submit for review</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── 3. AGENT RUN VERIFICATION DRAWER (Agent Work Review) ────────────── */
export function AgentVerificationDrawer({
  t,
  item,
  onClose,
  onApprove,
  onPause,
}: {
  t: WkThemeTokens;
  item: WorkItemRecord;
  onClose: () => void;
  onApprove: () => void;
  onPause: () => void;
}) {
  useEscapeKey(true, onClose);
  const warnPill = getStatusPillStyle("warn", t);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/35" onClick={onClose} />
      <div
        className="relative z-10 w-[520px] max-w-full h-full flex flex-col border-l shadow-2xl"
        style={{ backgroundColor: t.surface, borderColor: t.border }}
      >
        <div
          className="px-6 py-5 border-b flex items-start justify-between gap-4"
          style={{ borderColor: t.border }}
        >
          <div>
            <div
              className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.ink3 }}
            >
              VERIFICATION CHECKPOINT
            </div>
            <h2
              className="text-[20px] font-bold tracking-[-0.015em] mt-0.5"
              style={{ color: t.ink1 }}
            >
              Review agent verification
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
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

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          <div className="flex items-center justify-between gap-2">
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
                <div className="text-[15px] font-bold" style={{ color: t.ink1 }}>
                  {item.title}
                </div>
                <div className="text-[12px]" style={{ color: t.ink3 }}>
                  Vale · WKforce managed agent
                </div>
              </div>
            </div>
            <span
              className="px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase"
              style={warnPill}
            >
              PENDING DECISION
            </span>
          </div>

          {item.agentBudget && (
            <div
              className="p-4 rounded-[8px] border space-y-3"
              style={{ backgroundColor: t.ground, borderColor: t.border }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ink3 }}
                >
                  BUDGET CONSUMPTION
                </span>
                <span
                  className="px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold"
                  style={getStatusPillStyle(item.agentBudget.usedTone, t)}
                >
                  {item.agentBudget.usedLabel}
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span
                  className="text-[24px] font-bold tabular-nums"
                  style={{ color: t.ink1 }}
                >
                  {item.agentBudget.spent}
                </span>
                <span className="text-[13px]" style={{ color: t.ink3 }}>
                  {item.agentBudget.ceilingLabel}
                </span>
              </div>
              <div
                className="h-1.5 rounded-full overflow-hidden"
                style={{ backgroundColor: t.border }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${item.agentBudget.percent}%`,
                    backgroundColor: t.primary,
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span style={{ color: t.ink3 }}>{item.agentBudget.remainingLabel}</span>
                <span className="font-semibold tabular-nums" style={{ color: t.ink1 }}>
                  {item.agentBudget.remainingAmount}
                </span>
              </div>
            </div>
          )}

          <div
            className="p-4 rounded-[8px] border space-y-3"
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div
              className="text-[11px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: t.ink3 }}
            >
              RECORDED CHECK ACTIVITY
            </div>
            <div className="space-y-2.5 text-[13px]">
              <div className="flex items-start gap-2.5">
                <WkIcon name="check-circle" size={14} style={{ color: t.okStripe }} className="mt-0.5" />
                <div>
                  <div className="font-medium" style={{ color: t.ink1 }}>
                    14 competitor catalog URLs parsed
                  </div>
                  <div className="text-[12px]" style={{ color: t.ink3 }}>
                    Zero external mutations · Read-only policy enforced
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <WkIcon name="shield-check" size={14} style={{ color: t.primary }} className="mt-0.5" />
                <div>
                  <div className="font-medium" style={{ color: t.ink1 }}>
                    Price delta table prepared for export
                  </div>
                  <div className="text-[12px]" style={{ color: t.ink3 }}>
                    Awaiting employer verification before finalizing receipt
                  </div>
                </div>
              </div>
            </div>
          </div>

          {item.autonomyPolicy && (
            <div
              className="p-4 rounded-[8px] border space-y-2"
              style={{ backgroundColor: t.wash, borderColor: t.washBorder }}
            >
              <div
                className="text-[11px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.primary }}
              >
                AUTONOMY SAFEGUARD
              </div>
              <p className="text-[13px] leading-[19px]" style={{ color: t.ink1 }}>
                {item.autonomyPolicy.sideEffectClass}. Approving allows Vale to finalize the verified report within the {item.autonomyPolicy.budgetCeiling} ceiling.
              </p>
            </div>
          )}
        </div>

        <div
          className="px-6 py-4 border-t flex items-center justify-end gap-2.5"
          style={{ backgroundColor: t.surface, borderColor: t.border }}
        >
          <button
            type="button"
            onClick={onPause}
            className="h-[38px] px-4 rounded-[4px] border text-[13px] font-medium cursor-pointer"
            style={{
              backgroundColor: t.surface,
              borderColor: t.borderStrong,
              color: t.ink1,
            }}
          >
            Pause run
          </button>
          <button
            type="button"
            onClick={onApprove}
            className="h-[38px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            style={{
              backgroundColor: t.primary,
              color: t.primaryText,
            }}
          >
            <WkIcon name="check" size={15} />
            <span>Approve verification</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── 4. PROPOSE DIFFERENT TERMS MODAL (Screen 58) ────────────────────── */
export function ProposeTermsModal({
  t,
  item,
  onClose,
  onSend,
}: {
  t: WkThemeTokens;
  item: WorkItemRecord;
  onClose: () => void;
  onSend: (newTotal: number, msg: string) => void;
}) {
  const pkgDefs = item.actionBanner?.counterofferPackages ?? [
    { label: "First 30 descriptions price", price: 360 },
    { label: "Remaining 30 descriptions price", price: 360 },
  ];
  const baseTotal = item.actionBanner?.counterofferBaseTotal ?? 600;

  const [startDate, setStartDate] = useState("12/01/2026");
  const [endDate, setEndDate] = useState("12/11/2026");
  const [prices, setPrices] = useState<number[]>(pkgDefs.map((p) => p.price));
  const [message, setMessage] = useState("");
  useEscapeKey(true, onClose);

  const total = prices.reduce((acc, v) => acc + (Number.isFinite(v) ? v : 0), 0);
  const delta = total - baseTotal;
  const deltaSign = delta >= 0 ? "+" : "-";
  const warnPill = getStatusPillStyle("warn", t);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className="relative z-10 w-[560px] max-w-full rounded-[8px] border shadow-2xl overflow-hidden"
        style={{ backgroundColor: t.surface, borderColor: t.border }}
      >
        <div className="p-6 space-y-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                className="text-[20px] font-bold tracking-[-0.015em]"
                style={{ color: t.ink1 }}
              >
                Propose different terms
              </h2>
              <p className="text-[13px] mt-0.5" style={{ color: t.ink3 }}>
                Only changed terms are sent for review.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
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

          {/* Info Banner */}
          <div
            className="px-4 py-3 rounded-[6px] border flex items-start gap-2.5 text-[13px]"
            style={{ backgroundColor: t.wash, borderColor: t.washBorder, color: t.ink1 }}
          >
            <WkIcon name="info-circle" size={15} style={{ color: t.primary }} className="mt-0.5" />
            <span>
              Package prices determine the milestone contract value shown throughout Work.
            </span>
          </div>

          {/* Date Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label className="block text-[12.5px] font-semibold" style={{ color: t.ink1 }}>
                Start date
              </label>
              <div
                className="h-[38px] px-3 rounded-[4px] border flex items-center justify-between gap-2"
                style={{ backgroundColor: t.surface, borderColor: t.borderStrong }}
              >
                <input
                  type="text"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-transparent outline-none text-[13px] tabular-nums"
                  style={{ color: t.ink1 }}
                />
                <WkIcon name="calendar" size={13} style={{ color: t.ink3 }} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-[12.5px] font-semibold" style={{ color: t.ink1 }}>
                End date
              </label>
              <div
                className="h-[38px] px-3 rounded-[4px] border flex items-center justify-between gap-2"
                style={{ backgroundColor: t.surface, borderColor: t.borderStrong }}
              >
                <input
                  type="text"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-transparent outline-none text-[13px] tabular-nums"
                  style={{ color: t.ink1 }}
                />
                <WkIcon name="calendar" size={13} style={{ color: t.ink3 }} />
              </div>
            </div>
          </div>

          {/* Package Prices */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {pkgDefs.map((p, idx) => (
              <div key={p.label} className="space-y-1.5">
                <label className="block text-[12.5px] font-semibold" style={{ color: t.ink1 }}>
                  {p.label}
                </label>
                <div
                  className="h-[38px] px-3 rounded-[4px] border flex items-center gap-2"
                  style={{ backgroundColor: t.ground, borderColor: t.borderStrong }}
                >
                  <span className="text-[13px]" style={{ color: t.ink3 }}>
                    $
                  </span>
                  <input
                    type="number"
                    min={0}
                    step={10}
                    value={prices[idx]}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value) || 0;
                      setPrices((prev) => prev.map((x, i) => (i === idx ? val : x)));
                    }}
                    className="w-full bg-transparent outline-none text-[13px] tabular-nums"
                    style={{ color: t.ink1 }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Live Total Summary Bar */}
          <div
            className="px-4 py-3 rounded-[6px] border flex items-center justify-between gap-3 flex-wrap"
            style={{ backgroundColor: t.ground, borderColor: t.border }}
          >
            <span className="text-[13px]" style={{ color: t.ink2 }}>
              Proposed milestone contract total
            </span>
            <div className="flex items-center gap-2.5">
              <span
                className="text-[17px] font-bold tabular-nums"
                style={{ color: t.ink1 }}
              >
                ${total.toFixed(2)}
              </span>
              <span
                className="px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase tabular-nums"
                style={warnPill}
              >
                {deltaSign}${Math.abs(delta).toFixed(2)} VS ${baseTotal.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Optional Message */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <label className="text-[12.5px] font-semibold" style={{ color: t.ink1 }}>
                Message
              </label>
              <span className="text-[12px]" style={{ color: t.ink3 }}>
                Optional
              </span>
            </div>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Explain any schedule or pricing adjustments for ${item.counterpartyName ?? "counterparty"}...`}
              className="w-full p-3 rounded-[4px] border text-[13px] outline-none resize-none"
              style={{
                backgroundColor: t.surface,
                borderColor: t.borderStrong,
                color: t.ink1,
              }}
            />
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="h-[38px] px-4 rounded-[4px] border text-[13px] font-medium cursor-pointer"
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
              onClick={() => onSend(total, message)}
              className="h-[38px] px-4 rounded-[4px] text-[13px] font-semibold inline-flex items-center gap-2 cursor-pointer"
              style={{
                backgroundColor: t.primary,
                color: t.primaryText,
              }}
            >
              <WkIcon name="send" size={13} />
              <span>Send counteroffer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
