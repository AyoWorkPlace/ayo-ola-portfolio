"use client";

import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MatArrowOutward } from "./MaterialIcons";

export type DCarbonButtonVariant = "primary" | "secondary" | "tertiary";
export type DCarbonButtonTone = "on-light" | "on-dark";
export type DCarbonButtonSize = "sm" | "md";

export interface DCarbonButtonProps {
  variant?: DCarbonButtonVariant;
  tone?: DCarbonButtonTone;
  size?: DCarbonButtonSize;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit" | "reset";
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  /** Shows the signature DCarbon circular arrow badge (default true for primary/secondary, false for plain text tertiary) */
  showArrow?: boolean;
  /** Optional underline for tertiary text links */
  underline?: boolean;
  /** Full width pill */
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

/**
 * Unified DCarbon Solutions button system grouped into strict Primary, Secondary,
 * and Tertiary tiers while preserving the signature pill + circular Material arrow style.
 */
export function DCarbonButton({
  variant = "primary",
  tone = "on-light",
  size = "md",
  href,
  onClick,
  type = "button",
  leadingIcon,
  trailingIcon,
  showArrow = true,
  underline = false,
  fullWidth = false,
  className = "",
  children,
  ariaLabel,
}: DCarbonButtonProps) {
  const isSm = size === "sm";

  // ------------------------------------------------------------------
  // TERTIARY — Inline text + crisp directional arrow (no pill fill)
  // ------------------------------------------------------------------
  if (variant === "tertiary") {
    const isDark = tone === "on-dark";
    const textCls = isDark
      ? "text-white hover:text-[#FFDF22]"
      : "text-[#056C69] hover:text-[#013331]";

    const sizeCls = isSm
      ? "text-[14.5px] leading-[20px]"
      : "text-[15px] leading-[22px]";

    const baseCls = [
      "group/dcbtn inline-flex items-center gap-1.5 font-semibold tracking-[-0.01em] transition-colors duration-200 cursor-pointer",
      sizeCls,
      textCls,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const content = (
      <>
        {leadingIcon && <span className="shrink-0">{leadingIcon}</span>}
        <span
          className={
            underline
              ? isDark
                ? "border-b border-[#FFDF22] pb-[1px]"
                : "underline underline-offset-4 decoration-[#056C69]/50 group-hover/dcbtn:decoration-current"
              : ""
          }
        >
          {children}
        </span>
        {trailingIcon ? (
          <span className="shrink-0">{trailingIcon}</span>
        ) : showArrow ? (
          isDark && underline ? (
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-[#FFDF22] text-[#FFDF22] group-hover/dcbtn:bg-[#FFDF22] group-hover/dcbtn:text-[#013331] transition-colors shrink-0 ml-0.5">
              <MatArrowOutward className="w-3.5 h-3.5 transition-transform duration-200 group-hover/dcbtn:translate-x-[1px] group-hover/dcbtn:-translate-y-[1px]" />
            </span>
          ) : (
            <MatArrowOutward className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/dcbtn:translate-x-[1.5px] group-hover/dcbtn:-translate-y-[1.5px]" />
          )
        ) : null}
      </>
    );

    if (href) {
      return (
        <a href={href} onClick={onClick} aria-label={ariaLabel} className={baseCls}>
          {content}
        </a>
      );
    }

    return (
      <button
        type={type}
        onClick={onClick}
        aria-label={ariaLabel}
        className={baseCls}
      >
        {content}
      </button>
    );
  }

  // ------------------------------------------------------------------
  // PRIMARY & SECONDARY — Signature Pill + Circular Arrow Badge
  // ------------------------------------------------------------------
  const sizeCls = fullWidth
    ? "h-[40px] px-3 gap-2 text-[15px] leading-[22px]"
    : isSm
      ? showArrow || trailingIcon
        ? "h-[40px] pl-4 pr-2.5 gap-2.5 text-[14.5px] leading-[20px]"
        : "h-[40px] px-5 gap-2 text-[14.5px] leading-[20px]"
      : showArrow || trailingIcon
        ? "h-[44px] pl-5 pr-3 gap-3 text-[15px] leading-[22px]"
        : "h-[44px] px-6 gap-2.5 text-[15px] leading-[22px]";

  const badgeSizeCls = fullWidth
    ? "w-6 h-6"
    : isSm
      ? "w-[22px] h-[22px]"
      : "w-6 h-6";

  let surfaceCls = "";
  let badgeCls = "";

  if (variant === "primary") {
    if (tone === "on-dark") {
      surfaceCls =
        "bg-white text-[#056C69] hover:bg-[#F2FAFA] shadow-[0_2px_10px_rgba(1,51,49,0.16)]";
      badgeCls = "bg-[#056C69] text-white";
    } else {
      surfaceCls =
        "bg-[#056C69] text-white hover:bg-[#045552] shadow-[0_2px_8px_rgba(5,108,105,0.20)]";
      badgeCls = "bg-white text-[#056C69]";
    }
  } else {
    // secondary
    if (tone === "on-dark") {
      surfaceCls =
        "border-[1.25px] border-white/80 bg-transparent text-white hover:bg-white/12 hover:border-white";
      badgeCls = "bg-white text-[#056C69]";
    } else {
      surfaceCls =
        "border-[1.25px] border-[#056C69] bg-transparent text-[#056C69] hover:bg-[#056C69] hover:text-white hover:shadow-[0_2px_8px_rgba(5,108,105,0.16)]";
      badgeCls =
        "bg-[#056C69] text-white group-hover/dcbtn:bg-white group-hover/dcbtn:text-[#056C69]";
    }
  }

  const hasTrailing = Boolean(trailingIcon || showArrow);
  const alignCls =
    fullWidth && hasTrailing ? "justify-between" : "justify-center";

  const baseCls = [
    "group/dcbtn inline-flex items-center rounded-full font-medium tracking-[-0.02em] transition-all duration-200 active:scale-[0.985] cursor-pointer whitespace-nowrap",
    alignCls,
    sizeCls,
    surfaceCls,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className="inline-flex items-center gap-2 min-w-0">
        {leadingIcon && (
          <span className="shrink-0 flex items-center">{leadingIcon}</span>
        )}
        <span className="truncate">{children}</span>
      </span>
      {trailingIcon ? (
        <span className="shrink-0 flex items-center">{trailingIcon}</span>
      ) : showArrow ? (
        <span
          className={`inline-flex items-center justify-center ${badgeSizeCls} rounded-full ${badgeCls} transition-colors duration-200 shrink-0`}
        >
          <MatArrowOutward className="w-3.5 h-3.5 transition-transform duration-200 group-hover/dcbtn:translate-x-[1px] group-hover/dcbtn:-translate-y-[1px]" />
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} aria-label={ariaLabel} className={baseCls}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={baseCls}
    >
      {content}
    </button>
  );
}

/**
 * Shared Category Filter Pills used across Help Center and Media Center
 * (uniform 40px height, crisp active/inactive contrast).
 */
export function DCarbonFilterPills<T extends string>({
  categories,
  selected,
  onSelect,
}: {
  categories: readonly T[];
  selected: T;
  onSelect: (category: T) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
      {categories.map((cat) => {
        const active = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            className={`h-10 px-5 rounded-full text-[14.5px] leading-[20px] font-medium transition-all duration-200 cursor-pointer ${
              active
                ? "bg-[#056C69] text-white border border-[#056C69] shadow-[0_2px_6px_rgba(5,108,105,0.18)]"
                : "bg-[#056C69]/10 text-[#056C69] border border-[#056C69]/25 hover:bg-[#056C69]/16 hover:border-[#056C69]"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Shared Pagination Bar used across Help Center, Careers, and Media Center
 * (uniform 40px button heights & clean states).
 */
export function DCarbonPagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}) {
  const safePage = Math.min(Math.max(1, currentPage), Math.max(1, totalPages));
  const displayCount = Math.max(totalPages, 2);

  return (
    <nav
      aria-label="Pagination"
      className="w-full pt-2 flex flex-wrap items-center gap-2"
    >
      {safePage > 1 && (
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          className="h-10 px-4 rounded-full inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#056C69] border border-[#056C69]/25 bg-white hover:bg-[#056C69] hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>
      )}

      <div className="flex items-center gap-1.5">
        {Array.from({ length: displayCount }, (_, i) => i + 1).map((pageNum) => {
          const isActive = safePage === pageNum;
          const isDisabled = pageNum > totalPages;
          return (
            <button
              key={pageNum}
              type="button"
              disabled={isDisabled}
              onClick={() => !isDisabled && onPageChange(pageNum)}
              className={`h-10 w-10 flex items-center justify-center text-[14.5px] font-semibold transition-colors ${
                isActive
                  ? "rounded-full bg-[#056C69] text-white shadow-xs"
                  : isDisabled
                    ? "rounded-full text-[#9CA3AF] cursor-default"
                    : "rounded-full text-[#4B5563] hover:bg-[#056C69]/12 hover:text-[#056C69] cursor-pointer"
              }`}
            >
              {pageNum}
            </button>
          );
        })}
      </div>

      {totalPages > 1 && (
        <button
          type="button"
          onClick={() => onPageChange(safePage < totalPages ? safePage + 1 : 1)}
          className="h-10 px-5 rounded-full inline-flex items-center justify-center gap-2 text-[14.5px] font-semibold text-[#056C69] bg-[#056C69]/12 border border-[#056C69]/25 hover:bg-[#056C69] hover:text-white transition-colors cursor-pointer"
        >
          <span>{safePage < totalPages ? "Next" : "First"}</span>
          <ArrowRight className="w-4 h-4 stroke-[2]" />
        </button>
      )}
    </nav>
  );
}
