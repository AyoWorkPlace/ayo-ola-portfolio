export type WkThemeMode = "light" | "dark";

export interface WkThemeTokens {
  ground: string;
  surface: string;
  surfaceSubtle: string;
  wash: string;
  washBorder: string;
  border: string;
  borderStrong: string;
  ink1: string;
  ink2: string;
  ink3: string;
  primary: string;
  primaryHover: string;
  primaryText: string;
  // Semantic status badges
  okBg: string;
  okInk: string;
  okBorder: string;
  okStripe: string;
  infoBg: string;
  infoInk: string;
  infoStripe: string;
  warnBg: string;
  warnInk: string;
  warnBannerBg: string;
  warnBannerBorder: string;
  warnStripe: string;
  dangerBg: string;
  dangerInk: string;
  dangerBorder: string;
  dangerStripe: string;
  neutralBg: string;
  neutralInk: string;
}

export const WK_THEMES: Record<WkThemeMode, WkThemeTokens> = {
  light: {
    ground: "#F9FAFB",
    surface: "#FFFFFF",
    surfaceSubtle: "#F9FAFB",
    wash: "#F5F2FA",
    washBorder: "#D6C4EF",
    border: "#E5E7EB",
    borderStrong: "#D1D5DB",
    ink1: "#111827",
    ink2: "#4B5563",
    ink3: "#6B7280",
    primary: "#5C2D91",
    primaryHover: "#4B2478",
    primaryText: "#FFFFFF",
    okBg: "#DCFCE7",
    okInk: "#166534",
    okBorder: "#BBF7D0",
    okStripe: "#1F7A4D",
    infoBg: "#E0E7FF",
    infoInk: "#3730A3",
    infoStripe: "#3730A3",
    warnBg: "#FEF3C7",
    warnInk: "#92400E",
    warnBannerBg: "#FEF3C7",
    warnBannerBorder: "#F5D08A",
    warnStripe: "#9A4D09",
    dangerBg: "#FFDAD6",
    dangerInk: "#93000A",
    dangerBorder: "#F5B8B3",
    dangerStripe: "#BA1A1A",
    neutralBg: "#F3F4F6",
    neutralInk: "#4B5563",
  },
  dark: {
    ground: "#131017",
    surface: "#1B1721",
    surfaceSubtle: "#221C2A",
    wash: "#251C33",
    washBorder: "#4B3569",
    border: "#2E2837",
    borderStrong: "#3D3547",
    ink1: "#F3EFF7",
    ink2: "#B5ACC2",
    ink3: "#8E8499",
    primary: "#9E74D6",
    primaryHover: "#BC9EE4",
    primaryText: "#131017",
    okBg: "#12331F",
    okInk: "#7BDCA4",
    okBorder: "#1D4D30",
    okStripe: "#38B06F",
    infoBg: "#1E2247",
    infoInk: "#A5B4FC",
    infoStripe: "#818CF8",
    warnBg: "#3A2A08",
    warnInk: "#FCD34D",
    warnBannerBg: "#32230A",
    warnBannerBorder: "#664912",
    warnStripe: "#D97706",
    dangerBg: "#4A1210",
    dangerInk: "#FFB4AB",
    dangerBorder: "#7A2320",
    dangerStripe: "#EF4444",
    neutralBg: "#26212E",
    neutralInk: "#B5ACC2",
  },
};

export type WkStatusTone = "ok" | "info" | "warn" | "danger" | "neutral" | "purple";

export function getStatusPillStyle(
  tone: WkStatusTone,
  t: WkThemeTokens
): { backgroundColor: string; color: string } {
  switch (tone) {
    case "ok":
      return { backgroundColor: t.okBg, color: t.okInk };
    case "info":
      return { backgroundColor: t.infoBg, color: t.infoInk };
    case "warn":
      return { backgroundColor: t.warnBg, color: t.warnInk };
    case "danger":
      return { backgroundColor: t.dangerBg, color: t.dangerInk };
    case "purple":
      return { backgroundColor: t.wash, color: t.primary };
    case "neutral":
    default:
      return { backgroundColor: t.neutralBg, color: t.neutralInk };
  }
}
