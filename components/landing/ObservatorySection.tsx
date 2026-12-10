import { BarChart3 } from "lucide-react";
import { getTranslations } from "next-intl/server";

import ObservatoryModal from "@/components/observatory/ObservatoryModal";
import styles from "./landing.module.css";

export default async function ObservatorySection() {
  const t = await getTranslations("landing");

  const stats = [
    { val: t("observatory.featured.stats.stat1Val"), label: t("observatory.featured.stats.stat1Label") },
    { val: t("observatory.featured.stats.stat2Val"), label: t("observatory.featured.stats.stat2Label") },
    { val: t("observatory.featured.stats.stat3Val"), label: t("observatory.featured.stats.stat3Label") },
  ];

  return (
    <section id="observatorio" className={`${styles.section} ${styles.sectionBlack}`}>
      <div className={styles.sectionInner}>
        <div className={styles.obsHeaderRow}>
          <div className={styles.obsHeaderCopy}>
            <div className={styles.eyebrow}>{t("observatory.eyebrow")}</div>
            <h2 className={styles.h2}>{t("observatory.title")}</h2>
            <p className={styles.p}>{t("observatory.description")}</p>
          </div>
        </div>

        <article className={styles.obsFeaturedCard}>
          <div className={styles.obsFeaturedBody}>
            <span className={styles.obsTag}>
              <BarChart3 size={13} /> {t("observatory.featured.tag")}
            </span>
            <h3 className={styles.obsFeaturedTitle}>
              {t("observatory.featured.title")}
            </h3>
            <p className={styles.obsFeaturedDesc}>
              {t("observatory.featured.description")}
            </p>
            <div className={styles.obsFeaturedActions}>
              <ObservatoryModal
                buttonText={t("observatory.featured.cta")}
                className={styles.obsPrimaryBtn}
              />
            </div>
          </div>

          <div className={styles.obsStatsCol}>
            {stats.map((s) => (
              <div key={s.val} className={styles.obsStatBox}>
                <span className={styles.obsStatVal}>{s.val}</span>
                <span className={styles.obsStatLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
