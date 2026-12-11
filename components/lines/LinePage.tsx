import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { getTranslations } from "next-intl/server";

import NavBar from "@/components/landing/NavBar";
import Footer from "@/components/landing/Footer";
import ContactSection from "@/components/landing/ContactSection";
import SectionHeading from "@/components/landing/SectionHeading";
import TechnologySection from "@/components/landing/TechnologySection";
import ScrollReveal from "@/components/landing/ScrollReveal";
import styles from "@/components/landing/landing.module.css";

import PlatformShowcase from "./PlatformShowcase";
import { getLine, THEME_COLORS, type LineKey, type LinePlan, type LineProduct } from "./lines";

type Item = { title: string; description: string };
type Highlight = { label: string; text: string };

export async function lineMetadata(locale: string, key: LineKey): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `landing.lines.${key}` });
  return {
    title: `${t("card.title")} | AGIL`,
    description: t("hero.lead"),
    alternates: { canonical: `/${locale}/${getLine(key).path}` },
  };
}

export default async function LinePage({ locale, lineKey }: { locale: string; lineKey: LineKey }) {
  const line = getLine(lineKey);
  const t = await getTranslations({ locale, namespace: `landing.lines.${lineKey}` });
  const c = await getTranslations({ locale, namespace: "landing.lines.common" });

  const services = t.raw("services.items") as Item[];
  const products = t.raw("platform.products") as LineProduct[];
  const highlights = t.has("highlights") ? (t.raw("highlights") as Highlight[]) : [];
  const plans = t.has("plans.items") ? (t.raw("plans.items") as LinePlan[]) : [];
  const { Icon } = line;
  const accent = THEME_COLORS[line.platform.theme].accent;

  return (
    <div className={styles.page}>
      <NavBar />

      <section className={styles.analysisHero}>
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.analysisHeroInner}>
          <Link href={`/${locale}`} className={styles.backLink}>
            <ArrowLeft size={15} /> {c("backHome")}
          </Link>
          <div className={styles.lineHeroEyebrow}>
            <span className={styles.lineIcon} aria-hidden="true">
              <Icon size={18} />
            </span>
            <span className={styles.eyebrow}>{t("hero.eyebrow")}</span>
          </div>
          <h1 className={styles.analysisPageTitle}>{t("hero.title")}</h1>
          <p className={styles.analysisPageLead}>{t("hero.lead")}</p>
          <div className={styles.heroCtas}>
            <a href="#contact" className={styles.btnPrimary}>
              {c("contactCta")}
            </a>
            <a href="#plataforma" className={styles.btnSecondary}>
              {t("platform.name")} <ArrowDown size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <main>
        <section className={`${styles.section} ${styles.sectionDark}`}>
          <div className={styles.sectionInner}>
            <SectionHeading eyebrow={t("services.eyebrow")} title={t("services.title")} />
            <div className={styles.cards4}>
              {services.map((s, i) => (
                <article key={s.title} className={styles.serviceCard}>
                  <div className={styles.serviceNumber}>{String(i + 1).padStart(2, "0")}</div>
                  <h3 className={styles.serviceCardTitle}>{s.title}</h3>
                  <p className={styles.serviceCardDesc}>{s.description}</p>
                </article>
              ))}
            </div>
            {highlights.length > 0 ? (
              <div className={styles.servicesPillars}>
                {highlights.map((h) => (
                  <div key={h.label} className={styles.servicesPillar}>
                    <div className={styles.pillarLabel}>{h.label}</div>
                    <div className={styles.pillarText}>{h.text}</div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        <section
          id="plataforma"
          className={`${styles.section} ${styles.sectionBlack}`}
          style={{ "--accent": accent } as CSSProperties}
        >
          <div className={styles.sectionInner}>
            <PlatformShowcase locale={locale} lineKey={lineKey} />

            <div
              id={lineKey === "digital" ? "soluciones" : undefined}
              className={products.length === 2 ? styles.productGrid2 : styles.productGrid}
            >
              {products.map((p) => (
                <article key={p.name} className={styles.productCard}>
                  <h3 className={styles.productName}>{p.name}</h3>
                  <p className={styles.productDesc}>{p.description}</p>
                  {p.features?.length ? (
                    <ul className={styles.lineBullets}>
                      {p.features.map((f) => (
                        <li key={f}>
                          <Check size={14} aria-hidden="true" /> {f}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <div className={styles.productFooter}>
                    {p.price === "free" ? (
                      <span className={`${styles.productPrice} ${styles.productPriceFree}`}>{c("free")}</span>
                    ) : p.price ? (
                      <span className={styles.productPrice}>
                        <span className={styles.productFrom}>{c("from")}</span> {p.price}
                        {p.unit ? <span className={styles.productUnit}>{p.unit}</span> : null}
                      </span>
                    ) : null}
                    {p.href ? (
                      <Link href={`/${locale}${p.href}`} className={styles.productLink}>
                        {p.cta} <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>

            {plans.length > 0 ? (
              <div id="planes" className={styles.plansBlock}>
                <SectionHeading
                  eyebrow={t("plans.eyebrow")}
                  title={t("plans.title")}
                  description={t("plans.description")}
                />
                <div className={styles.plansList}>
                  {plans.map((plan) => (
                    <div
                      key={plan.name}
                      className={`${styles.planRow} ${plan.recommended ? styles.planRowRecommended : ""}`}
                    >
                      {plan.recommended ? (
                        <span className={styles.planBadge}>{c("recommended")}</span>
                      ) : null}
                      <div>
                        <div className={styles.planName}>{plan.name}</div>
                        <div className={styles.planDesc}>{plan.description}</div>
                      </div>
                      <div className={styles.planPrice}>
                        {plan.price}
                        <span>{c("from")}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className={styles.planNote}>{t("plans.note")}</p>
                <p className={styles.planFootnote}>{t("plans.footnote")}</p>
                <a href="#contact" className={styles.btnPrimary}>
                  {t("plans.cta")}
                </a>
              </div>
            ) : null}
          </div>
        </section>

        {lineKey === "digital" ? (
          <TechnologySection eyebrow={t("custom.eyebrow")} title={t("custom.title")} />
        ) : null}

        <ContactSection topic={lineKey} />
      </main>

      <Footer />
      <ScrollReveal />
    </div>
  );
}
