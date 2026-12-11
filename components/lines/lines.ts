import type { LucideIcon } from "lucide-react";
import { MapPinned, ShieldCheck, Workflow } from "lucide-react";

/** AGIL's three lines of business. Copy lives in messages under `landing.lines.<key>`. */
export type LineKey = "audit" | "digital" | "political";

export type PlatformTheme = "gold" | "lime" | "teal";

export const THEME_COLORS: Record<PlatformTheme, { accent: string; soft: string }> = {
  gold: { accent: "#c9a84c", soft: "rgba(201, 168, 76, 0.14)" },
  lime: { accent: "#a3e635", soft: "rgba(163, 230, 53, 0.12)" },
  teal: { accent: "#2dd4bf", soft: "rgba(45, 212, 191, 0.12)" },
};

export interface PlatformConfig {
  theme: PlatformTheme;
  /** Logo in /public/brand, or null to show the name as text */
  logo: { src: string; width: number; height: number } | null;
  /** External URL, or internal path (prefixed with the locale) */
  href: string;
  external: boolean;
  /** Secondary link: an anchor on the line page or an internal path */
  secondaryHref: string;
}

export interface LineConfig {
  key: LineKey;
  /** Route segment under /[locale]/ */
  path: string;
  Icon: LucideIcon;
  platform: PlatformConfig;
}

export const LINES: readonly LineConfig[] = [
  {
    key: "audit",
    path: "auditoria",
    Icon: ShieldCheck,
    platform: { theme: "gold", logo: null, href: "/observatorio", external: false, secondaryHref: "/analisis" },
  },
  {
    key: "digital",
    path: "digitalizacion",
    Icon: Workflow,
    platform: {
      theme: "lime",
      logo: { src: "/brand/agora.png", width: 640, height: 256 },
      href: "https://agora.agilsolutions.lat",
      external: true,
      secondaryHref: "#soluciones",
    },
  },
  {
    key: "political",
    path: "inteligencia-politica",
    Icon: MapPinned,
    platform: {
      theme: "teal",
      logo: { src: "/brand/faro.png", width: 640, height: 137 },
      href: "https://faro.agilsolutions.lat",
      external: true,
      secondaryHref: "#planes",
    },
  },
];

export function getLine(key: LineKey): LineConfig {
  const line = LINES.find((l) => l.key === key);
  if (!line) throw new Error(`Unknown line: ${key}`);
  return line;
}

export interface LineProduct {
  name: string;
  description: string;
  features?: string[];
  /** "$20", or "free" for a free tier */
  price?: string;
  unit?: string;
  /** Internal path (prefixed with the locale) */
  href?: string;
  cta?: string;
}

export interface LinePlan {
  name: string;
  description: string;
  price: string;
  recommended?: boolean;
}
