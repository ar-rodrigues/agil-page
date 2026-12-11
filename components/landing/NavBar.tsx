"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { LINES } from "@/components/lines/lines";
import styles from "./landing.module.css";

export default function NavBar() {
  const t = useTranslations("landing");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Links close the menu on click; Escape closes it too.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const isHome = pathname === `/${locale}` || pathname === "/";
  const linePaths = LINES.map((l) => `/${locale}/${l.path}`);
  // Pages with their own contact form keep the CTA on the page.
  const hasContact = isHome || linePaths.includes(pathname);

  const links = [
    ...LINES.map((l) => ({ href: `/${locale}/${l.path}`, label: t(`nav.links.${l.key}`) })),
    { href: `/${locale}/observatorio`, label: t("nav.links.observatory") },
    { href: `/${locale}/analisis`, label: t("nav.links.analysis") },
  ];

  return (
    <header className={styles.nav}>
      <div className={styles.navInner}>
        <Link
          href={`/${locale}`}
          className={styles.brand}
          aria-label={t("nav.brand").replace(/\n/g, " ")}
        >
          <span className={styles.brandIcon} aria-hidden="true">
            <span className={styles.brandAcronym}>AGIL</span>
            <span className={styles.brandDot}>·</span>
          </span>
          <span className={styles.brandText}>{t("nav.brand")}</span>
        </Link>

        <nav id="site-menu" className={styles.navLinks} data-open={open} aria-label="Primary">
          {links.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className={styles.navLinkText}>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className={styles.navActions}>
          <a
            href={hasContact ? "#contact" : `/${locale}#contact`}
            className={styles.navCta}
            onClick={() => setOpen(false)}
          >
            {t("nav.cta")}
          </a>
          <button
            type="button"
            className={styles.navToggle}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={t(open ? "nav.closeMenu" : "nav.openMenu")}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
