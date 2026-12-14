"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  FileCode2,
  FileText,
  Layers,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { PROJECTS, ProjectItem, SITE_CONFIG } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  onJumpToRoleFit: () => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
  onJumpToRoleFit,
}: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = useMemo<CommandAction[]>(() => {
    const projectActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `project-${p.id}`,
      group: "Case Studies",
      label: `${p.index} / ${p.title} — ${p.subtitle}`,
      hint: p.status.split("·")[0].trim(),
      icon: <Layers className="w-4 h-4" />,
      run: () => {
        onSelectProject(p);
        onClose();
      },
    }));

    const quickActions: CommandAction[] = [
      {
        id: "role-fit",
        group: "Interactive",
        label: "Open Grounded Role Fit & Portfolio AI Assistant",
        hint: "Lab",
        icon: <Sparkles className="w-4 h-4" style={{ color: "var(--accent)" }} />,
        run: () => {
          onClose();
          onJumpToRoleFit();
        },
      },
      {
        id: "open-resume",
        group: "Quick Actions",
        label: "View / Download Resume (PDF)",
        hint: "1-Page PDF",
        icon: <FileText className="w-4 h-4" />,
        run: () => {
          window.open(SITE_CONFIG.socials.resume, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "copy-email",
        group: "Quick Actions",
        label: `Copy Email (${SITE_CONFIG.email})`,
        hint: "Clipboard",
        icon: <Copy className="w-4 h-4" />,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "toggle-theme",
        group: "Appearance",
        label:
          theme === "paper"
            ? "Switch to Obsidian Dark Mode"
            : "Switch to Paper Light Mode",
        hint: theme === "paper" ? "Dark" : "Light",
        icon:
          theme === "paper" ? (
            <Moon className="w-4 h-4" />
          ) : (
            <Sun className="w-4 h-4" />
          ),
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "nav-lab",
        group: "Navigation",
        label: "Jump to Craft & AI Lab",
        hint: "#lab",
        icon: <FileCode2 className="w-4 h-4" />,
        run: () => {
          onClose();
          document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Jump to Contact & Links",
        hint: "#contact",
        icon: <ArrowUpRight className="w-4 h-4" />,
        run: () => {
          onClose();
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "social-github",
        group: "Profiles",
        label: "Open GitHub (@AyoWorkPlace)",
        hint: "External",
        icon: <ArrowUpRight className="w-4 h-4" />,
        run: () => {
          window.open(SITE_CONFIG.socials.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "social-linkedin",
        group: "Profiles",
        label: "Open LinkedIn (Ayo Ola)",
        hint: "External",
        icon: <ArrowUpRight className="w-4 h-4" />,
        run: () => {
          window.open(SITE_CONFIG.socials.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "social-x",
        group: "Profiles",
        label: "Open X / Twitter (@ayowkp)",
        hint: "External",
        icon: <ArrowUpRight className="w-4 h-4" />,
        run: () => {
          window.open(SITE_CONFIG.socials.x, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    return [...projectActions, ...quickActions];
  }, [onClose, onCopyEmail, onJumpToRoleFit, onSelectProject, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, activeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh] bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl border border-hairline-strong shadow-2xl overflow-hidden rounded-xl"
            style={{ backgroundColor: "var(--bg)" }}
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-hairline">
              <Search className="w-4 h-4 shrink-0" style={{ color: "var(--muted)" }} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a project, action, or switch Paper / Obsidian..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded hover:bg-[var(--surface-subtle)] cursor-pointer"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" style={{ color: "var(--muted)" }} />
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div
                  className="py-10 text-center text-xs font-mono-tech uppercase tracking-wider"
                  style={{ color: "var(--muted)" }}
                >
                  No matching commands
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-colors cursor-pointer"
                      style={{
                        backgroundColor: isActive
                          ? "var(--surface-subtle)"
                          : "transparent",
                        color: "var(--ink)",
                      }}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className="shrink-0"
                          style={{
                            color: isActive ? "var(--accent)" : "var(--muted)",
                          }}
                        >
                          {item.icon}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.hint && (
                        <span
                          className="shrink-0 font-mono-tech text-[10px] tracking-[0.08em] uppercase px-2 py-0.5 rounded border border-hairline"
                          style={{ color: "var(--muted)" }}
                        >
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div
              className="flex items-center justify-between px-4 py-2.5 border-t border-hairline font-mono-tech text-[10px] uppercase tracking-[0.1em]"
              style={{
                color: "var(--muted)",
                backgroundColor: "var(--bg-elevated)",
              }}
            >
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
