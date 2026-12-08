import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, HeartHandshake, Play, Tag } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { getManagedContent } from "@/data/cms-field-photos";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { ResponsiveMedia } from "@/components/shared/ResponsiveMedia";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const posts = (await getManagedContent())?.blog ?? BLOG_POSTS;
  const post = posts.find((item) => item.slug === slug);
  if (!post) {
    return { title: "Yazı Bulunamadı" };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

function BlogDetailFallback() {
  return (
    <div className="bg-background">
      <div className="border-b border-border-warm bg-surface-warm py-10 lg:py-14">
        <div className="mx-auto max-w-[780px] space-y-4 px-4 sm:px-6">
          <div className="h-4 w-32 animate-pulse rounded bg-border-warm/60" />
          <div className="h-10 w-3/4 animate-pulse rounded-lg bg-border-warm/60" />
          <div className="h-5 w-2/3 animate-pulse rounded bg-border-warm/50" />
        </div>
      </div>
      <div className="mx-auto max-w-[780px] space-y-6 px-4 py-10 sm:px-6 lg:py-14">
        <div className="aspect-[16/9] w-full animate-pulse rounded-2xl bg-surface-neutral" />
        <div className="h-40 w-full animate-pulse rounded-xl bg-surface-neutral" />
      </div>
    </div>
  );
}

async function BlogDetayContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = (await getManagedContent())?.blog ?? BLOG_POSTS;
  const index = posts.findIndex((item) => item.slug === slug);
  if (index === -1) {
    notFound();
  }

  const post = posts[index];
  const prevPost = index > 0 ? posts[index - 1] : null;
  const nextPost = index < posts.length - 1 ? posts[index + 1] : null;

  return (
    <article className="bg-background">
      {/* Header */}
      <header className="border-b border-border-warm bg-surface-warm py-10 lg:py-14">
        <div className="mx-auto max-w-[780px] px-4 sm:px-6">
          <PageBreadcrumb
            items={[
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-text-muted">
            <span className="rounded-full bg-brand-green-soft px-3 py-1 font-semibold text-brand-green-text">
              {post.category}
            </span>
            <span>{post.author}</span>
          </div>

          <h1 className="font-display mt-4 text-[28px] leading-tight font-bold text-text-primary sm:text-[36px] lg:text-[40px]">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {post.excerpt}
          </p>
        </div>
      </header>

      {/* Editorial Body */}
      <div className="mx-auto max-w-[780px] px-4 py-10 sm:px-6 lg:py-14">
        <div className="relative rounded-2xl border border-border-warm bg-white p-2 shadow-sm">
          <ResponsiveMedia
            src={post.coverImageUrl}
            alt={post.coverImageAlt}
            aspectClass="aspect-[16/9]"
            sizes="(max-width: 780px) 100vw, 760px"
            eager
            unoptimized={Boolean(post.videoUrl)}
            className="rounded-xl"
          />
          {post.videoUrl && (
            <a
              href={post.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-2 flex items-center justify-center rounded-xl bg-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
              aria-label="YouTube’da izle (yeni sekme)"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-3 text-sm font-semibold text-white shadow-md">
                <Play className="size-4" aria-hidden="true" />
                YouTube’da İzle
              </span>
            </a>
          )}
        </div>

        <div className="mt-8 space-y-5 text-[17px] leading-[1.75] text-text-primary">
          {post.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {post.sourceUrl && (
          <a
            href={post.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-green-text hover:underline"
          >
            {post.sourceLabel ?? "Haberin Kaynağı"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        )}

        {/* Tags */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-6">
          <Tag className="h-4 w-4 text-text-muted" aria-hidden="true" />
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border-subtle bg-surface-neutral px-3 py-1 text-xs font-medium text-text-secondary"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Related Service Donation CTA */}
        <div className="mt-10 rounded-2xl border border-border-warm bg-surface-warm p-6 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-green-text">
            BU ÇALIŞMAYA DESTEK OLUN
          </p>
          <h2 className="font-display mt-1.5 text-xl font-semibold text-text-primary sm:text-2xl">
            {post.relatedServiceTitle} Çalışmalarımıza Katkı Sağlayın
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            Resmi katılım bankası IBAN hesaplarımız üzerinden veya iletişim
            yolumuzla bu alandaki faaliyetlerimize doğrudan destek olabilirsiniz.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/bagis-yap?tur=${post.relatedServiceSlug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-hover"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>IBAN ile Bağış Yap</span>
            </Link>
            <Link
              href={`/hizmetlerimiz/${post.relatedServiceSlug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-warm bg-white px-4 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-neutral"
            >
              <span>Hizmet Detayını İncele</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Diğer yazılar"
          className="mt-10 grid grid-cols-1 gap-4 border-t border-border-subtle pt-8 sm:grid-cols-2"
        >
          {prevPost ? (
            <Link
              href={`/blog/${prevPost.slug}`}
              className="group rounded-xl border border-border-subtle p-4 transition-colors hover:bg-surface-neutral"
            >
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-text-muted">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Önceki Yazı
              </span>
              <p className="mt-1 text-sm font-semibold text-text-primary group-hover:text-brand-green-text">
                {prevPost.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextPost ? (
            <Link
              href={`/blog/${nextPost.slug}`}
              className="group rounded-xl border border-border-subtle p-4 text-left transition-colors hover:bg-surface-neutral sm:text-right"
            >
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-text-muted">
                Sonraki Yazı
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="mt-1 text-sm font-semibold text-text-primary group-hover:text-brand-green-text">
                {nextPost.title}
              </p>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}

export default function BlogDetayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<BlogDetailFallback />}>
      <BlogDetayContent params={params} />
    </Suspense>
  );
}
