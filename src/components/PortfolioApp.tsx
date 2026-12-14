"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { ProjectItem, SITE_CONFIG } from "@/data/portfolio";
import { SwissAtmosphere } from "./SwissAtmosphere";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { SelectedWorks } from "./SelectedWorks";
import { CraftLab } from "./CraftLab";
import { ProcessSection } from "./ProcessSection";
import { Footer } from "./Footer";
import { CommandPalette } from "./CommandPalette";

export function PortfolioApp() {
  const router = useRouter();
  const [commandOpen, setCommandOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(SITE_CONFIG.email).catch(() => {});
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2200);
  }, []);

  const handleJumpToRoleFit = useCallback(() => {
    document.getElementById("role-fit")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleOpenProject = useCallback(
    (project: ProjectItem) => {
      router.push(`/work/${project.id}`);
    },
    [router]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col">
      <SwissAtmosphere />
      <Header onOpenCommand={() => setCommandOpen(true)} />

      <main className="flex-1">
        <Hero
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onOpenRoleFit={handleJumpToRoleFit}
        />
        <SelectedWorks />
        <CraftLab onSelectProject={handleOpenProject} />
        <ProcessSection />
      </main>

      <Footer
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={handleOpenProject}
        onCopyEmail={handleCopyEmail}
        onJumpToRoleFit={handleJumpToRoleFit}
      />

      {/* Crisp Editorial Toast */}
      <AnimatePresence>
        {emailCopied && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="fixed bottom-5 right-5 z-[95] flex items-center gap-2 px-4 py-2.5 rounded-full border border-hairline-strong shadow-lg text-xs font-mono-tech uppercase tracking-wider"
            style={{
              backgroundColor: "var(--ink)",
              color: "var(--bg)",
            }}
          >
            <Check className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
            <span>Copied {SITE_CONFIG.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
