// Índice generado por scripts/analisis.mjs (se ejecuta antes de dev y build).
import index from "./analisis.generated.json";

export interface Analisis {
  slug: string;
  title: string;
  /** AAAA-MM-DD */
  date: string;
  summary: string;
  draft: boolean;
  /** Ruta pública de la miniatura, ej. /analisis/<slug>/thumb.jpg */
  thumb: string;
  /** Ruta pública del informe HTML, ej. /analisis/<slug>/index.html */
  src: string;
}

const all = index as Analisis[];

export function getAnalisisList(): Analisis[] {
  return all;
}

export function getAnalisis(slug: string): Analisis | undefined {
  return all.find((a) => a.slug === slug);
}

export function formatAnalisisDate(date: string, locale: string, month: "short" | "long" = "long") {
  // Fecha a mediodía UTC para que la zona horaria no la mueva al día anterior.
  return new Date(`${date}T12:00:00Z`).toLocaleDateString(locale === "en" ? "en-US" : "es-MX", {
    year: "numeric",
    month,
    day: "numeric",
    timeZone: "UTC",
  });
}
