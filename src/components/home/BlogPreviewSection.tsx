import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { BLOG_PREVIEWS } from "@/data/homepage";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";

export function BlogPreviewSection() {
  return (
    <section
      id="blog"
      className="border-y border-border-subtle bg-surface-neutral py-14 lg:py-20 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
              GÜNCEL DUYURULAR & SAHADAN
            </p>
            <h2 className="font-display mt-1.5 text-[26px] leading-tight font-semibold text-text-primary lg:text-[34px]">
              Son Haberler ve Blog Yazıları
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green-text underline-offset-4 hover:underline"
          >
            <span>Tüm Yazıları Gör</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_PREVIEWS.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <ResponsiveMedia
                src={post.temporaryImageUrl}
                alt={post.imageAlt}
                aspectClass="aspect-[16/9]"
                sizes="(max-width: 768px) 100vw, 33vw"
                objectPositionClass="object-[center_35%]"
                placeholderTitle={post.title}
                placeholderTone="warm"
                className="group-hover:[&_img]:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
                  <span className="rounded-full bg-brand-green-soft px-2.5 py-0.5 font-semibold text-brand-green-text">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.publishedDate}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold leading-snug text-text-primary">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-brand-green-text"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-green-text"
                >
                  <span>Devamını Oku</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
