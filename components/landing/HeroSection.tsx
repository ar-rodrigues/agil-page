import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { AgoraMock, AuditMock, FaroMock } from "@/components/lines/Mockups";
import { LINES, THEME_COLORS, getLine, type LineKey } from "@/components/lines/lines";
import HeroExplorer, { type HeroItem } from "./HeroExplorer";
import styles from "./landing.module.css";

/** Hero windows, back to front, and the home-page section each one leads to. */
const STACK: { key: LineKey; target: string }[] = [
  { key: "political", target: "faro" },
  { key: "digital", target: "agora" },
  { key: "audit", target: "observatorio" },
];

export default async function HeroSection() {
  const t = await getTranslations("landing");
  const locale = await getLocale();
  const loc = locale === "en" ? "en" : "es";
  const verbs = t.raw("hero.verbs") as string[];

  const mocks = {
    political: <FaroMock locale={loc} />,
    digital: <AgoraMock locale={loc} />,
    audit: <AuditMock locale={loc} />,
  } satisfies Record<LineKey, React.ReactNode>;

  const items: HeroItem[] = STACK.map(({ key, target }) => {
    const name = t(`lines.${key}.platform.name`);
    return {
      key,
      target,
      accent: THEME_COLORS[getLine(key).platform.theme].accent,
      line: t(`lines.${key}.card.title`),
      name,
      tagline: t(`lines.${key}.platform.tagline`),
      description: t(`lines.${key}.card.description`),
      bullets: t.raw(`lines.${key}.card.bullets`) as string[],
      goTo: t("hero.explore.goTo", { name }),
      show: t("hero.explore.show", { name }),
      mock: mocks[key],
    };
  });

  const ctas = (
    <>
      <a href="#lineas" className={styles.btnPrimary}>
        {t("hero.ctaPrimary")}
      </a>
      <a href="#contact" className={styles.btnSecondary}>
        {t("hero.ctaSecondary")}
      </a>
    </>
  );

  const intro = (
    <>
      <div className={`${styles.eyebrow} ${styles.fadeUp}`} style={{ animationDelay: "0.1s" }}>
        {t("hero.eyebrow")}
      </div>

      <h1 className={styles.heroTitle}>
        {verbs.map((verb, i) => (
          <span
            key={verb}
            className={styles.heroVerb}
            style={
              {
                "--verb": THEME_COLORS[LINES[i].platform.theme].accent,
                animationDelay: `${0.25 + i * 0.18}s`,
              } as CSSProperties
            }
          >
            <span className={styles.heroVerbText}>{verb}</span>
          </span>
        ))}
      </h1>

      <p className={`${styles.heroSubtitle} ${styles.fadeUp}`} style={{ animationDelay: "0.4s" }}>
        <span className={styles.desktopOnly}>{t("hero.subtitle")}</span>
        <span className={styles.mobileOnly}>{t("hero.subtitleShort")}</span>
      </p>

      <div
        className={`${styles.heroCtas} ${styles.desktopOnly} ${styles.fadeUp}`}
        style={{ animationDelay: "0.55s" }}
      >
        {ctas}
      </div>

      <nav
        className={`${styles.heroChips} ${styles.fadeUp}`}
        style={{ animationDelay: "0.7s" }}
        aria-label={t("lines.common.linesNav")}
      >
        {LINES.map((line) => (
          <Link
            key={line.key}
            href={`/${locale}/${line.path}`}
            className={styles.heroChip}
            style={{ "--chip": THEME_COLORS[line.platform.theme].accent } as CSSProperties}
          >
            <span className={styles.heroChipDot} aria-hidden="true" />
            <span>
              <span className={styles.heroChipTitle}>{t(`lines.${line.key}.card.title`)}</span>
              <span className={styles.heroChipPlatform}>{t(`lines.${line.key}.card.platform`)}</span>
            </span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </>
  );

  return (
    <section className={styles.hero} aria-label="Hero" id="top">
      <div className={styles.heroGrid} />
      <div className={styles.heroGlow} />
      <HeroExplorer
        intro={intro}
        mobileCtas={ctas}
        items={items}
        hint={t("hero.explore.hint")}
        tapHint={t("hero.explore.tap")}
        label={t("hero.visualLabel")}
      />
    </section>
  );
}
