import { getLocale, getTranslations } from "next-intl/server";

import PlatformShowcase from "@/components/lines/PlatformShowcase";
import platformStyles from "@/components/lines/platform.module.css";
import SectionHeading from "./SectionHeading";
import styles from "./landing.module.css";

export default async function PlatformsSection() {
  const t = await getTranslations("landing.lines.platforms");
  const locale = await getLocale();

  return (
    <section id="plataformas" className={`${styles.section} ${styles.sectionBlack}`}>
      <div className={styles.sectionInner}>
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />
        <div className={platformStyles.showcasesStack}>
          <PlatformShowcase locale={locale} id="agora" lineKey="digital" showLineLink headingLevel={3} />
          <PlatformShowcase locale={locale} id="faro" lineKey="political" showLineLink headingLevel={3} reverse />
        </div>
      </div>
    </section>
  );
}
