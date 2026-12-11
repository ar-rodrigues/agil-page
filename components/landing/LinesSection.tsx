import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { LINES } from "@/components/lines/lines";
import SectionHeading from "./SectionHeading";
import styles from "./landing.module.css";

export default async function LinesSection() {
  const t = await getTranslations("landing.lines");
  const locale = await getLocale();

  return (
    <section id="lineas" className={`${styles.section} ${styles.sectionDark}`}>
      <div className={styles.sectionInner}>
        <SectionHeading
          eyebrow={t("overview.eyebrow")}
          title={t("overview.title")}
          description={t("overview.description")}
        />

        <div className={styles.linesGrid}>
          {LINES.map(({ key, path, Icon }, i) => {
            const bullets = t.raw(`${key}.card.bullets`) as string[];
            return (
              <article key={key} className={styles.lineCard}>
                <div className={styles.lineCardTop}>
                  <span className={styles.lineIcon} aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className={styles.lineNumber}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className={styles.lineAudience}>{t(`${key}.card.audience`)}</div>
                <h3 className={styles.lineTitle}>
                  <Link href={`/${locale}/${path}`} className={styles.lineCardStretched}>
                    {t(`${key}.card.title`)}
                  </Link>
                </h3>
                <p className={styles.lineDesc}>{t(`${key}.card.description`)}</p>
                <ul className={styles.lineBullets}>
                  {bullets.map((b) => (
                    <li key={b}>
                      <Check size={14} aria-hidden="true" /> {b}
                    </li>
                  ))}
                </ul>
                <div className={styles.lineFooter}>
                  <span className={styles.linePlatform}>
                    <span className={styles.linePlatformLabel}>{t("common.platform")}</span>
                    {t(`${key}.card.platform`)}
                  </span>
                  <span className={styles.lineMore} aria-hidden="true">
                    {t("common.learnMore")} <ArrowRight size={14} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
