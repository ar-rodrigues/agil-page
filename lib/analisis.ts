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

/** Publicaciones por página en /analisis (múltiplo de 3 para llenar la cuadrícula). */
export const ANALISIS_PAGE_SIZE = 12;

export interface AnalisisPage {
  items: Analisis[];
  page: number;
  totalPages: number;
  total: number;
}

/**
 * Lee `?pagina=N` y devuelve esa página, o null si el número no es válido
 * (no es un entero, es < 1 o supera el total de páginas).
 */
export function getAnalisisPage(raw: string | string[] | undefined): AnalisisPage | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const page = value === undefined || value === "" ? 1 : Number(value);
  const total = all.length;
  const totalPages = Math.max(1, Math.ceil(total / ANALISIS_PAGE_SIZE));
  if (!Number.isInteger(page) || page < 1 || page > totalPages) return null;
  const start = (page - 1) * ANALISIS_PAGE_SIZE;
  return { items: all.slice(start, start + ANALISIS_PAGE_SIZE), page, totalPages, total };
}

/**
 * Números de página a mostrar, con "…" donde se omiten. Siempre incluye
 * la primera, la última y las vecinas de la actual. Ej.: 1 … 4 5 6 … 20
 */
export function pageList(page: number, totalPages: number): (number | "…")[] {
  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0) {
      const gap = p - sorted[i - 1];
      if (gap === 2) out.push(p - 1); // un solo número omitido: mejor mostrarlo
      else if (gap > 2) out.push("…");
    }
    out.push(p);
  });
  return out;
}
