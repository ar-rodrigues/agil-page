import Link from "next/link";
import { ArrowLeft, BarChart3, Clock, Database, Github } from "lucide-react";
import NavBar from "@/components/landing/NavBar";
import Footer from "@/components/landing/Footer";
import ObservatoryModal from "@/components/observatory/ObservatoryModal";
import styles from "@/components/landing/landing.module.css";

interface Props {
  params: Promise<{ locale: string }>;
}

export const metadata = {
  title: "Observatorio de Datos Públicos | AGIL",
  description:
    "Paneles interactivos de inteligencia de datos públicos, auditoría forense y trazabilidad del gasto gubernamental en México.",
};

export default async function ObservatorioPage({ params }: Props) {
  const { locale } = await params;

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

          <div className={styles.eyebrow}>AGIL · Inteligencia de Datos Públicos</div>
          <h1 className={styles.analysisPageTitle}>Observatorio de Transparencia</h1>
          <p className={styles.analysisPageLead}>
            Investigaciones interactivas construidas sobre fuentes oficiales abiertas para auditar presupuestos, contrataciones públicas y estructuras operativas en México.
          </p>
        </div>
      </section>

      <main className={styles.analysisMain}>
        <div className={styles.analysisMainInner}>
          <div className={styles.obsCatalogGrid}>
            {/* PANEL ACTIVO: INE 2020-2026 */}
            <article className={styles.obsFeaturedCard}>
              <div className={styles.obsFeaturedBody}>
                <span className={styles.obsTag}>
                  <BarChart3 size={13} /> Panel Activo · Datos Abiertos PNT
                </span>
                <h2 className={styles.obsFeaturedTitle}>
                  ¿A dónde va el dinero del INE? Radiografía Financiera y Operativa
                </h2>
                <p className={styles.obsFeaturedDesc}>
                  Recorrido visual interactivo por $27,820 MDP ejercidos en 2025, 125,433 contratos públicos, financiamiento a partidos políticos, tabulador salarial de 2,536 cargos y focos rojos en adjudicaciones directas y viáticos.
                </p>

                <div className={styles.obsMetaPills}>
                  <span><Database size={13} /> Datos Abiertos PNT</span>
                  <span>9 capítulos interactivos</span>
                  <span>Mapas y padrones descargables</span>
                </div>

                <div className={styles.obsFeaturedActions}>
                  <ObservatoryModal
                    buttonText="Abrir tablero interactivo"
                    className={styles.obsPrimaryBtn}
                  />
                  <a
                    href="https://github.com/ar-rodrigues/ine-transparencia-2020-2026"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.obsOutlineBtn}
                  >
                    <Github size={15} /> Código y datos en GitHub
                  </a>
                </div>
              </div>

              <div className={styles.obsStatsCol}>
                <div className={styles.obsStatBox}>
                  <span className={styles.obsStatVal}>79.3%</span>
                  <span className={styles.obsStatLabel}>del gasto 2025 en personal y partidos</span>
                </div>
                <div className={styles.obsStatBox}>
                  <span className={styles.obsStatVal}>98.7%</span>
                  <span className={styles.obsStatLabel}>contratos por adjudicación directa</span>
                </div>
                <div className={styles.obsStatBox}>
                  <span className={styles.obsStatVal}>22.9x</span>
                  <span className={styles.obsStatLabel}>sobre el promedio el viático más alto</span>
                </div>
              </div>
            </article>

            {/* PRÓXIMAS INVESTIGACIONES (ESCALABILIDAD FUTURA) */}
            <article className={styles.obsUpcomingCard}>
              <div className={styles.obsUpcomingLeft}>
                <span className={styles.obsUpcomingTag}>
                  <Clock size={12} /> Próximamente en el Observatorio
                </span>
                <h3 className={styles.obsUpcomingTitle}>
                  Nuevos paneles sectoriales en preparación
                </h3>
                <p className={styles.obsUpcomingDesc}>
                  Estamos integrando nuevas auditorías abiertas sobre gasto federal, compras consolidados y ejercicio presupuestal estatal con la misma metodología de trazabilidad.
                </p>
              </div>
              <Link href={`/${locale}/#contact`} className={styles.obsOutlineBtn}>
                Solicitar análisis a medida
              </Link>
            </article>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
