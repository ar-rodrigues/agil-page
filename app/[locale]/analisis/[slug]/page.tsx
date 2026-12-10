import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { getAnalisis, formatAnalisisDate } from "@/lib/analisis";
import NavBar from "@/components/landing/NavBar";
import Footer from "@/components/landing/Footer";
import ReportFrame from "@/components/analisis/ReportFrame";
import styles from "@/components/landing/landing.module.css";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getAnalisis(slug);
  if (!post) return { title: "Publicación no encontrada | AGIL" };

  return {
    title: `${post.title} | AGIL Observatorio`,
    description: post.summary || undefined,
    openGraph: {
      title: post.title,
      description: post.summary || undefined,
      images: [post.thumb],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  const post = getAnalisis(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className={styles.page}>
      <NavBar />
      <main className={styles.articleSection}>
        <article className={styles.articleContainerWide}>
          <header className={styles.articleHeader}>
            <Link href={`/${locale}/analisis`} className={styles.backLink}>
              <ArrowLeft size={15} /> Volver a Auditorías &amp; Análisis
            </Link>

            <div className={styles.eyebrow}>Observatorio &amp; Análisis</div>

            <h1 className={styles.articleTitle}>{post.title}</h1>

            {post.summary && (
              <p className={styles.articleExcerpt}>{post.summary}</p>
            )}

            <div className={styles.articleMeta}>
              <span className={styles.articleMetaItem}>
                <Calendar size={14} /> {formatAnalisisDate(post.date, locale)}
              </span>
            </div>
          </header>

          <ReportFrame src={post.src} title={post.title} />
        </article>
      </main>
      <Footer />
    </div>
  );
}
