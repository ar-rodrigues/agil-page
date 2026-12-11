"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { ArrowDown, Check } from "lucide-react";

import type { LineKey } from "@/components/lines/lines";
import platformStyles from "@/components/lines/platform.module.css";
import styles from "./landing.module.css";

export type HeroItem = {
  key: LineKey;
  /** Id of the home-page section this window leads to. */
  target: string;
  accent: string;
  line: string;
  name: string;
  tagline: string;
  description: string;
  bullets: string[];
  goTo: string;
  show: string;
  mock: ReactNode;
};

/** Desktop layout of the stack, back to front (same order as `items`). */
const STACK_CLASSES = [platformStyles.stackBack, platformStyles.stackMid, platformStyles.stackFront];

const MOBILE_QUERY = "(max-width: 860px)";
const DECK_INTERVAL_MS = 4200;

export default function HeroExplorer({
  intro,
  mobileCtas,
  items,
  hint,
  tapHint,
  label,
}: {
  intro: ReactNode;
  /** Buttons shown under the card deck on phones. */
  mobileCtas: ReactNode;
  items: HeroItem[];
  hint: string;
  tapHint: string;
  label: string;
}) {
  // Desktop: the window being hovered or focused.
  const [active, setActive] = useState<LineKey | null>(null);
  // Mobile: which card is on top of the deck.
  const [front, setFront] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_QUERY);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setIsMobile(mobile.matches);
      setReduceMotion(reduce.matches);
    };
    sync();
    mobile.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      mobile.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  // Mobile deck: the top card moves to the back every few seconds.
  useEffect(() => {
    if (!isMobile || reduceMotion || paused) return;
    const id = window.setInterval(() => setFront((f) => (f + 1) % items.length), DECK_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [isMobile, reduceMotion, paused, items.length]);

  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  /** Pause the deck after the visitor picks a card, then resume. */
  const pick = useCallback((index: number) => {
    setFront(index);
    setPaused(true);
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setPaused(false), DECK_INTERVAL_MS * 2);
  }, []);

  const onWindowClick = (e: MouseEvent<HTMLAnchorElement>, index: number, target: string) => {
    // On the deck, a card peeking from behind comes to the front first.
    if (isMobile && index !== front) {
      e.preventDefault();
      pick(index);
      return;
    }
    const el = document.getElementById(target);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${target}`);
  };

  const shown = isMobile ? null : active;
  const frontItem = items[front];

  return (
    <div className={styles.heroInner}>
      <div className={styles.heroLeft}>
        <div className={styles.heroLayers}>
          <div className={styles.heroLayer} data-shown={shown === null}>
            {intro}
          </div>

          {items.map((item) => {
            const on = shown === item.key;
            return (
              <div
                key={item.key}
                className={`${styles.heroLayer} ${styles.heroDetail}`}
                data-shown={on}
                aria-hidden={!on}
                style={{ "--accent": item.accent } as CSSProperties}
              >
                <div className={styles.heroDetailLine}>{item.line}</div>
                <div className={styles.heroDetailName}>{item.name}</div>
                <p className={styles.heroDetailTagline}>{item.tagline}</p>
                <p className={styles.heroDetailDesc}>{item.description}</p>
                <ul className={styles.heroDetailList}>
                  {item.bullets.map((b) => (
                    <li key={b}>
                      <Check size={16} aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className={styles.heroDetailHint}>
                  <ArrowDown size={15} aria-hidden="true" />
                  {hint}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.heroRight}>
        <div
          className={platformStyles.heroStack}
          data-active={shown ?? undefined}
          aria-label={label}
          role="group"
          onMouseLeave={() => setActive(null)}
        >
          {items.map((item, i) => {
            const pos = (i - front + items.length) % items.length;
            return (
              <a
                key={item.key}
                href={`#${item.target}`}
                className={`${platformStyles.stackItem} ${STACK_CLASSES[i] ?? ""}`}
                data-on={shown === item.key || undefined}
                data-pos={pos}
                aria-label={item.goTo}
                onMouseEnter={() => setActive(item.key)}
                onFocus={() => setActive(item.key)}
                onBlur={() => setActive(null)}
                onClick={(e) => onWindowClick(e, i, item.target)}
              >
                {item.mock}
              </a>
            );
          })}
        </div>

        {/* Mobile only: what the top card is, and dots to pick another. */}
        <div
          className={platformStyles.deckCaption}
          style={{ "--accent": frontItem.accent } as CSSProperties}
          aria-live="polite"
        >
          <div className={platformStyles.deckCaptionLine}>{frontItem.line}</div>
          <div className={platformStyles.deckCaptionName}>{frontItem.name}</div>
          <p className={platformStyles.deckCaptionTagline}>{frontItem.tagline}</p>
          <div className={platformStyles.deckFooter}>
            <span className={platformStyles.deckHint}>{tapHint}</span>
            <div className={platformStyles.deckDots}>
              {items.map((item, i) => (
                <button
                  key={item.key}
                  type="button"
                  className={platformStyles.deckDot}
                  data-on={i === front || undefined}
                  style={{ "--accent": item.accent } as CSSProperties}
                  aria-label={item.show}
                  aria-pressed={i === front}
                  onClick={() => pick(i)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className={`${styles.heroCtas} ${styles.heroCtasMobile} ${styles.mobileOnly}`}>{mobileCtas}</div>
      </div>
    </div>
  );
}
