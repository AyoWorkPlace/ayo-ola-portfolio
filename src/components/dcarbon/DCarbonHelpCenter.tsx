"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import {
  DCarbonButton,
  DCarbonFilterPills,
  DCarbonPagination,
} from "./DCarbonButton";
import { MatChevronRight } from "./MaterialIcons";
import {
  AUDIENCE_TOPICS,
  GUIDE_ARTICLES,
  QUICK_LINKS,
  type GuideCategory,
  type QuickLinkGuide,
} from "./helpCenterData";

const CATEGORIES: GuideCategory[] = [
  "All Categories",
  "Solar Owners",
  "Industry Partners",
  "REC Buyers",
];

interface DCarbonHelpCenterProps {
  forceMobile?: boolean;
  onNavigateHome: () => void;
  onSelectArticle: (articleId: string) => void;
  onNotify: (msg: string) => void;
}

export function DCarbonHelpCenter({
  forceMobile = false,
  onNavigateHome,
  onSelectArticle,
  onNotify,
}: DCarbonHelpCenterProps) {
  const m = forceMobile;
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<GuideCategory>("All Categories");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeQuickLink, setActiveQuickLink] =
    useState<QuickLinkGuide | null>(null);

  useEffect(() => {
    if (!activeQuickLink) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveQuickLink(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeQuickLink]);

  const q = searchQuery.trim().toLowerCase();

  const filteredTopics = useMemo(() => {
    if (!q) return AUDIENCE_TOPICS;
    return AUDIENCE_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.examples.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredGuides = useMemo(() => {
    return GUIDE_ARTICLES.filter((g) => {
      const catOk =
        selectedCategory === "All Categories" ||
        g.category === selectedCategory;
      const searchOk =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [selectedCategory, q]);

  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(filteredGuides.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const visibleGuides = filteredGuides.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const handleTopicClick = (cat: GuideCategory) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
    const el = document.getElementById("dc-help-guides");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="w-full bg-white text-[#1E1E1E]">
      {/* ================================================================
          01 / HELP CENTER OVERVIEW (824fr Topics + 400fr Quick Links, gap 56px)
      ================================================================ */}
      <section className="bg-white">
        <div
          className={`mx-auto ${
            m
              ? "px-4 pt-10 pb-10"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 pt-12 sm:pt-14 pb-12 lg:pb-16"
          }`}
        >
          <div
            className={`grid ${
              m
                ? "grid-cols-1 gap-8"
                : "grid-cols-1 lg:grid-cols-[824fr_400fr] gap-10 lg:gap-14 items-stretch"
            }`}
          >
            {/* Left Column: Breadcrumbs + Search + 4 Audience Topics */}
            <div className="flex flex-col items-start gap-8 sm:gap-10">
              {/* Breadcrumbs (Home > Resources > Help) */}
              <nav
                aria-label="Help Center Breadcrumb"
                className="flex items-center gap-2.5 sm:gap-3 text-[14px] leading-[20px] font-normal"
              >
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="text-[#056C69] hover:underline cursor-pointer"
                >
                  Home
                </button>
                <MatChevronRight className="w-4 h-4 text-[#0F172A] shrink-0" />
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="text-[#056C69] hover:underline cursor-pointer"
                >
                  Resources
                </button>
                <MatChevronRight className="w-4 h-4 text-[#0F172A] shrink-0" />
                <span className="text-[#1E1E1E] font-medium">Help</span>
              </nav>

              {/* Help Search */}
              <div className="w-full flex flex-col items-start gap-4">
                <h1 className="text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px] font-bold tracking-[-0.02em] text-[#012444]">
                  How can we help?
                </h1>
                <div className="w-full h-[54px] px-4 flex items-center gap-3.5 border border-[#7CABDE] rounded-[8px] bg-white focus-within:border-[#056C69] focus-within:ring-2 focus-within:ring-[#056C69]/15 transition-all">
                  <Search
                    className="w-4 h-4 text-[#4C78A8] shrink-0"
                    strokeWidth={2.2}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search guides, payouts, WREGIS, Instapull..."
                    aria-label="Search DCarbon Help Center"
                    className="w-full bg-transparent text-[15.5px] sm:text-[16px] leading-[24px] text-[#1E1E1E] placeholder:text-[#7CABDE] outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setCurrentPage(1);
                      }}
                      aria-label="Clear search"
                      className="p-1 text-[#626060] hover:text-[#056C69] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* 4 Audience Topics Stack */}
              <div className="w-full flex flex-col gap-4">
                {filteredTopics.length === 0 ? (
                  <div className="rounded-[12px] border border-[#e5e7eb] bg-[#F6F9FC] p-6 text-[15px] text-[#595959]">
                    No audience topics match &ldquo;{searchQuery}&rdquo;. Check
                    Power Guides below or clear your search.
                  </div>
                ) : (
                  filteredTopics.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleTopicClick(topic.filterCategory)}
                      className="group w-full min-h-[120px] rounded-[12px] bg-white border border-[#E5EBF0] hover:border-[#056C69] flex flex-row items-center text-left overflow-hidden transition-all duration-200 cursor-pointer"
                      style={{
                        boxShadow: "0px 4px 16px rgba(1, 36, 68, 0.06)",
                      }}
                    >
                      {/* Left Building Illustration */}
                      <div
                        className={`${
                          m
                            ? "w-[76px] min-h-[104px] p-2.5"
                            : "w-[108px] sm:w-[124px] h-[124px] p-4"
                        } shrink-0 flex items-center justify-center`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={topic.icon}
                          alt=""
                          aria-hidden="true"
                          className={`${
                            m ? "h-[68px]" : "h-[86px] sm:h-[98px]"
                          } w-auto object-contain transition-transform duration-300 group-hover:scale-105`}
                        />
                      </div>

                      {/* Right Content */}
                      <div
                        className={`flex-1 ${
                          m ? "py-3.5 pr-4 pl-1" : "p-4 sm:py-5 sm:pr-6"
                        } flex flex-col items-start gap-1 min-w-0`}
                      >
                        <h2
                          className={`${
                            m
                              ? "text-[18px] leading-[24px]"
                              : "text-[20px] sm:text-[21px] leading-[28px]"
                          } font-semibold text-[#1E1E1E] group-hover:text-[#056C69] transition-colors`}
                        >
                          {topic.title}
                        </h2>
                        <div className="flex flex-col items-start gap-2 w-full">
                          <p className="text-[14.5px] sm:text-[15.5px] leading-[23px] font-normal text-[#4B5563]">
                            {topic.description}
                          </p>
                          <p className="text-[13.5px] sm:text-[14px] leading-[20px] font-medium text-[#056C69]/80">
                            {topic.examples}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Right Column: Quick Links Panel */}
            <aside
              className="w-full rounded-[12px] p-6 sm:p-8 flex flex-col items-start gap-[18px]"
              style={{ backgroundColor: "rgba(0, 180, 174, 0.08)" }}
            >
              <h2 className="text-[17px] leading-[24px] font-bold text-[#012444]">
                Quick Links
              </h2>

              <ul className="w-full flex flex-col items-start gap-3">
                {QUICK_LINKS.map((link) => (
                  <li key={link.title} className="w-full">
                    <button
                      type="button"
                      onClick={() => setActiveQuickLink(link)}
                      className="text-[15.5px] leading-[24px] font-medium text-[#056C69] hover:text-[#013331] hover:underline underline-offset-4 text-left cursor-pointer transition-colors"
                    >
                      {link.title}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* ================================================================
          02 / POWER GUIDES SECTION (#F6F9FC)
      ================================================================ */}
      <section
        id="dc-help-guides"
        className="bg-[#F6F9FC] border-t border-[#e5e7eb]/70"
      >
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14 gap-8"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-16 lg:py-20 gap-10"
          } flex flex-col items-start`}
        >
          {/* Guides Header & Unified Category Filter Pills */}
          <div className="w-full flex flex-col items-start gap-5 sm:gap-6">
            <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px] font-bold tracking-[-0.02em] text-[#012444]">
              Power Guides
            </h2>

            <DCarbonFilterPills
              categories={CATEGORIES}
              selected={selectedCategory}
              onSelect={(cat) => {
                setSelectedCategory(cat);
                setCurrentPage(1);
              }}
            />
          </div>

          {/* Guide Article Rows (768fr content / 472fr media, balanced proportions) */}
          <div className="w-full flex flex-col gap-9">
            {visibleGuides.length === 0 ? (
              <div className="rounded-[12px] bg-white border border-[#e5e7eb] p-8 text-center text-[15px] text-[#4B5563]">
                No guides matched your current search or category filter.
              </div>
            ) : (
              visibleGuides.map((article) => (
                <article
                  key={article.id}
                  className={`w-full grid ${
                    m
                      ? "grid-cols-1 gap-5"
                      : "grid-cols-1 lg:grid-cols-[768fr_472fr] gap-6 lg:gap-10 items-center"
                  }`}
                >
                  {/* Left Content */}
                  <div className="flex flex-col items-start">
                    {/* Category Tag with 4px #056C69 Left Accent */}
                    <div
                      className="h-8 pr-5 inline-flex items-center gap-4"
                      style={{ backgroundColor: "rgba(3, 153, 148, 0.16)" }}
                    >
                      <span className="w-1 h-8 bg-[#056C69] rounded-r-[4px] block shrink-0" />
                      <span className="text-[13.5px] leading-[18px] font-semibold text-[#056C69]">
                        {article.category}
                      </span>
                    </div>

                    {/* Title, Summary, Accessible Tertiary Read More */}
                    <div
                      className={`w-full flex flex-col items-start gap-3 ${
                        m ? "py-4 px-1" : "py-4 px-4 sm:px-6"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article.id)}
                        className="text-left group cursor-pointer"
                      >
                        <h3 className="text-[19px] sm:text-[21px] leading-[26px] sm:leading-[29px] font-semibold text-[#012444] group-hover:text-[#056C69] transition-colors">
                          {article.title}
                        </h3>
                      </button>
                      <p className="text-[15px] sm:text-[15.5px] leading-[24px] sm:leading-[25px] font-normal text-[#4B5563] max-w-[64ch]">
                        {article.summary}
                      </p>
                      <DCarbonButton
                        variant="tertiary"
                        size="sm"
                        onClick={() => onSelectArticle(article.id)}
                      >
                        Read more
                      </DCarbonButton>
                    </div>
                  </div>

                  {/* Right Media Card (Balanced 232px height, rounded 12px) */}
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article.id)}
                    aria-label={`Read ${article.title}`}
                    className={`group relative w-full ${
                      m ? "h-[200px]" : "h-[216px] sm:h-[232px]"
                    } rounded-[12px] overflow-hidden bg-[#4C78A8] cursor-pointer shadow-xs block`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </button>
                </article>
              ))
            )}
          </div>

          {/* Uniform Pagination Bar */}
          <DCarbonPagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>

      {/* ================================================================
          03 / CONTACT SUPPORT SECTION (#056C69, 3-Column)
      ================================================================ */}
      <section className="bg-[#056C69] text-[#E5E7EB]">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-14 lg:py-16"
          }`}
        >
          <div
            className={`grid ${
              m ? "grid-cols-1 gap-8" : "grid-cols-1 md:grid-cols-3 gap-10"
            } items-start`}
          >
            <div className="flex flex-col items-start gap-2.5">
              <h3 className="text-[17px] leading-[24px] font-bold text-white">
                Live Chat
              </h3>
              <p className="text-[15px] leading-[24px] font-normal text-[#E5E7EB]">
                Connect directly with our California REC specialists Monday
                through Friday, 8am–5pm PT.
              </p>
              <DCarbonButton
                variant="tertiary"
                tone="on-dark"
                size="sm"
                underline
                showArrow={false}
                onClick={() => onNotify("Live Chat opens in production")}
              >
                Start Live Chat
              </DCarbonButton>
            </div>

            <div className="flex flex-col items-start gap-2.5">
              <h3 className="text-[17px] leading-[24px] font-bold text-white">
                Submit a Support Ticket
              </h3>
              <p className="text-[15px] leading-[24px] font-normal text-[#E5E7EB]">
                Need help with utility meter authorization, PTO documents, or
                statements? Our team replies within 1 business day.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4">
              <div className="flex flex-col items-start gap-1">
                <h3 className="text-[17px] leading-[24px] font-bold text-white">
                  Press &amp; Media Inquiries
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    onNotify("press@dcarbon.solutions (preview mode)")
                  }
                  className="text-[15px] leading-[24px] font-normal text-[#E5E7EB] hover:text-[#FFDF22] transition-colors cursor-pointer"
                >
                  press@dcarbon.solutions
                </button>
              </div>
              <div className="flex flex-col items-start gap-1">
                <h3 className="text-[17px] leading-[24px] font-bold text-white">
                  Compliance &amp; Registry Desk
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    onNotify("compliance@dcarbon.solutions (preview mode)")
                  }
                  className="text-[15px] leading-[24px] font-normal text-[#E5E7EB] hover:text-[#FFDF22] transition-colors cursor-pointer"
                >
                  compliance@dcarbon.solutions
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick-Link Summary Modal with Direct Jump to Full Article */}
      <AnimatePresence>
        {activeQuickLink && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveQuickLink(null)}
            className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-white text-[#1E1E1E] p-6 sm:p-7 space-y-5 shadow-2xl border border-[#e5e7eb]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-[#039994]/15 text-[#056C69] text-[12px] font-semibold tracking-wider uppercase">
                    QUICK LINK GUIDE
                  </span>
                  <h3 className="text-[20px] sm:text-[22px] font-bold text-[#012444] leading-snug">
                    {activeQuickLink.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveQuickLink(null)}
                  aria-label="Close guide"
                  className="p-1.5 rounded-full hover:bg-[#f3f4f6] text-[#595959] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[15px] leading-[24px] text-[#4B5563]">
                {activeQuickLink.subtitle}
              </p>

              <ol className="space-y-3 pt-1">
                {activeQuickLink.steps.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-[14.5px] text-[#374151]"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#056C69] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-[23px]">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="pt-3 border-t border-[#e5e7eb] flex flex-wrap items-center justify-between gap-3">
                <DCarbonButton
                  variant="tertiary"
                  size="sm"
                  onClick={() => {
                    const targetId = activeQuickLink.targetArticleId;
                    setActiveQuickLink(null);
                    onSelectArticle(targetId);
                  }}
                >
                  Read full guide
                </DCarbonButton>

                <DCarbonButton
                  variant="primary"
                  size="sm"
                  showArrow={false}
                  onClick={() => setActiveQuickLink(null)}
                >
                  Done
                </DCarbonButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
