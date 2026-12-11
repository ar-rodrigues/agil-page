"use client";

import { useEffect } from "react";

import platformStyles from "@/components/lines/platform.module.css";
import styles from "./landing.module.css";

type Variant = "up" | "left" | "right" | "zoom";

/**
 * Elements animated as they scroll into view. Classes come from the CSS
 * modules, so no component needs extra markup. Siblings are staggered.
 */
const TARGETS: [string | undefined, Variant][] = [
  [styles.eyebrow, "up"],
  [styles.h2, "up"],
  [styles.p, "up"],
  [styles.lineCard, "up"],
  [styles.serviceCard, "up"],
  [styles.techCard, "up"],
  [styles.productCard, "up"],
  [styles.planRow, "left"],
  [styles.phaseCard, "left"],
  [styles.processStickyCard, "right"],
  [styles.obsFeaturedCard, "zoom"],
  [styles.obsStatBox, "up"],
  [styles.whatsappCard, "zoom"],
  [platformStyles.showcase, "zoom"],
  [platformStyles.showcaseText, "left"],
  [platformStyles.showcaseVisual, "right"],
  [platformStyles.stat, "up"],
];

/** Mock windows: their inner charts animate once visible. */
const MOCK_CLASS = platformStyles.window;

const STAGGER_MS = 90;
const MAX_DELAY_MS = 540;

export default function ScrollReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mocks = MOCK_CLASS ? Array.from(document.querySelectorAll<HTMLElement>(`.${MOCK_CLASS}`)) : [];

    if (reduce || !("IntersectionObserver" in window)) {
      mocks.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const seen = new Set<HTMLElement>();
    const pending: HTMLElement[] = [];
    const fold = window.innerHeight * 0.92;

    for (const [cls, variant] of TARGETS) {
      if (!cls) continue;
      document.querySelectorAll<HTMLElement>(`.${cls}`).forEach((el) => {
        if (seen.has(el) || el.closest("[data-no-reveal]")) return;
        seen.add(el);
        // Already on screen at load: leave it alone (the hero has its own intro).
        if (el.getBoundingClientRect().top < fold) return;
        const siblings = el.parentElement
          ? Array.from(el.parentElement.children).filter((c) => c.classList.contains(cls))
          : [el];
        const delay = Math.min(siblings.indexOf(el) * STAGGER_MS, MAX_DELAY_MS);
        el.style.setProperty("--reveal-delay", `${delay}ms`);
        el.dataset.reveal = variant;
        el.classList.add("reveal");
        pending.push(el);
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    pending.forEach((el) => observer.observe(el));
    mocks.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null;
}
