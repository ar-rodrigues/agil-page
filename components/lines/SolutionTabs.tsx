"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Check } from "lucide-react";

import styles from "./platform.module.css";

export type SolutionTab = {
  key: string;
  name: string;
  icon: ReactNode;
  /** Product preview shown in the window while this tab is open. */
  pane: ReactNode;
  lead: string;
  features: string[];
  /** A price such as "$299", or "free". */
  price: string;
  unit?: string;
};

export type SolutionLabels = {
  sample: string;
  from: string;
  free: string;
  features: string;
};

/** Seconds each solution stays on screen before the next one. */
const STEP_SECONDS = 6;

/**
 * A platform's solutions as tabs that rotate on their own: a product preview
 * in a window, and what the solution does, includes and costs underneath.
 */
export default function SolutionTabs({
  id,
  solutions,
  labels,
  domain,
  accent,
}: {
  /** Prefix for element ids, unique on the page. */
  id: string;
  solutions: SolutionTab[];
  labels: SolutionLabels;
  domain: string;
  accent: string;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = solutions[active];
  const next = () => setActive((i) => (i + 1) % solutions.length);
  const accentStyle = { "--accent": accent, "--step": `${STEP_SECONDS}s` } as CSSProperties;

  return (
    <div
      className={styles.solutions}
      style={accentStyle}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={`${styles.window} ${styles.solWindow}`} style={accentStyle}>
        <div className={styles.windowBar}>
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.solDomain}>{domain}</span>
          <span className={styles.windowSample}>{labels.sample}</span>
        </div>

        <div className={styles.solTabs} role="tablist">
          {solutions.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.key}
                type="button"
                role="tab"
                id={`${id}-tab-${s.key}`}
                aria-selected={on}
                aria-controls={`${id}-panel`}
                className={styles.solTab}
                data-on={on || undefined}
                onClick={() => setActive(i)}
              >
                <span className={styles.solTabIcon} aria-hidden="true">
                  {s.icon}
                </span>
                <span>{s.name}</span>
                {on ? (
                  <span
                    className={styles.solProgress}
                    data-paused={paused || undefined}
                    onAnimationEnd={next}
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className={styles.solStage} aria-hidden="true">
          {solutions.map((s, i) => (
            <div key={s.key} className={styles.solPane} data-on={i === active || undefined}>
              {s.pane}
            </div>
          ))}
        </div>
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${current.key}`}
        className={styles.solInfo}
        key={current.key}
      >
        <div className={styles.solInfoHead}>
          <div className={styles.solName}>{current.name}</div>
          <div className={styles.solPrice}>
            {current.price === "free" ? (
              <strong>{labels.free}</strong>
            ) : (
              <>
                <span>{labels.from}</span> <strong>{current.price}</strong> <span>{current.unit}</span>
              </>
            )}
          </div>
        </div>
        <p className={styles.solLead}>{current.lead}</p>
        <ul className={styles.solFeatures} aria-label={labels.features}>
          {current.features.map((f) => (
            <li key={f}>
              <Check size={14} aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
