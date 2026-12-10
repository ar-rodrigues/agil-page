import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { getAnalisisList, formatAnalisisDate } from "@/lib/analisis";
import NavBar from "@/components/landing/NavBar";
import Footer from "@/components/landing/Footer";
import styles from "@/components/landing/landing.module.css";

interface Props {
  params: Promise<{ locale: string }>;
}

const TITLE = "Auditorías & Análisis | AGIL";
const DESCRIPTION =
  "Desgloses técnicos, investigaciones y auditorías de datos públicos elaborados con rigor analítico por AGIL.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION },
};

export default async function AnalisisIndexPage({ params }: Props) {
  const { locale } = await params;
  const articles = getAnalisisList();

  return (
    <div className={styles.page}>
      <NavBar />

      <section className={styles.analysisHero}>
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />

        <div className={styles.analysisHeroInner}>
          <Link href={`/${locale}`} className={styles.backLink}>
            <ArrowLeft size={15} /> Volver al inicio
          </Link>

          <div className={styles.eyebrow}>Observatorio &amp; Análisis</div>
          <h1 className={styles.analysisPageTitle}>
            Desgloses técnicos e inteligencia de datos
          </h1>
          <p className={styles.analysisPageLead}>
            Investigaciones, auditorías y análisis de políticas públicas
            elaborados con rigor analítico.
          </p>
        </div>
      </section>

      <main className={styles.analysisMain}>
        <div className={styles.analysisMainInner}>
          {articles.length === 0 ? (
            <div className={styles.analysisEmptyCard}>
              <div className={styles.eyebrow}>Publicaciones</div>
              <h2 className={styles.analysisEmptyTitle}>
                Próximamente nuevas publicaciones
              </h2>
              <p className={styles.analysisEmptyDesc}>
                Actualmente estamos preparando nuestros informes técnicos,
                auditorías de datos y análisis econométricos. Muy pronto estarán
                disponibles en este espacio.
              </p>
            </div>
          ) : (
            <div className={styles.analysisGrid} aria-label="Publicaciones">
              {articles.map((post) => (
                <article key={post.slug} className={styles.analysisCard}>
                  <Link
                    href={`/${locale}/analisis/${post.slug}`}
                    className={styles.analysisCardThumb}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.thumb} alt="" loading="lazy" />
                  </Link>

                  <div className={styles.analysisCardTop}>
                    <span className={styles.analysisCardTag}>Análisis</span>
                    <span className={styles.analysisCardDate}>
                      <Calendar size={12} />
                      {formatAnalisisDate(post.date, locale, "short")}
                    </span>
                  </div>

                  <h2 className={styles.analysisCardTitle}>{post.title}</h2>

                  {post.summary && (
                    <p className={styles.analysisCardExcerpt}>{post.summary}</p>
                  )}

                  <div className={styles.analysisCardFooter}>
                    <span />
                    <Link
                      href={`/${locale}/analisis/${post.slug}`}
                      className={styles.analysisCardLink}
                    >
                      Leer publicación
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
