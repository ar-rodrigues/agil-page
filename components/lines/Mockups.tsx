import type { CSSProperties } from "react";

import styles from "./platform.module.css";

/**
 * Illustrative product previews drawn in CSS (no screenshots), one per platform.
 * Numbers in the audit preview are real public figures from the INE dashboard;
 * the rest is sample data and each window says so.
 */

type Locale = "es" | "en";

const TXT = {
  es: {
    sample: "Ilustrativo",
    faroTitle: "Participación por entidad",
    faroAsk: "¿Dónde subió la participación?",
    faroAnswer: "Consultando datos electorales…",
    faroSource: "Fuente: INE · INEGI",
    agoraTitle: "Gestión · Hoy",
    checador: "Checador",
    entrada: "Entrada",
    pendiente: "Pendiente",
    cols: ["Por hacer", "En curso", "Listo"],
    waIn: "¿Tienen cita mañana?",
    waOut: "Sí, te agendo a las 10:00 ✓",
    auditTitle: "Observatorio · INE 2025",
    auditBars: "Gasto por capítulo",
    flag1: "de contratos por adjudicación directa",
    flag2: "del gasto en personal y partidos",
  },
  en: {
    sample: "Illustrative",
    faroTitle: "Turnout by state",
    faroAsk: "Where did turnout go up?",
    faroAnswer: "Querying electoral data…",
    faroSource: "Source: INE · INEGI",
    agoraTitle: "Operations · Today",
    checador: "Time clock",
    entrada: "Check-in",
    pendiente: "Pending",
    cols: ["To do", "Doing", "Done"],
    waIn: "Do you have an opening tomorrow?",
    waOut: "Yes, booked for 10:00 ✓",
    auditTitle: "Observatory · INE 2025",
    auditBars: "Spending by chapter",
    flag1: "of contracts by direct award",
    flag2: "of spending on payroll and parties",
  },
} as const;

function Window({
  title,
  sample,
  accent,
  className,
  children,
}: {
  title: string;
  sample?: string;
  accent: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${styles.window} ${className ?? ""}`}
      style={{ "--accent": accent } as CSSProperties}
      aria-hidden="true"
    >
      <div className={styles.windowBar}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.windowTitle}>{title}</span>
        {sample ? <span className={styles.windowSample}>{sample}</span> : null}
      </div>
      <div className={styles.windowBody}>{children}</div>
    </div>
  );
}

// Rough tile map of Mexico's 32 states (col, row).
export const TILES: [number, number][] = [
  [0, 0], [2, 0], [3, 0], [4, 0], [5, 0],
  [0, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1],
  [3, 2], [4, 2], [5, 2], [6, 2], [7, 2],
  [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3],
  [4, 4], [5, 4], [6, 4], [7, 4], [9, 4], [10, 4],
  [6, 5], [7, 5], [8, 5], [9, 5],
];

export function FaroMock({ locale, className }: { locale: Locale; className?: string }) {
  const t = TXT[locale];
  return (
    <Window title={`FARO · ${t.faroTitle}`} sample={t.sample} accent="#2dd4bf" className={className}>
      <div className={styles.faroGrid}>
        <div className={styles.tileMap}>
          {TILES.map(([c, r], i) => (
            <span
              key={i}
              className={styles.tile}
              style={{
                gridColumn: c + 1,
                gridRow: r + 1,
                opacity: 0.25 + ((i * 37) % 5) * 0.18,
              }}
            />
          ))}
        </div>
        <div className={styles.faroSide}>
          {[72, 58, 64, 49].map((w, i) => (
            <div key={i} className={styles.meter}>
              <span style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      </div>
      <div className={styles.chat}>
        <div className={styles.chatUser}>{t.faroAsk}</div>
        <div className={styles.chatBot}>
          <span className={styles.typing}>
            <i />
            <i />
            <i />
          </span>
          {t.faroAnswer}
        </div>
        <div className={styles.chatSource}>{t.faroSource}</div>
      </div>
    </Window>
  );
}

export function AgoraMock({ locale, className }: { locale: Locale; className?: string }) {
  const t = TXT[locale];
  const people = [
    { n: "Ana R.", h: "08:57", ok: true },
    { n: "Luis M.", h: "09:02", ok: true },
    { n: "Sofía T.", h: "—", ok: false },
  ];
  return (
    <Window title={`ÁGORA · ${t.agoraTitle}`} sample={t.sample} accent="#a3e635" className={className}>
      <div className={styles.agoraGrid}>
        <div className={styles.panel}>
          <div className={styles.panelTitle}>{t.checador}</div>
          {people.map((p) => (
            <div key={p.n} className={styles.person}>
              <span className={styles.avatar}>{p.n[0]}</span>
              <span className={styles.personName}>{p.n}</span>
              <span className={p.ok ? styles.badgeOk : styles.badgeWait}>
                {p.ok ? `${t.entrada} ${p.h}` : t.pendiente}
              </span>
            </div>
          ))}
        </div>
        <div className={styles.kanban}>
          {t.cols.map((col, i) => (
            <div key={col} className={styles.kanbanCol}>
              <div className={styles.panelTitle}>{col}</div>
              {Array.from({ length: 3 - i }).map((_, j) => (
                <span key={j} className={styles.kanbanCard} style={{ width: `${90 - j * 18}%` }} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className={styles.wa}>
        <div className={styles.waIn}>{t.waIn}</div>
        <div className={styles.waOut}>{t.waOut}</div>
      </div>
    </Window>
  );
}

export function AuditMock({ locale, className }: { locale: Locale; className?: string }) {
  const t = TXT[locale];
  return (
    <Window title={t.auditTitle} accent="#c9a84c" className={className}>
      <div className={styles.panelTitle}>{t.auditBars}</div>
      <div className={styles.bars}>
        {[88, 64, 42, 30, 22, 14].map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} className={i === 0 ? styles.barHot : undefined} />
        ))}
      </div>
      <div className={styles.flags}>
        <div className={styles.flag}>
          <strong>98.7%</strong> {t.flag1}
        </div>
        <div className={styles.flag}>
          <strong>79.3%</strong> {t.flag2}
        </div>
      </div>
    </Window>
  );
}
