"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  src: string;
  title: string;
}

/**
 * Muestra un informe HTML de public/analisis/<slug>/index.html sin modificarlo.
 * El iframe crece a la altura del contenido para evitar doble scrollbar.
 */
export default function ReportFrame({ src, title }: Props) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const iframe = ref.current;
    if (!iframe) return;

    let observer: ResizeObserver | undefined;

    const measure = () => {
      try {
        const doc = iframe.contentDocument;
        if (!doc?.documentElement) return;
        const h = Math.max(doc.documentElement.scrollHeight, doc.body?.scrollHeight ?? 0);
        if (h > 0) setHeight(h);
      } catch {
        // Sin acceso al documento: se queda con la altura mínima.
      }
    };

    const onLoad = () => {
      measure();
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
      // Gráficas que se dibujan tarde (ECharts, Chart.js, imágenes).
      [300, 1000, 2500].forEach((ms) => setTimeout(measure, ms));
    };

    iframe.addEventListener("load", onLoad);
    if (iframe.contentDocument?.readyState === "complete") onLoad();
    return () => {
      iframe.removeEventListener("load", onLoad);
      observer?.disconnect();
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
