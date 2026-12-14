"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Clock, Share2 } from "lucide-react";
import { DCarbonButton } from "./DCarbonButton";
import { MatChevronRight } from "./MaterialIcons";
import { GUIDE_ARTICLES, type ArticleSection } from "./helpCenterData";

interface DCarbonHelpArticleProps {
  articleId: string;
  forceMobile?: boolean;
  stickyTopPx?: number;
  onNavigateHome: () => void;
  onNavigateHelpCenter: () => void;
  onSelectArticle: (articleId: string) => void;
  onNotify: (msg: string) => void;
}

function EmbeddedYouTubePlayer({
  video,
}: {
  video: NonNullable<ArticleSection["videoAfter"]>;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="w-full rounded-[12px] overflow-hidden bg-[#0F172A] shadow-md aspect-video relative">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full border-0 block"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${video.title}`}
          className="group relative w-full h-full block text-left cursor-pointer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />

          {/* Top & bottom YouTube-style contrast scrims */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-black/60"
          />

          {/* Top Bar: Channel Avatar + Title + Watch Later / Share */}
          <div className="absolute top-0 inset-x-0 p-4 sm:p-5 flex items-start justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-full bg-[#056C69] border border-white/25 text-white font-bold text-sm flex items-center justify-center shrink-0 shadow">
                D
              </span>
              <div className="min-w-0">
                <div className="text-[14px] sm:text-[15.5px] leading-snug font-medium text-white truncate drop-shadow-sm">
                  {video.title}
                </div>
                <div className="text-[12px] text-white/80 truncate">
                  {video.channel} · {video.subscribers}
                </div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-4 text-white/90 text-[12px] font-medium shrink-0">
              <span className="inline-flex flex-col items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>Watch later</span>
              </span>
              <span className="inline-flex flex-col items-center gap-1">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </span>
            </div>
          </div>

          {/* Center Red YouTube Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="w-[68px] h-[48px] rounded-[12px] bg-[#FF0000]/92 group-hover:bg-[#FF0000] group-hover:scale-105 transition-all duration-200 flex items-center justify-center shadow-xl">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="white"
                aria-hidden="true"
              >
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            </span>
          </div>

          {/* Bottom-Left "Watch on YouTube" Pill */}
          <div className="absolute left-4 bottom-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-[4px] bg-black/75 text-white text-[13px] font-medium backdrop-blur-xs">
            <span>Watch on</span>
            <span className="font-bold tracking-tight inline-flex items-center gap-1">
              <span className="inline-flex items-center justify-center w-4 h-3 rounded-[2px] bg-[#FF0000]">
                <svg
                  width="6"
                  height="6"
                  viewBox="0 0 24 24"
                  fill="white"
                  aria-hidden="true"
                >
                  <path d="M8 5.14v14l11-7-11-7z" />
                </svg>
              </span>
              YouTube
            </span>
          </div>
        </button>
      )}
    </div>
  );
}

