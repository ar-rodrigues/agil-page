"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  src: string;
  title: string;
}

/** Tope de seguridad: ningún informe real se acerca a esta altura. */
const MAX_HEIGHT = 80_000;

const VH_RE = /(-?\d*\.?\d+)[dsl]?vh\b/g;

/**
 * Los informes suelen usar unidades de pantalla (100vh) para portadas y cierres.
 * Dentro de un iframe que crece con su contenido eso crea un bucle: el iframe
 * crece → 100vh crece → el contenido crece → … Para evitarlo, convertimos cada
 * valor en vh a píxeles según la altura real de la ventana del visitante, así
 * el informe se ve como lo diseñó su autor y su altura deja de depender del iframe.
 */
function freezeViewportUnits(doc: Document, viewportHeight: number) {
  const toPx = (value: string) =>
    value.replace(VH_RE, (_, n: string) => `${((parseFloat(n) * viewportHeight) / 100).toFixed(2)}px`);

  const fixStyle = (style: CSSStyleDeclaration) => {
    for (let i = 0; i < style.length; i++) {
      const prop = style[i];
      const value = style.getPropertyValue(prop);
      if (value.includes("vh")) {
        style.setProperty(prop, toPx(value), style.getPropertyPriority(prop));
      }
    }
  };

  const walk = (rules: CSSRuleList) => {
    for (const rule of Array.from(rules)) {
      // Los objetos CSS del iframe son de otro "realm": se comprueban por forma, no con instanceof.
      const style = (rule as CSSStyleRule).style;
      if (style && typeof style.getPropertyValue === "function") fixStyle(style);
      const nested = (rule as CSSGroupingRule).cssRules;
      if (nested) walk(nested);
    }
  };

  for (const sheet of Array.from(doc.styleSheets)) {
    try {
      walk(sheet.cssRules);
    } catch {
      // Hojas de otro dominio (p. ej. Google Fonts): no se pueden leer ni usan vh.
    }
  }

  doc.querySelectorAll<HTMLElement>("[style*='vh']").forEach((el) => fixStyle(el.style));
}

/**
 * Muestra un informe HTML de public/analisis/<slug>/index.html sin modificar el archivo.
 * El iframe crece a la altura del contenido para evitar doble scrollbar.
 */
export default function ReportFrame({ src, title }: Props) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const iframe = ref.current;
    if (!iframe) return;

    let observer: ResizeObserver | undefined;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const viewportHeight = window.innerHeight;

    const measure = () => {
      try {
        const doc = iframe.contentDocument;
        if (!doc?.documentElement) return;
        // Se mide el contenido (body), no el documento: scrollHeight del documento
        // nunca baja de la altura actual del iframe, así que el marco no podría encogerse
        // cuando el contenido se reduce (p. ej. al terminar de cargar las fuentes).
        let h = 0;
        const body = doc.body;
        if (body) {
          const cs = doc.defaultView?.getComputedStyle(body);
          // Borde inferior del body (incluye márgenes que "escapan" por arriba) + su margen inferior.
          const marginBottom = cs ? parseFloat(cs.marginBottom) || 0 : 0;
          const scrollY = doc.defaultView?.scrollY ?? 0;
          h = Math.ceil(body.getBoundingClientRect().bottom + scrollY + marginBottom);
        }
        if (h < 50) h = doc.documentElement.scrollHeight; // contenido posicionado de forma absoluta
        if (h > 0) setHeight(Math.min(h, MAX_HEIGHT));
      } catch {
        // Sin acceso al documento: se queda con la altura mínima.
      }
    };

    const settle = () => {
      try {
        const doc = iframe.contentDocument;
        if (doc) freezeViewportUnits(doc, viewportHeight);
      } catch {
        /* noop */
      }
      measure();
    };

    const onLoad = () => {
      settle();
      observer?.disconnect();
      try {
        const doc = iframe.contentDocument;
        if (doc?.body) {
          observer = new ResizeObserver(measure);
          observer.observe(doc.body);
        }
      } catch {
        /* noop */
      }
      // Estilos y gráficas que llegan tarde (Tailwind CDN, ECharts, Chart.js, imágenes).
      [300, 1000, 2500].forEach((ms) => timers.push(setTimeout(settle, ms)));
    };

    iframe.addEventListener("load", onLoad);
    if (iframe.contentDocument?.readyState === "complete") onLoad();
    return () => {
      iframe.removeEventListener("load", onLoad);
      observer?.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [src]);

  return (
    <iframe
      ref={ref}
      src={src}
      title={title}
      style={{
        width: "100%",
        height: height ? `${height}px` : "90vh",
        minHeight: "90vh",
        border: "none",
        borderRadius: "12px",
        backgroundColor: "#fff",
        display: "block",
      }}
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms"
    />
  );
}
