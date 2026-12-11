import { MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { LineKey } from "@/components/lines/lines";
import styles from "./landing.module.css";

/** WhatsApp number in international format for wa.me links (digits only). */
const WHATSAPP_NUMBER = "5215552158051";

export function whatsappHref(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default async function ContactSection({ topic }: { topic?: LineKey } = {}) {
  const t = await getTranslations("landing.contact");
  const href = whatsappHref(t(`whatsapp.messages.${topic ?? "general"}`));

  return (
    <section id="contact" className={`${styles.section} ${styles.sectionBlack}`}>
      <div className={styles.sectionInner}>
        <div className={styles.whatsappCard}>
          <div>
            <div className={styles.eyebrow}>{t("eyebrow")}</div>
            <h2 className={styles.contactTitle}>{t("title")}</h2>
            <p className={styles.contactDesc}>{t("description")}</p>
          </div>

          <div className={styles.whatsappBox}>
            <a href={href} className={styles.whatsappBtn} target="_blank" rel="noopener">
              <MessageCircle size={22} aria-hidden="true" />
              {t("whatsapp.cta")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
