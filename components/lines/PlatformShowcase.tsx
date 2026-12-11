import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import SolutionTabs from "./SolutionTabs";
import { agoraTabs, faroTabs, type AgoraDemo, type FaroDemo } from "./SolutionPanes";
import { AgoraMock, AuditMock, FaroMock } from "./Mockups";
import { getLine, THEME_COLORS, type LineKey } from "./lines";
import styles from "./platform.module.css";

type Stat = { value: string; label: string };
type Product = { name: string; features: string[]; price: string; unit?: string };

const MOCKS = { audit: AuditMock, digital: AgoraMock, political: FaroMock } as const;

/**
 * Branded block that presents one of AGIL's platforms: logo, tagline, key figures,
 * a product preview and links. Used on the home page and on each line page.
 */
export default async function PlatformShowcase({
  locale,
  lineKey,
  reverse = false,
  showLineLink = false,
  headingLevel = 2,
  id,
}: {
  locale: string;
  lineKey: LineKey;
  reverse?: boolean;
  /** On the home page, link to the line page instead of an on-page anchor. */
  showLineLink?: boolean;
  headingLevel?: 2 | 3;
  /** Anchor id, so other parts of the page can link here. */
  id?: string;
}) {
  const line = getLine(lineKey);
  const { platform } = line;
  const t = await getTranslations({ locale, namespace: `landing.lines.${lineKey}` });
  const c = await getTranslations({ locale, namespace: "landing.lines.common" });
  const stats = t.raw("platform.stats") as Stat[];
  const colors = THEME_COLORS[platform.theme];
  const Mock = MOCKS[lineKey];
  const loc = locale === "en" ? "en" : "es";
  const Heading = headingLevel === 2 ? "h2" : "h3";

  // ÁGORA and FARO: their solutions rotate in place of the figures and the static preview.
  const products = t.has("platform.products") ? (t.raw("platform.products") as Product[]) : [];
  const tabs =
    lineKey === "digital"
      ? agoraTabs(t.raw("platform.demo") as AgoraDemo, products)
      : lineKey === "political"
        ? faroTabs(t.raw("platform.demo") as FaroDemo, products)
        : null;
  const labels = tabs ? (t.raw("platform.demo") as AgoraDemo) : null;

  const primaryHref = platform.external ? platform.href : `/${locale}${platform.href}`;
  const secondaryHref = showLineLink
    ? `/${locale}/${line.path}`
    : platform.secondaryHref.startsWith("#")
      ? platform.secondaryHref
      : `/${locale}${platform.secondaryHref}`;
  const secondaryLabel = showLineLink ? c("learnMore") : t("platform.ctaSecondary");

  return (
    <div
      id={id}
      className={`${styles.showcase} ${reverse ? styles.showcaseReverse : ""}`}
      style={{ "--accent": colors.accent, "--accent-soft": colors.soft } as CSSProperties}
    >
      <div className={styles.showcaseGlow} aria-hidden="true" />
      <div className={styles.showcaseText}>
        <div className={styles.showcaseEyebrow}>{t("platform.eyebrow")}</div>
        <Heading className={styles.showcaseName}>
          {platform.logo ? (
            <Image
              src={platform.logo.src}
              alt={t("platform.name")}
              width={platform.logo.width}
              height={platform.logo.height}
              className={styles.showcaseLogo}
              sizes="320px"
            />
          ) : (
            t("platform.name")
          )}
        </Heading>
        <p className={styles.showcaseTagline}>{t("platform.tagline")}</p>
        <p className={styles.showcaseDesc}>{t("platform.description")}</p>

        {tabs ? null : (
          <dl className={styles.stats}>
            {stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className={styles.showcaseCtas}>
          {platform.external ? (
            <a href={primaryHref} className={styles.btnAccent} target="_blank" rel="noopener">
              {t("platform.cta")} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <Link href={primaryHref} className={styles.btnAccent}>
              {t("platform.cta")} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
          <a href={secondaryHref} className={styles.btnGhost}>
            {secondaryLabel} <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
        {platform.external ? (
          <div className={styles.domain}>{platform.href.replace("https://", "")}</div>
        ) : null}
      </div>

      <div className={styles.showcaseVisual}>
        {tabs && labels ? (
          <SolutionTabs
            id={`solutions-${lineKey}`}
            solutions={tabs}
            labels={{ sample: labels.sample, from: labels.from, free: labels.free, features: labels.features }}
            domain={platform.href.replace("https://", "")}
            accent={colors.accent}
          />
        ) : (
          <Mock locale={loc} />
        )}
      </div>
    </div>
  );
}
