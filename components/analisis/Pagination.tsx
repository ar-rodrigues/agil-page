import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { pageList } from "@/lib/analisis";
import styles from "@/components/landing/landing.module.css";

interface Props {
  basePath: string;
  page: number;
  totalPages: number;
}

const href = (basePath: string, p: number) => (p === 1 ? basePath : `${basePath}?pagina=${p}`);

export default function Pagination({ basePath, page, totalPages }: Props) {
  if (totalPages <= 1) return null;

  return (
    <nav className={styles.pagination} aria-label="Paginación de publicaciones">
      {page > 1 ? (
        <Link href={href(basePath, page - 1)} className={styles.paginationStep} rel="prev">
          <ChevronLeft size={16} /> Anterior
        </Link>
      ) : (
        <span className={`${styles.paginationStep} ${styles.paginationDisabled}`} aria-hidden="true">
          <ChevronLeft size={16} /> Anterior
        </span>
      )}

      <ol className={styles.paginationPages}>
        {pageList(page, totalPages).map((p, i) =>
          p === "…" ? (
            <li key={`gap-${i}`} className={styles.paginationGap} aria-hidden="true">
              …
            </li>
          ) : (
            <li key={p}>
              {p === page ? (
                <span className={`${styles.paginationPage} ${styles.paginationCurrent}`} aria-current="page">
                  {p}
                </span>
              ) : (
                <Link href={href(basePath, p)} className={styles.paginationPage} aria-label={`Página ${p}`}>
                  {p}
                </Link>
              )}
            </li>
          )
        )}
      </ol>

      {page < totalPages ? (
        <Link href={href(basePath, page + 1)} className={styles.paginationStep} rel="next">
          Siguiente <ChevronRight size={16} />
        </Link>
      ) : (
        <span className={`${styles.paginationStep} ${styles.paginationDisabled}`} aria-hidden="true">
          Siguiente <ChevronRight size={16} />
        </span>
      )}
    </nav>
  );
}
