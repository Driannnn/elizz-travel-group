import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, CheckCircle2, MessageCircle } from "lucide-react";
import { UMRAH_ARTICLES } from "@/data/articles";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return UMRAH_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = UMRAH_ARTICLES.find((item) => item.slug === slug);
  if (!article) {
    return { title: "Artikel Tidak Ditemukan" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = UMRAH_ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const related = UMRAH_ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <div className="bg-surface-white">
      <section className="islamic-motif-band bg-emerald-deep py-12 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#artikel"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-gold-light hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Informasi & Panduan Umroh</span>
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="rounded bg-gold-accent px-3 py-1 text-ink-dark">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
            {article.excerpt}
          </p>
        </div>
      </section>

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-emerald-deep/15">
            <img
              src={article.image}
              alt={article.imageAlt}
              width={article.imageWidth}
              height={article.imageHeight}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-10">
            {article.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-display text-2xl font-bold text-emerald-deep sm:text-3xl">
                  {sec.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-dark/90">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-xl border border-emerald-deep/15 bg-surface-offwhite p-5 text-sm text-ink-dark/90 sm:text-base">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-emerald-primary"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* CTA inside article */}
          <div className="mt-12 flex flex-col justify-between gap-5 rounded-2xl border border-gold-accent/45 bg-emerald-deep p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Ingin Berkonsultasi Mengenai Persiapan Umroh?
              </h2>
              <p className="mt-1 text-sm text-white/85">
                Tim pembimbing dan admin kami siap menjelaskan jadwal serta bimbingan manasik.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                `Assalamu'alaikum, setelah membaca panduan "${article.title}", saya ingin berkonsultasi mengenai perjalanan Umroh.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-gold-accent px-6 py-3 text-sm font-bold text-ink-dark hover:bg-gold-light"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Konsultasi WhatsApp</span>
            </a>
          </div>

          {/* Related Guides */}
          <div className="mt-14 border-t border-emerald-deep/15 pt-10">
            <h2 className="font-display text-2xl font-bold text-emerald-deep">
              Panduan Umroh Lainnya
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/artikel/${item.slug}`}
                  className="rounded-xl border border-emerald-deep/15 bg-surface-offwhite p-4 transition-colors hover:border-emerald-primary"
                >
                  <span className="text-xs font-semibold text-gold-ink">{item.category}</span>
                  <h3 className="mt-1 font-display text-xl font-bold text-emerald-deep">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-ink-dark/80">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
