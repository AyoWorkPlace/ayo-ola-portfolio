"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { DCarbonButton } from "./DCarbonButton";
import { PRESS_RELEASES } from "./pressData";
import { MatCalendarToday, MatChevronRight } from "./MaterialIcons";

interface DCarbonPressArticleProps {
  articleId: string;
  forceMobile?: boolean;
  stickyTopPx?: number;
  onNavigateHome: () => void;
  onNavigatePress: () => void;
  onSelectArticle: (articleId: string) => void;
  onNotify: (msg: string) => void;
}

export function DCarbonPressArticle({
  articleId,
  forceMobile = false,
  stickyTopPx = 0,
  onNavigateHome,
  onNavigatePress,
  onSelectArticle,
  onNotify,
}: DCarbonPressArticleProps) {
  const m = forceMobile;

  const article = useMemo(
    () =>
      PRESS_RELEASES.find((a) => a.id === articleId) ?? PRESS_RELEASES[0],
    [articleId]
  );

  const relatedArticles = useMemo(() => {
    const others = PRESS_RELEASES.filter((a) => a.id !== article.id);
    const sameCat = others.filter((a) => a.category === article.category);
    const diffCat = others.filter((a) => a.category !== article.category);
    return [...sameCat, ...diffCat].slice(0, 3);
  }, [article]);

  const tocItems = useMemo(() => {
    const base = article.sections.map((s) => ({ id: s.id, label: s.label }));
    if (article.faqs && article.faqs.length > 0) {
      base.push({ id: "faq", label: "FAQ" });
    }
    return base;
  }, [article]);

  const [activeSecId, setActiveSecId] = useState<string>(
    tocItems[0]?.id ?? ""
  );

  useEffect(() => {
    setActiveSecId(tocItems[0]?.id ?? "");
  }, [tocItems]);

  // Live Scroll-Spy so the Sticky Table of Contents highlights the active reading section
  useEffect(() => {
    if (tocItems.length === 0) return;
    const elements = tocItems
      .map((t) => document.getElementById(`dc-press-sec-${t.id}`))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id.replace("dc-press-sec-", "");
          setActiveSecId(id);
        }
      },
      { rootMargin: "-110px 0px -60% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tocItems]);

  const scrollToSection = (secId: string) => {
    setActiveSecId(secId);
    const el = document.getElementById(`dc-press-sec-${secId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full bg-[#F6F9FC] text-[#1E1E1E]">
      {/* ================================================================
          01 / PRESS ARTICLE MAIN CONTENT (#F6F9FC, 1280px container)
      ================================================================ */}
      <div
        className={`mx-auto ${
          m
            ? "px-4 pt-10 pb-12 gap-8"
            : "max-w-[1440px] px-5 sm:px-10 lg:px-20 pt-12 sm:pt-14 pb-14 lg:pb-16 gap-10"
        } flex flex-col items-start`}
      >
        {/* 4-Part Breadcrumbs: Home > Resources > Press > {Article Headline} */}
        <nav
          aria-label="Press Article Breadcrumb"
          className="w-full flex flex-wrap items-center gap-2.5 sm:gap-3 text-[14px] leading-[20px] font-normal"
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
          <button
            type="button"
            onClick={onNavigatePress}
            className="text-[#056C69] hover:underline cursor-pointer"
          >
            Press
          </button>
          <MatChevronRight className="w-4 h-4 text-[#0F172A] shrink-0" />
          <span className="text-[#6B7280] font-medium truncate max-w-[260px] sm:max-w-none">
            {article.headline}
          </span>
        </nav>

        {/* Article Hero + 2-Column Body + Sticky TOC */}
        <article className="w-full flex flex-col items-start gap-10 lg:gap-14">
          {/* Article Hero: Balanced 420px photo + Bottom #056C69 Overlay with 12px #275764 Left Border */}
          <div
            className={`relative w-full ${
              m ? "h-[256px]" : "h-[310px] sm:h-[370px] lg:h-[420px]"
            } rounded-[12px] overflow-hidden bg-[#013331] shadow-sm`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.image}
              alt={article.imageAlt}
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#013331]/40 via-transparent to-transparent"
            />

            {/* Hero Bottom Title Overlay (Figma: #056C69 bg, 12px solid #275764 left border) */}
            <div
              className={`absolute inset-x-0 bottom-0 bg-[#056C69] border-l-[10px] sm:border-l-[12px] border-[#275764] ${
                m ? "px-4 py-3.5" : "px-6 sm:px-8 py-4 sm:py-5"
              } flex flex-col justify-center items-start gap-1.5`}
            >
              <h1
                className={`${
                  m
                    ? "text-[21px] leading-[27px]"
                    : "text-[24px] leading-[31px] sm:text-[30px] sm:leading-[38px] lg:text-[36px] lg:leading-[44px]"
                } font-bold tracking-[-0.015em] text-white max-w-[960px]`}
              >
                {article.headline}
              </h1>

              {/* Category • Date Row */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[14.5px] sm:text-[16px] leading-[22px] text-white">
                <span className="font-medium">{article.category}</span>
                <span className="text-[#00B4AE] font-bold" aria-hidden="true">
                  •
                </span>
                <span className="font-normal text-white/95">{article.date}</span>
              </div>
            </div>
          </div>

          {/* 2-Column Body (848fr) + Sticky Table of Contents (400fr), gap 32px */}
          <div
            className={`w-full grid ${
              m
                ? "grid-cols-1 gap-8"
                : "grid-cols-1 lg:grid-cols-[848fr_400fr] gap-8 items-start"
            }`}
          >
            {/* Left Article Body Column (constrained measure for industry-standard readability) */}
            <div className="flex flex-col items-start gap-7 min-w-0 max-w-[68ch]">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={`dc-press-sec-${section.id}`}
                  style={{ scrollMarginTop: stickyTopPx + 100 }}
                  className="w-full flex flex-col items-start gap-4"
                >
                  {/* Section Accent Header Bar (4px #056C69 + rgba(3,153,148,0.16)) */}
                  <div
                    className="inline-flex items-center gap-4 sm:gap-5 pr-5 sm:pr-6 min-h-[34px] py-1.5"
                    style={{ backgroundColor: "rgba(3, 153, 148, 0.16)" }}
                  >
                    <span className="w-1 self-stretch bg-[#056C69] rounded-r-[4px] shrink-0" />
                    <h2
                      className={`${
                        m ? "text-[15.5px]" : "text-[16.5px] sm:text-[17.5px]"
                      } leading-[23px] font-semibold text-[#056C69]`}
                    >
                      {section.label}
                    </h2>
                  </div>

                  {/* Prose / Bullets / Callout */}
                  <div
                    className={`w-full ${
                      m ? "px-1" : "px-2 sm:px-6"
                    } flex flex-col gap-3.5`}
                  >
                    {section.paragraphs?.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-[15.5px] sm:text-[16px] leading-[26px] sm:leading-[27px] font-normal text-[#4B5563]"
                      >
                        {para}
                      </p>
                    ))}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2 pl-5 list-disc marker:text-[#056C69] text-[15.5px] sm:text-[16px] leading-[25px] text-[#4B5563]">
                        {section.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}

                    {section.callout && (
                      <p className="text-[15.5px] sm:text-[16px] leading-[25px] font-medium text-[#013331] pt-1">
                        {section.callout}
                      </p>
                    )}
                  </div>

                  {/* Inline Editorial Feature Photo (Figma: rounded 16px, subtle 15% scrim) */}
                  {section.inlineImageAfter && (
                    <div
                      className={`relative w-full ${
                        m ? "h-[220px]" : "h-[300px] sm:h-[420px]"
                      } rounded-[16px] overflow-hidden bg-[#013331] mt-2 shadow-sm`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={section.inlineImageAfter.src}
                        alt={section.inlineImageAfter.alt}
                        className="w-full h-full object-cover object-center"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-black/15"
                      />
                    </div>
                  )}
                </section>
              ))}

              {/* FAQ Section (Exact Figma 8-Question Structured Block) */}
              {article.faqs && article.faqs.length > 0 && (
                <section
                  id="dc-press-sec-faq"
                  style={{ scrollMarginTop: stickyTopPx + 100 }}
                  className="w-full flex flex-col items-start gap-5 pt-1"
                >
                  <div
                    className="inline-flex items-center gap-4 sm:gap-5 pr-5 sm:pr-6 min-h-[34px] py-1.5"
                    style={{ backgroundColor: "rgba(3, 153, 148, 0.16)" }}
                  >
                    <span className="w-1 self-stretch bg-[#056C69] rounded-r-[4px] shrink-0" />
                    <h2 className="text-[16.5px] sm:text-[17.5px] leading-[23px] font-semibold text-[#056C69]">
                      FAQ
                    </h2>
                  </div>

                  <div
                    className={`w-full ${
                      m ? "px-1" : "px-2 sm:px-6"
                    } flex flex-col gap-5`}
                  >
                    {article.faqs.map((faq) => (
                      <div key={faq.q} className="flex flex-col gap-1.5">
                        <h3 className="text-[16px] leading-[24px] font-semibold text-[#012444]">
                          {faq.q}
                        </h3>
                        <p className="text-[15.5px] sm:text-[16px] leading-[25px] font-normal text-[#4B5563]">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Sticky Table of Contents Panel (400px, rgba(0,180,174,0.08), rounded 16px, p-6) */}
            <aside
              style={
                !m
                  ? {
                      top: stickyTopPx + 96,
                      backgroundColor: "rgba(0, 180, 174, 0.08)",
                    }
                  : { backgroundColor: "rgba(0, 180, 174, 0.08)" }
              }
              className={`w-full rounded-[16px] p-6 flex flex-col items-start gap-[18px] ${
                !m ? "lg:sticky" : ""
              }`}
            >
              <h2 className="text-[16px] leading-[24px] font-bold uppercase tracking-[0.04em] text-[#012444]">
                Table of Contents
              </h2>

              <nav
                aria-label="Press article table of contents"
                className="w-full flex flex-col items-start gap-3.5"
              >
                {tocItems.map((item) => {
                  const isActive = activeSecId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`text-left text-[15px] leading-[23px] transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#056C69] font-semibold underline underline-offset-4"
                          : "text-[#056C69]/85 hover:text-[#013331] hover:underline underline-offset-4 font-normal"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <div className="w-full pt-4 mt-1 border-t border-[#056C69]/15">
                <DCarbonButton
                  variant="tertiary"
                  size="sm"
                  showArrow={false}
                  leadingIcon={<ArrowLeft className="w-4 h-4" />}
                  onClick={onNavigatePress}
                >
                  Back to Media Center
                </DCarbonButton>
              </div>
            </aside>
          </div>
        </article>

        {/* ================================================================
            02 / RELATED ARTICLES (3-Column Grid, gap 24px)
        ================================================================ */}
        <section className="w-full flex flex-col items-start gap-8 pt-6">
          <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px] font-bold tracking-[-0.02em] text-[#056C69]">
            Related Articles
          </h2>

          <div
            className={`w-full grid ${
              m ? "grid-cols-1 gap-6" : "grid-cols-1 md:grid-cols-3 gap-6"
            } items-stretch`}
          >
            {relatedArticles.map((rel) => (
              <div
                key={rel.id}
                className="group flex flex-col bg-white rounded-[14px] overflow-hidden border border-[#E5EBF0] hover:border-[#056C69] transition-all duration-200 shadow-xs hover:shadow-md"
              >
                {/* Top Photo (Balanced 188px height) */}
                <button
                  type="button"
                  onClick={() => onSelectArticle(rel.id)}
                  className="w-full h-[184px] sm:h-[188px] overflow-hidden bg-[#4C78A8] cursor-pointer shrink-0 block"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={rel.image}
                    alt={rel.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </button>

                {/* Metadata + Copy */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mt-4 pr-4">
                      <div
                        className="inline-flex items-center gap-3 pr-4 h-8"
                        style={{ backgroundColor: "rgba(3, 153, 148, 0.16)" }}
                      >
                        <span className="w-1 h-8 bg-[#056C69] rounded-r-[4px] block shrink-0" />
                        <span className="text-[13px] leading-[18px] font-semibold text-[#056C69]">
                          {rel.category}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[13.5px] text-[#4B5563]">
                        <MatCalendarToday className="w-3.5 h-3.5 text-[#056C69] shrink-0" />
                        <span>{rel.date}</span>
                      </span>
                    </div>

                    <div className="p-5 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(rel.id)}
                        className="text-left cursor-pointer"
                      >
                        <h3 className="text-[18.5px] sm:text-[19.5px] leading-[26px] font-semibold text-[#012444] group-hover:text-[#056C69] transition-colors">
                          {rel.headline}
                        </h3>
                      </button>
                      <p className="text-[14.5px] sm:text-[15px] leading-[23px] text-[#4B5563] line-clamp-3">
                        {rel.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <DCarbonButton
                      variant="tertiary"
                      size="sm"
                      onClick={() => onSelectArticle(rel.id)}
                    >
                      Read more
                    </DCarbonButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ================================================================
          03 / SUPPORT & PRESS DESK BAND (#056C69, Exact 3-Column Figma Spec)
      ================================================================ */}
      <section className="bg-[#056C69] text-[#E5E7EB]">
        <div
          className={`mx-auto ${
            m
              ? "px-4 py-14"
              : "max-w-[1440px] px-5 sm:px-10 lg:px-20 py-14 lg:py-20"
          }`}
        >
          <div
            className={`grid ${
              m ? "grid-cols-1 gap-8" : "grid-cols-1 md:grid-cols-3 gap-10"
            } items-start`}
          >
            {/* Column 1: Live Chat */}
            <div className="flex flex-col items-start gap-2">
              <h3 className="text-[18px] leading-[22px] font-bold text-[#E5E7EB]">
                Live Chat
              </h3>
              <p className="text-[16px] leading-[24px] font-normal text-[#E5E7EB]">
                Speak with a DCarbon Solutions Compliance Expert (Available for
                Commercial and Partner users).
              </p>
              <DCarbonButton
                variant="tertiary"
                tone="on-dark"
                size="sm"
                underline
                showArrow={false}
                onClick={() => onNotify("Live Chat opens in production")}
              >
                Chat Now.
              </DCarbonButton>
            </div>

            {/* Column 2: Submit a Ticket */}
            <div className="flex flex-col items-start gap-4">
              <h3 className="text-[18px] leading-[22px] font-bold text-[#E5E7EB]">
                Submit a Ticket
              </h3>
              <p className="text-[16px] leading-[24px] font-normal text-[#E5E7EB]">
                For complex regulatory issues or missing documentation disputes.
              </p>
            </div>

            {/* Column 3: General Press & Compliance Emails */}
            <div className="flex flex-col items-start gap-4">
              <div className="flex flex-col items-start gap-1">
                <h3 className="text-[18px] leading-[28px] font-bold text-[#E5E7EB]">
                  General Press Inquiries:
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    onNotify("press@dcarbon.solutions copied (preview mode)")
                  }
                  className="text-[16px] leading-[24px] font-normal text-[#E5E7EB] hover:text-[#FFDF22] transition-colors cursor-pointer"
                >
                  press@dcarbon.solutions
                </button>
              </div>
              <div className="flex flex-col items-start gap-1">
                <h3 className="text-[18px] leading-[28px] font-bold text-[#E5E7EB]">
                  Compliance &amp; Regulatory Questions:
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    onNotify(
                      "compliance@dcarbon.solutions copied (preview mode)"
                    )
                  }
                  className="text-[16px] leading-[24px] font-normal text-[#E5E7EB] hover:text-[#FFDF22] transition-colors cursor-pointer"
                >
                  compliance@dcarbon.solutions
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