export function DCarbonHelpArticle({
  articleId,
  forceMobile = false,
  stickyTopPx = 0,
  onNavigateHome,
  onNavigateHelpCenter,
  onSelectArticle,
  onNotify,
}: DCarbonHelpArticleProps) {
  const m = forceMobile;

  const article = useMemo(
    () =>
      GUIDE_ARTICLES.find((a) => a.id === articleId) ?? GUIDE_ARTICLES[1],
    [articleId]
  );

  const relatedGuides = useMemo(() => {
    const others = GUIDE_ARTICLES.filter((a) => a.id !== article.id);
    // Prioritize same-category first, then top featured guides up to 3
    const sameCat = others.filter((a) => a.category === article.category);
    const diffCat = others.filter((a) => a.category !== article.category);
    return [...sameCat, ...diffCat].slice(0, 3);
  }, [article]);

  const [activeSecId, setActiveSecId] = useState<string>(
    article.sections[0]?.id ?? ""
  );

  useEffect(() => {
    setActiveSecId(article.sections[0]?.id ?? "");
  }, [article]);

  // Live Scroll-Spy so Sticky Table of Contents highlights the active reading section
  useEffect(() => {
    if (article.sections.length === 0) return;
    const elements = article.sections
      .map((s) => document.getElementById(`dc-article-sec-${s.id}`))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id.replace("dc-article-sec-", "");
          setActiveSecId(id);
        }
      },
      { rootMargin: "-110px 0px -60% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [article]);

  const scrollToSection = (secId: string) => {
    setActiveSecId(secId);
    const el = document.getElementById(`dc-article-sec-${secId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full bg-[#F6F9FC] text-[#1E1E1E]">
      {/* ================================================================
          01 / ARTICLE MAIN CONTENT (#F6F9FC, 1280px container, gap 56px)
      ================================================================ */}
      <div
        className={`mx-auto ${
          m
            ? "px-4 pt-10 pb-10 gap-8"
            : "max-w-[1440px] px-5 sm:px-10 lg:px-20 pt-12 sm:pt-14 pb-12 lg:pb-14 gap-10 lg:gap-14"
        } flex flex-col items-start`}
      >
        {/* 4-Part Breadcrumbs: Home > Resources > Help > {Article Title} */}
        <nav
          aria-label="Article Breadcrumb"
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
            onClick={onNavigateHelpCenter}
            className="text-[#056C69] hover:underline cursor-pointer"
          >
            Help
          </button>
          <MatChevronRight className="w-4 h-4 text-[#0F172A] shrink-0" />
          <span className="text-[#6B7280] font-medium truncate max-w-[260px] sm:max-w-none">
            {article.title}
          </span>
        </nav>

        {/* Article Hero Banner + 2-Column Content Split */}
        <article className="w-full flex flex-col items-start gap-8 sm:gap-10">
          {/* Article Hero: Balanced 420px photo + Bottom #056C69 Title Overlay with 12px #0D5C69 Left Border */}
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

            {/* Hero Title Overlay (Figma: #056C69 bg, 12px solid #0D5C69 left border) */}
            <div
              className={`absolute inset-x-0 bottom-0 bg-[#056C69] border-l-[10px] sm:border-l-[12px] border-[#0D5C69] ${
                m ? "px-4 py-3.5" : "px-6 sm:px-8 py-4 sm:py-5"
              } flex flex-col justify-center items-start gap-1.5`}
            >
              <h1
                className={`${
                  m
                    ? "text-[21px] leading-[27px]"
                    : "text-[24px] leading-[31px] sm:text-[30px] sm:leading-[38px] lg:text-[36px] lg:leading-[44px]"
                } font-bold tracking-[-0.015em] text-white max-w-[920px]`}
              >
                {article.title}
              </h1>
              <span className="text-[14px] sm:text-[15.5px] leading-[22px] font-medium text-[#E5E7EB]">
                {article.category}
              </span>
            </div>
          </div>

          {/* 2-Column Article Body (840fr) + Sticky Table of Contents (400fr), gap 40px */}
          <div
            className={`w-full grid ${
              m
                ? "grid-cols-1 gap-8"
                : "grid-cols-1 lg:grid-cols-[840fr_400fr] gap-10 items-start"
            }`}
          >
            {/* Left Article Body Column (constrained measure for clean reading comfort) */}
            <div className="flex flex-col items-start gap-8 min-w-0 max-w-[68ch]">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={`dc-article-sec-${section.id}`}
                  style={{ scrollMarginTop: stickyTopPx + 100 }}
                  className="w-full flex flex-col items-start gap-5"
                >
                  {/* Section Accent Header Bar (4px #056C69 left bar + rgba(3,153,148,0.16) fill) */}
                  <div
                    className="inline-flex items-center gap-4 sm:gap-5 pr-5 sm:pr-6 min-h-[36px] py-1.5"
                    style={{ backgroundColor: "rgba(3, 153, 148, 0.16)" }}
                  >
                    <span className="w-1 self-stretch bg-[#056C69] rounded-r-[4px] shrink-0" />
                    <h2
                      className={`${
                        m ? "text-[16px]" : "text-[17px] sm:text-[18px]"
                      } leading-[24px] font-semibold text-[#056C69]`}
                    >
                      {section.label}
                    </h2>
                  </div>

                  {/* Section Prose + Bullets (px 16-24px, readable 16px/27px industry standard) */}
                  <div
                    className={`w-full ${
                      m ? "px-1" : "px-2 sm:px-6"
                    } flex flex-col gap-4`}
                  >
                    {section.paragraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-[15.5px] sm:text-[16px] leading-[26px] sm:leading-[28px] font-normal text-[#4B5563]"
                      >
                        {para}
                      </p>
                    ))}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2.5 pt-1 pl-5 list-disc marker:text-[#056C69]">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-[15.5px] sm:text-[16px] leading-[26px] text-[#4B5563]"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Interactive Real Embedded YouTube Player (when present on section) */}
                  {section.videoAfter && (
                    <div className="w-full pt-2">
                      <EmbeddedYouTubePlayer
                        key={`${article.id}-${section.id}`}
                        video={section.videoAfter}
                      />
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Right Sticky Table of Contents Panel (400px, rgba(0,180,174,0.08), rounded 16px, p-8) */}
            <aside
              style={
                !m
                  ? {
                      top: stickyTopPx + 96,
                      backgroundColor: "rgba(0, 180, 174, 0.08)",
                    }
                  : { backgroundColor: "rgba(0, 180, 174, 0.08)" }
              }
              className={`w-full rounded-[16px] p-6 sm:p-8 flex flex-col items-start gap-[18px] ${
                !m ? "lg:sticky" : ""
              }`}
            >
              <h2 className="text-[17px] leading-[24px] font-bold text-[#012444]">
                Table of Contents
              </h2>

              <nav
                aria-label="Article table of contents"
                className="w-full flex flex-col items-start gap-3"
              >
                {article.sections.map((sec) => {
                  const isActive = activeSecId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className={`text-left text-[15px] leading-[24px] transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#056C69] font-semibold underline underline-offset-4"
                          : "text-[#056C69]/85 hover:text-[#013331] hover:underline underline-offset-4 font-normal"
                      }`}
                    >
                      {sec.label}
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
                  onClick={onNavigateHelpCenter}
                >
                  Back to Help Center
                </DCarbonButton>
              </div>
            </aside>
          </div>
        </article>

        {/* ================================================================
            02 / RELATED GUIDES (3-Column Grid, gap 24px)
        ================================================================ */}
        <section className="w-full flex flex-col items-start gap-7 sm:gap-9 pt-4 pb-6">
          <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] leading-[35px] sm:leading-[42px] lg:leading-[44px] font-bold tracking-[-0.02em] text-[#056C69]">
            Related Guides
          </h2>

          <div
            className={`w-full grid ${
              m ? "grid-cols-1 gap-6" : "grid-cols-1 md:grid-cols-3 gap-6"
            } items-stretch`}
          >
            {relatedGuides.map((rel) => (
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

                {/* Category Tag + Body */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div
                      className="inline-flex items-center gap-4 pr-5 h-8 mt-4"
                      style={{ backgroundColor: "rgba(3, 153, 148, 0.16)" }}
                    >
                      <span className="w-1 h-8 bg-[#056C69] rounded-r-[4px] block shrink-0" />
                      <span className="text-[13px] leading-[18px] font-semibold text-[#056C69]">
                        {rel.category}
                      </span>
                    </div>

                    <div className="p-5 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(rel.id)}
                        className="text-left cursor-pointer"
                      >
                        <h3 className="text-[18.5px] sm:text-[19.5px] leading-[26px] font-semibold text-[#012444] group-hover:text-[#056C69] transition-colors">
                          {rel.title}
                        </h3>
                      </button>
                      <p className="text-[14.5px] sm:text-[15px] leading-[23px] text-[#4B5563] line-clamp-3">
                        {rel.summary}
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
          03 / CONTACT SUPPORT BAND (#056C69, 3-Column, Shared Help Center Pattern)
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
    </div>
  );
}
