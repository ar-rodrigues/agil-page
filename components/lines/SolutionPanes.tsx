import {
  BarChart3,
  Camera,
  Clock,
  FileText,
  LayoutGrid,
  MapPin,
  MapPinned,
  MessageCircle,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";

import { TILES } from "./Mockups";
import type { SolutionLabels, SolutionTab } from "./SolutionTabs";
import styles from "./platform.module.css";

type Product = { name: string; features: string[]; price: string; unit?: string };

type Common = SolutionLabels;

export type AgoraDemo = Common & {
  bots: { window: string; status: string; ask: string; answer: string; toast: string; lead: string };
  intel: { window: string; status: string; ask: string; answer: string; docs: string[]; lead: string };
  gestion: {
    window: string;
    status: string;
    checador: string;
    entry: string;
    pending: string;
    cols: string[];
    toast: string;
    lead: string;
  };
};

export type FaroDemo = Common & {
  map: {
    window: string;
    section: string;
    turnout: string;
    nominal: string;
    legend: string[];
    lead: string;
  };
  analyst: {
    window: string;
    status: string;
    ask: string;
    answer: string;
    rows: [string, string][];
    source: string;
    lead: string;
  };
  field: {
    window: string;
    status: string;
    checkin: string;
    surveys: string;
    stops: string;
    toast: string;
    lead: string;
  };
};

function ChatHead({ icon, title, status, live }: { icon: React.ReactNode; title: string; status: string; live?: boolean }) {
  return (
    <div className={styles.solChatHead}>
      <span className={styles.solChatIcon}>{icon}</span>
      <span>
        <strong>{title}</strong>
        <em>
          {live ? <i className={styles.solLive} /> : null} {status}
        </em>
      </span>
    </div>
  );
}

/** ÁGORA: Bots de WhatsApp, Inteligencia, Gestión (products are stored Gestión, Inteligencia, Bots). */
export function agoraTabs(demo: AgoraDemo, products: Product[]): SolutionTab[] {
  const [gestion, intel, bots] = products;
  return [
    {
      key: "bots",
      name: bots.name,
      icon: <MessageCircle size={15} />,
      lead: demo.bots.lead,
      features: bots.features,
      price: bots.price,
      unit: bots.unit,
      pane: (
        <>
          <ChatHead icon={<MessageCircle size={16} />} title={demo.bots.window} status={demo.bots.status} live />
          <div className={`${styles.solBubble} ${styles.solIn}`}>{demo.bots.ask}</div>
          <div className={`${styles.solBubble} ${styles.solOut}`}>{demo.bots.answer}</div>
          <div className={styles.solToast}>
            <UserCheck size={14} /> {demo.bots.toast}
          </div>
        </>
      ),
    },
    {
      key: "intel",
      name: intel.name,
      icon: <Sparkles size={15} />,
      lead: demo.intel.lead,
      features: intel.features,
      price: intel.price,
      unit: intel.unit,
      pane: (
        <>
          <ChatHead icon={<Sparkles size={16} />} title={demo.intel.window} status={demo.intel.status} />
          <div className={styles.solDocs}>
            {demo.intel.docs.map((d) => (
              <span key={d} className={styles.solDoc}>
                <FileText size={12} /> {d}
              </span>
            ))}
          </div>
          <div className={`${styles.solBubble} ${styles.solOutUser}`}>{demo.intel.ask}</div>
          <div className={`${styles.solBubble} ${styles.solAi}`}>
            <Sparkles size={13} className={styles.solAiIcon} />
            {demo.intel.answer}
          </div>
        </>
      ),
    },
    {
      key: "gestion",
      name: gestion.name,
      icon: <LayoutGrid size={15} />,
      lead: demo.gestion.lead,
      features: gestion.features,
      price: gestion.price,
      unit: gestion.unit,
      pane: (
        <>
          <div className={styles.solGestion}>
            <div className={styles.panel}>
              <div className={styles.panelTitle}>{demo.gestion.checador}</div>
              {[
                { n: "Ana R.", t: "08:57" },
                { n: "Luis M.", t: "09:02" },
                { n: "Sofía T.", t: null },
              ].map((p) => (
                <div key={p.n} className={`${styles.person} ${styles.solRow}`}>
                  <span className={styles.avatar}>{p.n[0]}</span>
                  <span className={styles.personName}>{p.n}</span>
                  <span className={p.t ? styles.badgeOk : styles.badgeWait}>
                    {p.t ? `${demo.gestion.entry} ${p.t}` : demo.gestion.pending}
                  </span>
                </div>
              ))}
            </div>
            <div className={styles.kanban}>
              {demo.gestion.cols.map((col, c) => (
                <div key={col} className={styles.kanbanCol}>
                  <div className={styles.panelTitle}>{col}</div>
                  {Array.from({ length: 3 - c }).map((_, j) => (
                    <span
                      key={j}
                      className={`${styles.kanbanCard} ${styles.solRow}`}
                      style={{ width: `${90 - j * 18}%` }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className={styles.solToast}>
            <Clock size={14} /> {demo.gestion.toast}
          </div>
        </>
      ),
    },
  ];
}

/** FARO: Mapa electoral, Analista con IA, Campo (same order as the products). */
export function faroTabs(demo: FaroDemo, products: Product[]): SolutionTab[] {
  const [map, analyst, field] = products;
  const rowWidths = [88, 62, 36];
  return [
    {
      key: "map",
      name: map.name,
      icon: <MapPinned size={15} />,
      lead: demo.map.lead,
      features: map.features,
      price: map.price,
      unit: map.unit,
      pane: (
        <>
          <ChatHead icon={<MapPinned size={16} />} title={demo.map.window} status={demo.map.section} />
          <div className={styles.solMap}>
            <div className={styles.tileMap}>
              {TILES.map(([c, r], i) => (
                <span
                  key={i}
                  className={`${styles.tile} ${styles.solTile}`}
                  style={{
                    gridColumn: c + 1,
                    gridRow: r + 1,
                    opacity: 0.25 + ((i * 37) % 5) * 0.18,
                    animationDelay: `${0.2 + ((i * 13) % 9) * 0.05}s`,
                  }}
                />
              ))}
            </div>
            <div className={styles.solMapSide}>
              <div className={`${styles.solStat} ${styles.solRow}`}>
                <span>{demo.map.turnout}</span>
                <strong>64%</strong>
              </div>
              <div className={`${styles.solStat} ${styles.solRow}`}>
                <span>{demo.map.nominal}</span>
                <strong>1,820</strong>
              </div>
              <div className={styles.solLegend}>
                {demo.map.legend.map((l, i) => (
                  <span key={l}>
                    <i style={{ opacity: 1 - i * 0.3 }} /> {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </>
      ),
    },
    {
      key: "analyst",
      name: analyst.name,
      icon: <Sparkles size={15} />,
      lead: demo.analyst.lead,
      features: analyst.features,
      price: analyst.price,
      unit: analyst.unit,
      pane: (
        <>
          <ChatHead icon={<Sparkles size={16} />} title={demo.analyst.window} status={demo.analyst.status} live />
          <div className={`${styles.solBubble} ${styles.solOutUser}`}>{demo.analyst.ask}</div>
          <div className={`${styles.solBubble} ${styles.solAi} ${styles.solAiWide}`}>
            <Sparkles size={13} className={styles.solAiIcon} />
            <div className={styles.solAiBody}>
              {demo.analyst.answer}
              <div className={styles.solBars}>
                {demo.analyst.rows.map(([name, value], i) => (
                  <div key={name} className={styles.solBarRow}>
                    <span>{name}</span>
                    <span className={styles.solBarTrack}>
                      <span style={{ width: `${rowWidths[i] ?? 30}%`, animationDelay: `${1.4 + i * 0.12}s` }} />
                    </span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
              <div className={styles.solSource}>
                <BarChart3 size={11} /> {demo.analyst.source}
              </div>
            </div>
          </div>
        </>
      ),
    },
    {
      key: "field",
      name: field.name,
      icon: <Users size={15} />,
      lead: demo.field.lead,
      features: field.features,
      price: field.price,
      unit: field.unit,
      pane: (
        <>
          <ChatHead icon={<Users size={16} />} title={demo.field.window} status={demo.field.status} live />
          <div className={styles.solFieldGrid}>
            {[
              { icon: <MapPin size={14} />, label: demo.field.checkin, value: "22/24", pct: 92 },
              { icon: <BarChart3 size={14} />, label: demo.field.surveys, value: "138", pct: 69 },
              { icon: <Camera size={14} />, label: demo.field.stops, value: "57", pct: 48 },
            ].map((k) => (
              <div key={k.label} className={`${styles.solKpi} ${styles.solRow}`}>
                <span className={styles.solKpiIcon}>{k.icon}</span>
                <span className={styles.solKpiLabel}>{k.label}</span>
                <strong>{k.value}</strong>
                <span className={styles.solBarTrack}>
                  <span style={{ width: `${k.pct}%`, animationDelay: "0.6s" }} />
                </span>
              </div>
            ))}
          </div>
          <div className={styles.solToast}>
            <MapPin size={14} /> {demo.field.toast}
          </div>
        </>
      ),
    },
  ];
}
