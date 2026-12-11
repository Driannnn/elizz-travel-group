import Link from "next/link";
import { Clock, BookOpenText } from "lucide-react";
import { UMRAH_ARTICLES } from "@/data/articles";
import { MotionReveal } from "./MotionReveal";

export function ArticlesSection() {
  const [featuredArticle, ...otherArticles] = UMRAH_ARTICLES;

  return (
    <section
      id="artikel"
      aria-labelledby="articles-heading"
      className="bg-surface-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-gold-ink uppercase">
            Edukasi & Bekal Perjalanan
          </p>
          <h2
            id="articles-heading"
            className="mt-2 font-display text-3xl font-bold text-emerald-deep sm:text-4xl lg:text-[2.75rem]"
          >
            Informasi dan Panduan Umroh
          </h2>
          <p className="mt-3 text-base text-ink-dark/85">
            Bacaan ringkas mengenai tuntunan ibadah, dokumen, kesehatan, dan pengetahuan seputar
            Makkah serta Madinah untuk membantu persiapan Anda.
          </p>
        </MotionReveal>

        {/* Featured + Grid Layout (RHYTHM 3 editorial asymmetry) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Featured Main Guide */}
          <article className="overflow-hidden rounded-2xl border border-emerald-deep/15 bg-surface-offwhite lg:col-span-6">
            <Link href={`/artikel/${featuredArticle.slug}`} className="group block">
              <div className="overflow-hidden">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  width={featuredArticle.imageWidth}
                  height={featuredArticle.imageHeight}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="rounded bg-emerald-soft px-2.5 py-1 text-emerald-deep">
                    {featuredArticle.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-ink-dark/70">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {featuredArticle.readTime}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-emerald-deep group-hover:text-emerald-primary sm:text-3xl">
                  {featuredArticle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-dark/85 sm:text-base">
                  {featuredArticle.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-primary underline underline-offset-4">
                  <BookOpenText className="h-4 w-4" aria-hidden="true" />
                  <span>Baca Panduan Lengkap</span>
                </span>
              </div>
            </Link>
          </article>

          {/* 5 Structured Article Links */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            {otherArticles.map((article) => (
              <article
                key={article.slug}
                className="rounded-xl border border-emerald-deep/15 bg-white transition-colors hover:border-emerald-primary/50 hover:bg-surface-offwhite"
              >
                <Link
                  href={`/artikel/${article.slug}`}
                  className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    width={article.imageWidth}
                    height={article.imageHeight}
                    loading="lazy"
                    className="h-32 w-full shrink-0 rounded-lg object-cover sm:h-24 sm:w-32"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-gold-ink">{article.category}</span>
                      <span className="text-ink-dark/40">•</span>
                      <span className="text-ink-dark/70">{article.readTime}</span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold text-emerald-deep">
                      {article.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-dark/80 sm:text-sm">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
